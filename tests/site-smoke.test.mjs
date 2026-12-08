import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../", import.meta.url));
const nextCli = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url));
let server;
let serverOutput = "";
let baseUrl;

async function getFreePort() {
  const listener = createServer();
  await new Promise((resolve, reject) => {
    listener.once("error", reject);
    listener.listen(0, "127.0.0.1", resolve);
  });
  const { port } = listener.address();
  await new Promise((resolve, reject) => listener.close((error) => error ? reject(error) : resolve()));
  return port;
}

test.before(async () => {
  const port = await getFreePort();
  baseUrl = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, [nextCli, "start", "-H", "127.0.0.1", "-p", String(port)], {
    cwd: root,
    env: process.env,
    stdio: ["ignore", "pipe", "pipe"],
  });
  server.stdout.setEncoding("utf8").on("data", (chunk) => { serverOutput = `${serverOutput}${chunk}`.slice(-2000); });
  server.stderr.setEncoding("utf8").on("data", (chunk) => { serverOutput = `${serverOutput}${chunk}`.slice(-2000); });

  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) throw new Error(`Next.js exited before becoming ready:\n${serverOutput}`);
    try {
      const response = await fetch(`${baseUrl}/about`);
      if (response.ok) return;
    } catch {
      await delay(250);
    }
  }
  throw new Error(`Next.js did not become ready in 60 seconds:\n${serverOutput}`);
});

test.after(async () => {
  if (!server || server.exitCode !== null) return;
  const exited = once(server, "exit");
  server.kill("SIGTERM");
  await Promise.race([exited, delay(5_000)]);
});

async function getPage(path) {
  const response = await fetch(new URL(path, baseUrl));
  assert.equal(response.status, 200, `${path} should respond successfully`);
  return response.text();
}

test("About renders the skills marquee and project work ring", async () => {
  const html = await getPage("/about");

  assert.match(html, /Skills &amp; expertise/);
  assert.match(html, /\/icons\/skills\/react\.svg/);
  assert.match(html, /Different problems\./);
  assert.match(html, /class="about-work-ring-image"/);
});

test("Insights archive uses varied source image proportions", async () => {
  const html = await getPage("/posts");
  const ratios = new Set(
    [...html.matchAll(/class="archive-project-media" style="aspect-ratio:\s*([^"]+)"/g)]
      .map((match) => match[1]),
  );

  assert.ok(ratios.size > 1, "article covers should retain their source image ratios");
  assert.match(html, /Browse the writing\./);

  const firstArticlePath = html.match(/href="(\/posts\/[^"]+)"/)?.[1];
  assert.ok(firstArticlePath, "the Insights archive should link to an article");
  const articleHtml = await getPage(firstArticlePath);
  assert.match(articleHtml, /style="aspect-ratio:\s*\d+\s*\/\s*\d+"/);
});

test("project, product, service, and contact journeys render", async () => {
  const routes = [
    ["/projects/farmora", /Project context/],
    ["/farmora", /Farmora/],
    ["/services", /Capabilities, connected/],
    ["/services/website-development", /Potential outcomes/],
    ["/contact", /Start with the problem/],
  ];

  for (const [path, expectedContent] of routes) {
    assert.match(await getPage(path), expectedContent, `${path} should render its main content`);
  }
});

test("enquiry endpoint rejects invalid input without sending email", async () => {
  const response = await fetch(new URL("/api/enquiry", baseUrl), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({}),
  });

  assert.equal(response.status, 400);
});

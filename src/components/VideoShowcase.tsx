type VideoShowcaseProps = {
  title: string;
  description?: string;
  videoId?: string;
  placeholderLabel?: string;
};

export default function VideoShowcase({
  title,
  description,
  videoId,
  placeholderLabel = "Walkthrough video coming soon",
}: VideoShowcaseProps) {
  return (
    <section className="mt-16 border-t border-white/10 pt-10" aria-label={title}>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Watch and explore</p>
          <h2 className="mt-3 text-2xl font-medium text-white md:text-3xl">{title}</h2>
          {description && <p className="mt-3 max-w-2xl text-sm leading-7 text-white/45">{description}</p>}
        </div>
        {videoId ? (
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noreferrer"
            className="w-fit rounded-full border border-[#d7ff65]/25 px-3 py-2 text-[10px] uppercase tracking-[.14em] text-[#d7ff65]/75 transition hover:border-[#d7ff65]/50 hover:text-[#d7ff65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7ff65]"
          >
            Watch on YouTube ↗
          </a>
        ) : (
          <span className="w-fit rounded-full border border-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[.14em] text-white/35">Video slot</span>
        )}
      </div>

      {videoId ? (
        <div className="relative aspect-video overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#080909] shadow-2xl">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
            title={title}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="relative flex aspect-video flex-col items-center justify-center overflow-hidden rounded-[1.7rem] border border-dashed border-white/15 bg-[radial-gradient(ellipse_at_50%_35%,rgba(215,255,101,.09),transparent_55%),#0c0e0e] px-6 text-center">
          <div aria-hidden="true" className="mb-5 grid size-16 place-items-center rounded-full border border-white/15 bg-white/[.04] text-2xl text-[#d7ff65]/80">▶</div>
          <p className="text-lg font-medium text-white/75">{placeholderLabel}</p>
          <p className="mt-2 max-w-md text-xs leading-6 text-white/35">
            This space is ready for the official product walkthrough. The video will appear here when it is published.
          </p>
        </div>
      )}
    </section>
  );
}

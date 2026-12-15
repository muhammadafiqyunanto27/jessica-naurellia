import { ArrowUp } from "lucide-react";
import { PROFILE } from "../data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[rgba(31,23,26,0.12)] bg-[#FAF6F4] py-8">
      <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-5 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div>
          <p className="font-serif text-lg font-medium tracking-[0.1em] text-[#1F171A] uppercase">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-[10px] uppercase leading-relaxed tracking-[0.14em] text-[#826A73] sm:mt-0.5 sm:text-[11px] sm:tracking-[0.18em]">
            {PROFILE.tagline} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#5B4950] sm:gap-6">
          <a
            href={PROFILE.contacts.instagram.href}
            target="_blank"
            rel="noreferrer"
            className="editorial-link touch-manipulation py-1.5 hover:text-[#1F171A]"
          >
            Instagram
          </a>
          <a
            href={PROFILE.contacts.tiktok.href}
            target="_blank"
            rel="noreferrer"
            className="editorial-link touch-manipulation py-1.5 hover:text-[#1F171A]"
          >
            TikTok
          </a>
          <a
            href={PROFILE.contacts.linkedin.href}
            target="_blank"
            rel="noreferrer"
            className="editorial-link touch-manipulation py-1.5 hover:text-[#1F171A]"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.pdfUrl}
            download={PROFILE.pdfFilename}
            className="editorial-link touch-manipulation py-1.5 hover:text-[#1F171A]"
          >
            Dossier PDF
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex min-h-[40px] touch-manipulation items-center gap-1.5 border border-[rgba(31,23,26,0.18)] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#1F171A] transition-colors hover:border-[#8F455C] hover:text-[#8F455C]"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

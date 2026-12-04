"use client";

import { useState } from "react";

type TrailerProps = { videoKey?: string; title: string; lang: "en" | "ar" };

export default function Trailer({ videoKey, title, lang }: TrailerProps) {
  const [isOpen, setIsOpen] = useState(false);
  if (!videoKey) return null;

  const ar = lang === "ar";
  const trailerUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoKey)}?autoplay=1&rel=0`;

  return (
    <div className="trailerControls">
      <button
        className="btn dark trailerButton"
        type="button"
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-controls="jaiflix-trailer-player"
      >
        ▶ {ar ? "شاهد الإعلان" : "Watch Trailer"}
      </button>

      {isOpen && (
        <section className="trailerPlayerPanel" id="jaiflix-trailer-player" aria-label={ar ? "مشغل الإعلان" : "Trailer player"}>
          <div className="trailerPlayerHeader">
            <div>
              <div className="eyebrow">{ar ? "الإعلان الرسمي" : "OFFICIAL TRAILER"}</div>
              <h2>{ar ? `إعلان ${title}` : `${title} — Official Trailer`}</h2>
            </div>
            <button className="btn dark trailerBackButton" type="button" onClick={() => setIsOpen(false)}>
              {ar ? "العودة إلى التفاصيل" : "Back to Movie / Series"}
            </button>
          </div>
          <div className="trailerFrame">
            <iframe
              src={trailerUrl}
              title={`${title} — ${ar ? "الإعلان الرسمي" : "official trailer"}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>
      )}
    </div>
  );
}

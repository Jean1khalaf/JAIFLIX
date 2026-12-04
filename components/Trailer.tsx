type TrailerProps={videoKey?:string;title:string;lang:"en"|"ar"};

export default function Trailer({videoKey,title,lang}:TrailerProps){
 if(!videoKey)return null;
 return <section className="trailerSection container" aria-label={lang==="ar"?"الإعلان الرسمي":"Official trailer"}>
  <div className="trailerHeading">
   <div className="eyebrow">{lang==="ar"?"الإعلان الرسمي":"OFFICIAL TRAILER"}</div>
   <h2>{lang==="ar"?"شاهد الإعلان":"Watch the trailer"}</h2>
  </div>
  <div className="trailerFrame">
   <iframe
    src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoKey)}`}
    title={`${title} — ${lang==="ar"?"الإعلان الرسمي":"official trailer"}`}
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
   />
  </div>
 </section>;
}

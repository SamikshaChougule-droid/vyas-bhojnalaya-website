import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Eyebrow } from "../shared.jsx";

const PICS = [
  ["/images/hero-thali.webp", "A colourful vegetarian thali", "Thali"],
  ["/images/indian-chinese-spread.webp", "Indian and Chinese vegetarian favourites", "Food"],
  ["/images/restaurant-interior.webp", "A warm dining space", "Ambience"],
  ["/images/signature-thali.webp", "A generous thali spread", "Thali"]
];
const FILTERS = ["All", ...new Set(PICS.map(p => p[2]))];
const WORDS = ["Fresh Thalis", "Punjabi Curries", "Tandoor Breads", "Chinese Favourites", "Pav Bhaji", "Family Dining"];

/* One photo: wipes in on scroll, tilts with the mouse, opens on click */
function Photo({ src, alt, tag, index, onOpen }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) { setShown(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const tilt = e => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - box.left) / box.width - 0.5) * 7}deg`);
    e.currentTarget.style.setProperty("--rx", `${-((e.clientY - box.top) / box.height - 0.5) * 7}deg`);
  };
  const untilt = e => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <div ref={ref} className={`vg-cell vg-cell-${index % 4} ${shown ? "in" : ""}`} style={{ "--delay": `${(index % 2) * 160}ms` }}>
      <button type="button" className="vg-card" onClick={onOpen} onMouseMove={tilt} onMouseLeave={untilt} aria-label={`View photo: ${alt}`}>
        <img src={src} alt={alt} />
        <span className="vg-frame" />
        <span className="vg-tag">{tag}</span>
        <span className="vg-zoom">+</span>
        <span className="vg-caption"><b>0{index + 1}</b>{alt}</span>
      </button>
    </div>
  );
}

/* Full screen viewer with next / previous and keyboard support */
function Lightbox({ pics, index, setIndex }) {
  const closeRef = useRef(null);
  const total = pics.length;
  const move = step => setIndex(i => (i + step + total) % total);

  useEffect(() => {
    const opener = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current.focus();
    return () => { document.body.style.overflow = overflow; opener?.focus?.(); };
  }, []);

  useEffect(() => {
    const onKey = e => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const [src, alt] = pics[index];
  return createPortal(
    <div className="vg-light" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setIndex(null)}>
      <button ref={closeRef} type="button" className="vg-close" onClick={() => setIndex(null)} aria-label="Close">×</button>
      <button type="button" className="vg-arrow vg-prev" onClick={e => { e.stopPropagation(); move(-1); }} aria-label="Previous photo">‹</button>
      <figure key={src} onClick={e => e.stopPropagation()}>
        <img src={src} alt={alt} />
        <figcaption>{alt}<small>{index + 1} / {total}</small></figcaption>
      </figure>
      <button type="button" className="vg-arrow vg-next" onClick={e => { e.stopPropagation(); move(1); }} aria-label="Next photo">›</button>
    </div>,
    document.body
  );
}

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);
  const shown = PICS.filter(p => filter === "All" || p[2] === filter);

  return (
    <section className="vg">
      <style>{CSS}</style>

      <header className="vg-head">
        <span className="vg-spark vg-s1">✦</span><span className="vg-spark vg-s2">✦</span><span className="vg-spark vg-s3">✦</span>
        <div className="vg-eyebrow"><Eyebrow>A LITTLE VISUAL FEAST</Eyebrow></div>
        <h1><span>Good food looks</span><span><em>good on you.</em></span></h1>
        <p>A glimpse of the flavours and welcoming atmosphere at Vyas Bhojnalaya.</p>
      </header>

      <div className="vg-marquee" aria-hidden="true">
        <div>{[...WORDS, ...WORDS, ...WORDS, ...WORDS].map((w, i) => <span key={i}>{w}<em>✦</em></span>)}</div>
      </div>

      <div className="vg-wrap">
        <div className="vg-filters" aria-label="Photo categories">
          {FILTERS.map(f => (
            <button type="button" key={f} className={filter === f ? "on" : ""} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>

        <div className={`vg-grid ${filter === "All" ? "" : "vg-filtered"}`}>
          {shown.map(([src, alt, tag], i) => (
            <Photo key={`${filter}-${src}`} src={src} alt={alt} tag={tag} index={i} onOpen={() => setOpen(i)} />
          ))}
        </div>

        <div className="vg-cta">
          <div><h2>Hungry <em>already?</em></h2><p>See everything we serve, from thalis to Chinese rice.</p></div>
          <a href="/menu">Explore Our Menu <i>→</i></a>
        </div>

        <p className="vg-note">These are illustrative AI-generated images for the website preview. Replace them with actual restaurant and dish photographs before public launch.</p>
      </div>

      {open !== null && <Lightbox pics={shown} index={open} setIndex={setOpen} />}
    </section>
  );
}

const CSS = `
.vg{--navy:#1a3446;--blue:#5f8ea8;--gold:#e4b95b;--pale:#e8f3f9;--muted:#718793;background:#fff;color:var(--navy);font-family:'DM Sans',sans-serif;overflow:clip}
.vg *,.vg-light *{box-sizing:border-box}
.vg h1,.vg h2,.vg p{margin:0}

.vg-head{position:relative;text-align:center;padding:80px 22px 70px;background:radial-gradient(circle at 50% 0,#fff,var(--pale))}
.vg-eyebrow{display:flex;justify-content:center;animation:vgUp .8s both}
.vg h1{font:600 clamp(42px,7vw,82px)/1.12 'Playfair Display',serif;color:var(--navy);margin:20px 0}
.vg h1>span{display:block;animation:vgUp .9s .15s cubic-bezier(.2,.8,.2,1) both}
.vg h1>span+span{animation-delay:.35s}
.vg h1 em{font-weight:500;background:linear-gradient(100deg,var(--blue) 35%,var(--gold) 50%,var(--blue) 65%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;padding:0 .12em .14em;animation:vgShine 5s linear infinite}
.vg-head p{max-width:460px;margin:auto;font-size:14px;line-height:1.9;color:var(--muted);animation:vgUp .9s .55s both}
.vg-spark{position:absolute;color:var(--gold);animation:vgFloat 6s ease-in-out infinite}
.vg-s1{left:12%;top:25%;font-size:30px}.vg-s2{right:14%;top:18%;font-size:20px;animation-delay:-2s}.vg-s3{right:22%;bottom:16%;font-size:38px;animation-delay:-4s}

.vg-marquee{background:var(--navy);color:#fff;overflow:hidden;white-space:nowrap;padding:17px 0}
.vg-marquee>div{display:inline-block;animation:vgMarquee 35s linear infinite;font:italic 500 19px 'Playfair Display',serif}
.vg-marquee em{color:var(--gold);font-style:normal;margin:0 30px;font-size:13px}

.vg-wrap{max-width:1140px;margin:auto;padding:55px 22px 70px}
.vg-filters{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-bottom:36px}
.vg-filters button{border:1px solid #d5e4ec;background:#fff;color:var(--navy);border-radius:3px;padding:12px 24px;font:700 12px 'DM Sans',sans-serif;cursor:pointer;transition:.3s}
.vg-filters button:hover{transform:translateY(-3px);border-color:var(--gold)}
.vg-filters button.on{background:var(--navy);border-color:var(--navy);color:var(--gold);box-shadow:0 10px 22px #1a344633}

.vg-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:20px}
.vg-cell{height:390px;opacity:0;clip-path:inset(70% 0 0 0);transform:translateY(40px);transition:opacity .6s var(--delay),clip-path 1.1s cubic-bezier(.7,0,.2,1) var(--delay),transform 1.1s cubic-bezier(.2,.8,.2,1) var(--delay)}
.vg-cell.in{opacity:1;clip-path:inset(-40px);transform:none}
.vg-cell-0,.vg-cell-3{grid-column:span 7}.vg-cell-1,.vg-cell-2{grid-column:span 5}
.vg-filtered .vg-cell{grid-column:span 6}
.vg-filtered .vg-cell:only-child{grid-column:3/span 8}

.vg-card{--rx:0deg;--ry:0deg;position:relative;display:block;width:100%;height:100%;padding:0;border:0;border-radius:4px;overflow:hidden;cursor:zoom-in;background:linear-gradient(135deg,#1a3446,#5f8ea8);transform:perspective(900px) rotateX(var(--rx)) rotateY(var(--ry));transition:transform .2s,box-shadow .4s;box-shadow:0 14px 34px #1a34461f}
.vg-card:hover{box-shadow:0 28px 54px #1a344647}
.vg-card img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.2s cubic-bezier(.2,.8,.2,1),filter .5s}
.vg-card:hover img,.vg-card:focus-visible img{transform:scale(1.12) rotate(1deg);filter:saturate(1.2)}
.vg-card:after{content:"";position:absolute;top:0;bottom:0;left:-70%;width:40%;background:linear-gradient(100deg,transparent,#ffffff55,transparent);transform:skewX(-20deg);pointer-events:none}
.vg-card:hover:after{left:140%;transition:left .9s}
.vg-frame{position:absolute;inset:16px;border:1px solid var(--gold);opacity:0;transform:scale(1.08);transition:.5s}
.vg-card:hover .vg-frame,.vg-card:focus-visible .vg-frame{opacity:1;transform:none}
.vg-tag{position:absolute;top:28px;left:28px;background:var(--gold);color:var(--navy);font:700 10px 'DM Sans',sans-serif;letter-spacing:2px;text-transform:uppercase;padding:7px 12px;border-radius:3px}
.vg-zoom{position:absolute;top:28px;right:28px;width:42px;height:42px;border-radius:50%;background:#fff;color:var(--navy);font:300 26px/42px 'DM Sans',sans-serif;opacity:0;transform:rotate(-180deg) scale(.4);transition:.5s cubic-bezier(.3,1.5,.5,1)}
.vg-card:hover .vg-zoom,.vg-card:focus-visible .vg-zoom{opacity:1;transform:none}
.vg-caption{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:15px;text-align:left;padding:60px 28px 26px;color:#fff;font:600 20px 'Playfair Display',serif;background:linear-gradient(transparent,#132a39f2)}
.vg-caption b{color:var(--gold);font:700 12px 'DM Sans',sans-serif;border-right:1px solid var(--gold);padding-right:14px}

.vg-cta{margin-top:55px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:24px;background:var(--navy);color:#fff;border-radius:4px;padding:40px 44px}
.vg-cta h2{font:600 34px 'Playfair Display',serif;color:#fff;margin-bottom:8px}
.vg-cta h2 em{color:var(--gold);font-weight:500}
.vg-cta p{font-size:13px;color:#c3d5e0}
.vg-cta a{display:inline-flex;gap:20px;background:var(--gold);color:var(--navy);font-weight:700;font-size:13px;text-decoration:none;padding:17px 26px;border-radius:3px;transition:.3s}
.vg-cta a:hover{transform:translateY(-4px);box-shadow:0 14px 30px #e4b95b55}
.vg-cta i{font-style:normal;animation:vgNudge 1.2s ease-in-out infinite}
.vg-note{text-align:center;font-size:11px;color:var(--muted);line-height:1.8;margin-top:24px!important}

.vg-light{position:fixed;inset:0;z-index:9999;background:#0d1f2bf2;display:flex;align-items:center;justify-content:center;gap:18px;padding:60px 18px 30px;animation:vgFade .3s both;font-family:'DM Sans',sans-serif}
.vg-light figure{margin:0;text-align:center;min-width:0;animation:vgPop .45s cubic-bezier(.2,.9,.3,1.2) both}
.vg-light img{max-width:100%;max-height:72vh;border:6px solid #fff;border-radius:4px;display:block;margin:auto}
.vg-light figcaption{color:#fff;font:600 20px 'Playfair Display',serif;margin-top:18px}
.vg-light small{display:block;color:#e4b95b;font:700 11px 'DM Sans',sans-serif;letter-spacing:3px;margin-top:8px}
.vg-light button{flex:0 0 auto;width:48px;height:48px;border-radius:50%;border:1px solid #e4b95b;background:transparent;color:#e4b95b;font-size:28px;line-height:1;cursor:pointer;transition:.3s}
.vg-light button:hover{background:#e4b95b;color:#1a3446}
.vg-light .vg-close{position:absolute;top:16px;right:18px}

@keyframes vgUp{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:none}}
@keyframes vgShine{from{background-position:100% 0}to{background-position:-150% 0}}
@keyframes vgFloat{50%{transform:translateY(-22px) rotate(90deg)}}
@keyframes vgMarquee{to{transform:translateX(-50%)}}
@keyframes vgNudge{50%{transform:translateX(6px)}}
@keyframes vgFade{from{opacity:0}}
@keyframes vgPop{from{opacity:0;transform:scale(.85)}}

@media(max-width:760px){
  .vg-grid .vg-cell{grid-column:1/-1;height:300px}
  .vg-caption{font-size:16px;padding:50px 20px 20px}
  .vg-cta{padding:30px 24px}
  .vg-light{gap:6px;padding:70px 8px 20px}
  .vg-light button{width:38px;height:38px}
}
@media(prefers-reduced-motion:reduce){.vg *,.vg *:before,.vg *:after,.vg-light,.vg-light *{animation:none!important;transition:none!important}.vg-cell{opacity:1;clip-path:none;transform:none}.vg h1 em{color:var(--blue)}}
`;
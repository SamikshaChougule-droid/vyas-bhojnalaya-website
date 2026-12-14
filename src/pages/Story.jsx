import React, { useEffect, useRef, useState } from "react";
import { Eyebrow, ButtonLink } from "../shared.jsx";

const VALUES = [
  ["thali", "Welcoming", "A homely, pleasant setting where families and friends can enjoy a meal together."],
  ["pot", "Generous", "Satisfying food, from wholesome thalis to Punjabi dishes and Chinese favourites."],
  ["leaf", "Uncomplicated", "Whether it is a quick bite or a family sit-down, there is a place for you at our table."]
];

const SHAPES = {
  thali: <><circle cx="24" cy="24" r="20" /><circle cx="13.5" cy="21" r="4.5" /><circle cx="24" cy="13.5" r="4.5" /><circle cx="34.5" cy="21" r="4.5" /><path d="M13 33q2-8 11-8t11 8z" /></>,
  pot: <><path d="M10 22h28l-3 14q-2 5-11 5t-11-5zM7 22h34M10 26H5M38 26h5M18 16q-4-4 0-8M25 16q-4-4 0-8M32 16q-4-4 0-8" /></>,
  leaf: <path d="M10 38C8 20 20 9 40 9c0 20-11 31-30 29zM8 42c6-12 14-19 24-24" />
};

const WORDS = ["Made with care", "Served with heart", "Good food", "Good company"];

/* True once the element has scrolled into view */
function useInView() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

function Reveal({ children, from = "up", delay = 0, className = "" }) {
  const [ref, seen] = useInView();
  return (
    <div ref={ref} className={`vs-reveal vs-${from} ${seen ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Count({ to, suffix = "" }) {
  const [ref, seen] = useInView();
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let frame, start;
    const tick = time => {
      start = start || time;
      const p = Math.min((time - start) / 1500, 1);
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, to]);
  return <b ref={ref}>{value}{suffix}</b>;
}

export default function Story() {
  return (
    <div className="vs">
      <style>{CSS}</style>

      {/* HERO */}
      <section className="vs-hero">
        <span className="vs-spark vs-s1">✦</span><span className="vs-spark vs-s2">✦</span><span className="vs-spark vs-s3">✦</span>
        <div className="vs-hero-copy">
          <div className="vs-eyebrow"><Eyebrow>THE PEOPLE & PASSION BEHIND THE PLATE</Eyebrow></div>
          <h1><span>Made with care.</span><span><em>Served with heart.</em></span></h1>
          <p>For around four decades, our love for food and hospitality has been at the heart of what we do.</p>
          <a className="vs-scroll" href="#vs-story">Read our story <i>↓</i></a>
        </div>
        <div className="vs-arch">
          <div className="vs-arch-frame" />
          <div className="vs-arch-photo"><img src="/images/restaurant-interior.webp" alt="Warm and welcoming restaurant interior" /></div>
          <div className="vs-badge"><strong>40</strong><small>YEARS</small></div>
        </div>
      </section>

      {/* MOVING STRIP */}
      <div className="vs-marquee" aria-hidden="true">
        <div>{[...WORDS, ...WORDS, ...WORDS, ...WORDS, ...WORDS, ...WORDS].map((w, i) => <span key={i}>{w}<em>✦</em></span>)}</div>
      </div>

      {/* STORY */}
      <section className="vs-story" id="vs-story">
        <Reveal from="left" className="vs-image">
          <div className="vs-image-box"><img src="/images/indian-chinese-spread.webp" alt="Vegetarian Indian and Chinese dishes served together" /></div>
          <span>GOOD FOOD. GOOD COMPANY.</span>
        </Reveal>
        <Reveal from="right" className="vs-text">
          <div className="vs-eyebrow"><Eyebrow>OUR PHILOSOPHY</Eyebrow></div>
          <h2>A familiar place<br />for <em>your favourite flavours.</em></h2>
          <p className="vs-lead">Vyas Bhojnalaya is a vegetarian restaurant in Virar serving a mix of thalis, Punjabi dishes and Chinese food. Our aim is simple: offer satisfying food in a homely, pleasant setting where families and friends can enjoy a meal together.</p>
          <p>We believe a good meal should feel welcoming, generous and uncomplicated. Whether you're stopping by for a quick bite or sitting down with family, there's a place for you at our table.</p>
          <ButtonLink to="/visit">Come say hello</ButtonLink>
        </Reveal>
      </section>

      {/* VALUES */}
      <section className="vs-values">
        <Reveal className="vs-heading">
          <h2>What a good meal <em>means to us.</em></h2>
        </Reveal>
        <div className="vs-cards">
          {VALUES.map(([icon, title, text], i) => (
            <Reveal key={title} delay={i * 160} className="vs-cell">
              <article className="vs-card">
                <div className="vs-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{SHAPES[icon]}</svg>
                </div>
                <span className="vs-num">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* NUMBERS */}
      <section className="vs-numbers">
        <div><Count to={40} /><span>Years of restaurant experience*</span></div>
        <div><Count to={100} suffix="%" /><span>Vegetarian dining</span></div>
        <div><Count to={1} /><span>Place to share a good meal</span></div>
        <small>*As described by the restaurant.</small>
      </section>
    </div>
  );
}

const CSS = `
.vs{--navy:#193748;--gold:#e6b958;--blue:#719fba;--pale:#eaf5fb;--muted:#71828b;font-family:'DM Sans',sans-serif;background:#fff;color:var(--navy);overflow:clip}
.vs *{box-sizing:border-box}
.vs h1,.vs h2,.vs h3,.vs .vs-hero p{margin:0}
.vs img{display:block;width:100%;height:100%;object-fit:cover}

.vs-hero{position:relative;display:grid;grid-template-columns:1.1fr .9fr;align-items:center;gap:6%;padding:80px 8% 90px;color:#fff;background:radial-gradient(circle at 80% 30%,#2d566e,var(--navy) 60%,#112938)}
.vs-hero-copy>*{animation:vsUp .9s cubic-bezier(.2,.8,.2,1) both}
.vs-hero .vs-eyebrow,.vs-hero .vs-eyebrow *{color:var(--gold)!important}
.vs h1{color:#fff;font:600 clamp(44px,5.6vw,78px)/1.1 'Playfair Display',serif;letter-spacing:-1.5px;margin:24px 0;animation:none}
.vs h1>span{display:block;animation:vsUp .9s .15s cubic-bezier(.2,.8,.2,1) both}
.vs h1>span+span{animation-delay:.35s}
.vs h1 em{font-weight:500;background:linear-gradient(100deg,var(--gold) 35%,#fff4d2 50%,var(--gold) 65%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;padding:0 .1em .14em 0;animation:vsShine 5s linear infinite}
.vs .vs-hero p{max-width:470px;font-size:15px;line-height:1.9;color:#d6e3ea;animation-delay:.55s}
.vs-scroll{display:inline-flex;gap:18px;margin-top:32px;background:var(--gold);color:var(--navy);font-weight:700;font-size:12px;text-decoration:none;padding:17px 25px;border-radius:3px;animation-delay:.7s!important;transition:box-shadow .3s}
.vs-scroll:hover{box-shadow:0 14px 30px #e6b95866}
.vs-scroll i{font-style:normal;animation:vsBob 1.3s ease-in-out infinite}
.vs-arch{position:relative;justify-self:center;width:100%;max-width:400px;height:500px;animation:vsIn 1.2s .2s cubic-bezier(.2,.8,.2,1) both}
.vs-arch-photo{position:absolute;inset:0;border-radius:200px 200px 6px 6px;overflow:hidden;background:var(--blue)}
.vs-arch-photo img{animation:vsZoom 14s ease-in-out infinite alternate}
.vs-arch-frame{position:absolute;inset:-16px -16px 16px 16px;border:1px solid var(--gold);border-radius:216px 216px 6px 6px;animation:vsFloatSoft 6s ease-in-out infinite}
.vs-badge{position:absolute;left:-40px;bottom:36px;width:118px;height:118px;border-radius:50%;background:#fff;color:var(--navy);display:grid;place-content:center;text-align:center;box-shadow:0 14px 34px #0005;animation:vsFloatSoft 4s ease-in-out infinite}
.vs-badge strong{font:600 40px/1 'Playfair Display',serif;font-variant-numeric:lining-nums}
.vs-badge small{font-size:9px;font-weight:700;letter-spacing:3px;color:#a08043}
.vs-spark{position:absolute;color:var(--gold);animation:vsSpark 6s ease-in-out infinite}
.vs-s1{left:4%;top:12%;font-size:18px}.vs-s2{left:52%;top:18%;font-size:30px;animation-delay:-2s}.vs-s3{left:46%;bottom:12%;font-size:16px;animation-delay:-4s}

.vs-marquee{background:var(--pale);overflow:hidden;white-space:nowrap;padding:17px 0}
.vs-marquee>div{display:inline-block;animation:vsMarquee 40s linear infinite;font:italic 500 20px 'Playfair Display',serif}
.vs-marquee em{color:var(--gold);font-style:normal;font-size:13px;margin:0 32px}

.vs-reveal{opacity:0;transition:opacity .9s,transform .9s cubic-bezier(.2,.8,.2,1)}
.vs-up{transform:translateY(45px)}.vs-left{transform:translateX(-60px)}.vs-right{transform:translateX(60px)}
.vs-reveal.in{opacity:1;transform:none}

.vs-story{display:grid;grid-template-columns:1fr 1fr;gap:8%;align-items:center;max-width:1200px;margin:auto;padding:110px 28px}
.vs .vs-image{position:relative}
.vs-image:before{content:"";position:absolute;left:-22px;top:-22px;width:60%;height:60%;background:var(--pale)}
.vs-image-box{position:relative;height:500px;overflow:hidden;border-radius:4px;background:linear-gradient(135deg,var(--navy),var(--blue));box-shadow:0 24px 50px #19374826}
.vs-image-box img{transition:transform 1.2s}
.vs-image:hover img{transform:scale(1.08)}
.vs-image>span{position:absolute;right:-16px;bottom:30px;background:var(--navy);color:var(--gold);padding:18px 24px;border-radius:3px;font-size:10px;font-weight:700;letter-spacing:2.5px;animation:vsFloatSoft 5s ease-in-out infinite}
.vs h2{color:var(--navy);font:600 clamp(32px,3.8vw,48px)/1.22 'Playfair Display',serif}
.vs h2 em{color:var(--blue);font-weight:500}
.vs-text h2{margin:20px 0 26px}
.vs-text p{font-size:14px;line-height:2;color:var(--muted);margin:0 0 20px}
.vs-text .vs-lead{color:var(--navy);border-left:3px solid var(--gold);padding-left:20px}

.vs-values{background:#f4f9fc;padding:90px 28px 100px}
.vs-heading{text-align:center;margin-bottom:50px}
.vs-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;max-width:1100px;margin:auto}
.vs-cell{display:flex}
.vs-card{position:relative;overflow:hidden;width:100%;background:#fff;border-radius:4px;padding:40px 30px;text-align:center;box-shadow:0 10px 32px #1937480f;transition:transform .4s,box-shadow .4s}
.vs-card:before{content:"";position:absolute;inset:0;background:var(--navy);transform:scaleY(0);transform-origin:bottom;transition:transform .5s cubic-bezier(.7,0,.2,1)}
.vs-card>*{position:relative}
.vs-card:hover{transform:translateY(-10px);box-shadow:0 26px 48px #19374833}
.vs-card:hover:before{transform:scaleY(1)}
.vs-icon{width:84px;height:84px;margin:0 auto 20px;border-radius:50%;display:grid;place-items:center;background:var(--pale);color:var(--navy);transition:.5s}
.vs-icon svg{width:44px;height:44px}
.vs-card:hover .vs-icon{background:var(--gold);transform:rotateY(360deg)}
.vs-num{position:absolute;top:16px;right:20px;font:italic 500 26px 'Playfair Display',serif;color:var(--gold)}
.vs-card h3{color:var(--navy);font:600 24px 'Playfair Display',serif;margin-bottom:12px;transition:color .4s}
.vs-card p{font-size:13px;line-height:1.9;color:var(--muted);margin:0;transition:color .4s}
.vs-card:hover h3{color:#fff}.vs-card:hover p{color:#cfdfe8}

.vs-numbers{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;background:var(--navy);color:#fff;padding:70px 7% 34px}
.vs-numbers>div{padding:0 16px}
.vs-numbers>div+div{border-left:1px solid #ffffff26}
.vs-numbers b{display:block;font:600 clamp(40px,6vw,68px)/1.2 'Playfair Display',serif;color:var(--gold);font-variant-numeric:lining-nums}
.vs-numbers span{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#c5d6e0}
.vs-numbers small{grid-column:1/-1;margin-top:34px;font-size:10px;color:#8fa8b7}

@keyframes vsUp{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:none}}
@keyframes vsIn{from{opacity:0;transform:translateY(60px) scale(.94)}}
@keyframes vsZoom{to{transform:scale(1.16)}}
@keyframes vsShine{from{background-position:100% 0}to{background-position:-150% 0}}
@keyframes vsBob{50%{transform:translateY(5px)}}
@keyframes vsFloatSoft{50%{transform:translateY(-12px)}}
@keyframes vsSpark{50%{transform:translateY(-22px) rotate(90deg);opacity:.35}}
@keyframes vsMarquee{to{transform:translateX(-50%)}}

@media(max-width:850px){
  .vs-spark{display:none}
  .vs-hero,.vs-story,.vs-cards{grid-template-columns:1fr}
  .vs-hero{padding:60px 9% 70px;gap:55px}
  .vs-arch{max-width:320px;height:400px}
  .vs-badge{left:-18px;width:96px;height:96px}
  .vs-story{gap:55px;padding:70px 9%}
  .vs-image-box{height:360px}
  .vs-image>span{right:-8px}
  .vs-cards{max-width:420px}
  .vs-numbers{grid-template-columns:1fr;gap:30px}
  .vs-numbers>div+div{border-left:0}
  .vs-numbers small{margin-top:0}
}
@media(prefers-reduced-motion:reduce){.vs *,.vs *:before,.vs *:after{animation:none!important;transition:none!important}.vs-reveal{opacity:1;transform:none}.vs h1 em{color:var(--gold)}}
`;

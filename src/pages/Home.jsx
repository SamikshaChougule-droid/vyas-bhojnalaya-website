import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const ADDRESS = "Vyas Bhojnalaya, Woodland Cinemas, Agashi Road, Virar West, Maharashtra 401303";
const MAP_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(ADDRESS);

const SLIDES = [
  "/images/signature-thali.webp",
  "/images/indian-chinese-spread.webp",
  "/images/hero-thali.webp"
];

const WORDS = ["Freshly Prepared", "Pure Vegetarian", "Family Hospitality", "Punjabi Specialities", "Chinese Favourites", "Jain Options"];

/* Update these if the menu changes */
const STATS = [
  [40, "Years of restaurant experience"],
  [174, "Items on our menu"],
  [17, "Menu categories"],
  [100, "Percent pure vegetarian"]
];

const CARDS = [
  ["/menu", "/images/signature-thali.webp", "Vegetarian Indian thali", "01 / HOUSE FAVOURITE", "Vegetarian Thali", "A satisfying combination of curries, dal, rice, breads and accompaniments.", "Explore Menu"],
  ["/menu", "/images/indian-chinese-spread.webp", "Indian and Chinese vegetarian dishes", "02 / POPULAR FAVOURITES", "Indian & Chinese", "Enjoy delicious noodles, rice and popular Indo-Chinese dishes.", "Explore Menu"],
  ["/visit", "/images/restaurant-interior.webp", "Restaurant dining interior", "03 / FAMILY EXPERIENCE", "Family Dining", "A homely and welcoming atmosphere for meals with family and friends.", "Visit Us"]
];

/* Drawn arrow, so it never turns into a blue emoji box on Windows */
const Arrow = () => (
  <svg className="vh-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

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

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, seen] = useInView();
  return (
    <div ref={ref} className={`vh-reveal ${seen ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Stat({ to, label }) {
  const [ref, seen] = useInView();
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let frame, start;
    const tick = time => {
      start = start || time;
      const p = Math.min((time - start) / 1600, 1);
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, to]);
  return (
    <div ref={ref} className="vh-stat">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

const tilt = e => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--ry", `${((e.clientX - box.left) / box.width - 0.5) * 8}deg`);
  e.currentTarget.style.setProperty("--rx", `${-((e.clientY - box.top) / box.height - 0.5) * 8}deg`);
};
const untilt = e => {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
};

export default function Home() {
  const [slide, setSlide] = useState(0);

  /* Changes the hero photo every 5 seconds */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setSlide(s => (s + 1) % SLIDES.length), 5000);
    return () => clearTimeout(timer);
  }, [slide]);

  return (
    <main className="vh">
      <style>{CSS}</style>

      {/* HERO */}
      <section className="vh-hero">
        {SLIDES.map((src, i) => (
          <div key={src} className={`vh-slide ${i === slide ? "on" : ""}`} style={{ backgroundImage: `url('${src}')` }} />
        ))}
        <div className="vh-shade" />
        {[1, 2, 3, 4, 5, 6].map(n => <span key={n} className={`vh-spark vh-s${n}`} aria-hidden="true">✦</span>)}

        <div className="vh-content">
          <div className="vh-eyebrow">Pure Vegetarian Cuisine</div>
          <h1>
            <span><i>A Taste of</i></span>
            <span><i><em>Pure Veg.</em></i></span>
            <span><i>Goodness.</i></span>
          </h1>
          <p>
            Discover delicious vegetarian thalis, traditional Indian curries, Punjabi specialities and
            Chinese favourites. Experience generous food and warm hospitality at Vyas Bhojnalaya, Virar.
          </p>
          <div className="vh-buttons">
            <Link to="/menu" className="vh-btn vh-gold">Explore Our Menu <Arrow /></Link>
            <a href={MAP_URL} target="_blank" rel="noreferrer" className="vh-btn vh-outline">Find Us <Arrow /></a>
          </div>
          <div className="vh-experience">
            <span>✦</span>
            <div>
              <strong>40 Years of Restaurant Experience</strong>
              <small>Homely Food · Family Dining · Pure Vegetarian</small>
            </div>
          </div>
        </div>

        <div className="vh-badge" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <defs><path id="vh-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
            <text><textPath href="#vh-circle" textLength="286">PURE VEGETARIAN ✦ FAMILY DINING ✦</textPath></text>
          </svg>
          <b>40<small>YEARS</small></b>
        </div>

        <div className="vh-side">A GOOD MEAL BRINGS EVERYONE TOGETHER</div>

        <div className="vh-dots">
          {SLIDES.map((src, i) => (
            <button type="button" key={src} className={i === slide ? "on" : ""} onClick={() => setSlide(i)} aria-label={`Show photo ${i + 1}`} />
          ))}
        </div>
      </section>

      {/* MOVING STRIP */}
      <div className="vh-marquee" aria-hidden="true">
        <div>{[...WORDS, ...WORDS, ...WORDS, ...WORDS].map((w, i) => <span key={i}>{w}<em>✦</em></span>)}</div>
      </div>

      {/* INTRODUCTION */}
      <section className="vh-intro">
        <Reveal>
          <div className="vh-eyebrow vh-centre">WELCOME TO VYAS BHOJNALAYA</div>
          <h2>Good Food.<br /><em>Good Company.</em></h2>
          <p>
            Vyas Bhojnalaya is a vegetarian restaurant in Virar serving delicious thalis, Punjabi dishes and
            Chinese food. We believe in serving satisfying meals in a homely and pleasant atmosphere where
            families and friends can enjoy good food together.
          </p>
        </Reveal>
        <div className="vh-stats">
          {STATS.map(([to, label]) => <Stat key={label} to={to} label={label} />)}
        </div>
      </section>

      {/* FOOD SHOWCASE */}
      <section className="vh-serve">
        <Reveal className="vh-heading">
          <div className="vh-eyebrow vh-centre">OUR FOOD COLLECTION</div>
          <h2>We <em>Serve.</em></h2>
        </Reveal>
        <div className="vh-grid">
          {CARDS.map(([to, img, alt, label, title, text, action], i) => (
            <Reveal key={title} delay={i * 160}>
              <Link to={to} className="vh-card" onMouseMove={tilt} onMouseLeave={untilt}>
                <div className="vh-photo"><img src={img} alt={alt} /></div>
                <div className="vh-card-body">
                  <small>{label}</small>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span>{action} <Arrow /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* VISIT BANNER */}
      <section className="vh-visit">
        <Reveal>
          <div className="vh-eyebrow vh-centre">COME AND DINE WITH US</div>
          <h2>Your table is <em>waiting.</em></h2>
          <p>Woodland Cinemas, Agashi Road, Virar West, Maharashtra 401303</p>
          <div className="vh-buttons">
            <a href={MAP_URL} target="_blank" rel="noreferrer" className="vh-btn vh-gold">Get Directions <Arrow /></a>
            <Link to="/menu" className="vh-btn vh-outline">View Menu <Arrow /></Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

const CSS = `
.vh{--navy:#193748;--gold:#e6b958;--blue:#719fba;--muted:#71828b;font-family:'DM Sans',sans-serif;background:#fff;color:var(--navy);overflow:clip}
.vh *{box-sizing:border-box}
.vh h1,.vh h2,.vh h3,.vh p{margin:0}
.vh-arrow{width:14px;height:14px;flex:0 0 14px;vertical-align:-2px;transition:transform .3s}

.vh-hero{position:relative;min-height:max(680px,calc(100vh - 110px));display:flex;align-items:center;padding:70px 7% 90px;color:#fff;overflow:hidden;background:var(--navy);isolation:isolate}
.vh-slide{position:absolute;inset:0;z-index:-3;background-size:cover;background-position:center;opacity:0;transform:scale(1.15);transition:opacity 1.4s,transform 7s ease-out}
.vh-slide.on{opacity:1;transform:scale(1)}
.vh-shade{position:absolute;inset:0;z-index:-2;background:linear-gradient(0deg,#0a1b268c,transparent 35%),linear-gradient(90deg,#0c1f2cf0 0%,#122e3ed4 38%,#16303f6b 68%,#0f253326 100%)}
.vh-content{position:relative;max-width:640px}
.vh-content>*{animation:vhUp 1s cubic-bezier(.2,.8,.2,1) both}
.vh-eyebrow{display:flex;align-items:center;gap:13px;color:var(--gold);font-size:10px;font-weight:700;letter-spacing:3px;text-transform:uppercase}
.vh-eyebrow:before{content:"";width:34px;height:1px;background:var(--gold)}
.vh-centre{justify-content:center}
.vh-centre:after{content:"";width:34px;height:1px;background:var(--gold)}
.vh h1{color:#fff;font:600 clamp(52px,7vw,94px)/1.04 'Playfair Display',serif;letter-spacing:-2px;margin:27px 0 23px;animation:none}
.vh h1 span{display:block;overflow:hidden;padding-bottom:.08em;margin-bottom:-.08em}
.vh h1 i{display:block;font-style:normal;padding-bottom:.08em;animation:vhRise 1s cubic-bezier(.2,.8,.2,1) both}
.vh h1 span:nth-child(2) i{animation-delay:.18s}.vh h1 span:nth-child(3) i{animation-delay:.36s}
.vh h1 em{font-weight:500;background:linear-gradient(100deg,var(--gold) 35%,#fff4d2 50%,var(--gold) 65%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;padding-right:.1em;animation:vhShine 5s linear infinite}
.vh-content p{max-width:490px;color:#ffffffd9;font-size:14px;line-height:2;margin-bottom:30px;animation-delay:.5s}
.vh-buttons{display:flex;flex-wrap:wrap;gap:13px;animation-delay:.65s}
.vh-btn{position:relative;overflow:hidden;min-height:50px;display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:0 24px;border-radius:3px;font-size:11px;font-weight:700;letter-spacing:.6px;text-decoration:none;transition:transform .3s,box-shadow .3s,background .3s,color .3s}
.vh-btn:hover{transform:translateY(-4px)}
.vh-btn:hover .vh-arrow{transform:translate(3px,-3px)}
.vh-gold{background:var(--gold);color:#192e3a;border:1px solid var(--gold)}
.vh-gold:hover{box-shadow:0 14px 30px #e6b95866}
.vh-gold:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:35%;background:linear-gradient(100deg,transparent,#ffffffb3,transparent);transform:skewX(-20deg);animation:vhSweep 3.5s infinite}
.vh-outline{border:1px solid #ffffffa6;color:#fff}
.vh-outline:hover{background:#fff;color:var(--navy)}
.vh-experience{display:flex;align-items:center;gap:15px;margin-top:40px;animation-delay:.8s}
.vh-experience>span{color:var(--gold);font-size:27px;animation:vhSpin 8s linear infinite}
.vh-experience strong{display:block;font-size:12px}
.vh-experience small{display:block;color:#ffffffa6;font-size:10px;margin-top:5px}
.vh-spark{position:absolute;color:var(--gold);z-index:-1;animation:vhFloat 6s ease-in-out infinite}
.vh-s1{left:52%;top:14%;font-size:18px}.vh-s2{left:64%;top:72%;font-size:28px;animation-delay:-1s}.vh-s3{left:82%;top:20%;font-size:14px;animation-delay:-2s}
.vh-s4{left:47%;top:82%;font-size:12px;animation-delay:-3s}.vh-s5{left:74%;top:44%;font-size:20px;animation-delay:-4s}.vh-s6{left:3%;top:12%;font-size:16px;animation-delay:-5s}
.vh-badge{position:absolute;right:9%;bottom:70px;width:140px;height:140px;border-radius:50%;background:#193748d9;backdrop-filter:blur(8px);display:grid;place-items:center;animation:vhPop .9s .9s cubic-bezier(.3,1.5,.5,1) both}
.vh-badge svg{position:absolute;inset:0;width:100%;height:100%;animation:vhSpin 18s linear infinite}
.vh-badge text{fill:#fff;font:700 9px 'DM Sans',sans-serif;letter-spacing:1px}
.vh-badge b{font:600 36px/1 'Playfair Display',serif;color:var(--gold);text-align:center;font-variant-numeric:lining-nums}
.vh-badge small{display:block;font:700 8px 'DM Sans',sans-serif;letter-spacing:3px;color:#fff;margin-top:3px}
.vh-side{position:absolute;right:3%;top:40%;transform:translateY(-50%);writing-mode:vertical-rl;white-space:nowrap;color:#ffffffcc;font-size:9px;letter-spacing:3px;display:flex;align-items:center;gap:15px}
.vh-side:before{content:"";height:55px;width:1px;background:var(--gold)}
.vh-dots{position:absolute;left:7%;bottom:30px;display:flex;gap:8px}
.vh-dots button{width:22px;height:4px;border:0;padding:0;border-radius:4px;background:#ffffff66;cursor:pointer;transition:.4s}
.vh-dots button.on{width:52px;background:var(--gold)}

.vh-marquee{background:var(--navy);color:#fff;overflow:hidden;white-space:nowrap;padding:16px 0}
.vh-marquee>div{display:inline-block;animation:vhMarquee 38s linear infinite;font:italic 500 18px 'Playfair Display',serif}
.vh-marquee em{color:var(--gold);font-style:normal;font-size:12px;margin:0 30px}

.vh-reveal{opacity:0;transform:translateY(45px);transition:opacity .8s,transform .8s cubic-bezier(.2,.8,.2,1)}
.vh-reveal.in{opacity:1;transform:none}

.vh-intro{text-align:center;padding:95px 20px 80px}
.vh-intro .vh-eyebrow{color:#668ba0}
.vh h2{font:600 clamp(36px,4.4vw,54px)/1.18 'Playfair Display',serif;color:var(--navy);margin:20px 0}
.vh h2 em{color:var(--blue);font-weight:500}
.vh-intro p{max-width:650px;margin:auto;font-size:13px;line-height:2;color:var(--muted)}
.vh-stats{display:grid;grid-template-columns:repeat(4,1fr);max-width:1000px;margin:55px auto 0;border-block:1px solid #dfeaf0}
.vh-stat{padding:30px 14px;transition:background .3s,transform .3s}
.vh-stat+.vh-stat{border-left:1px solid #dfeaf0}
.vh-stat:hover{background:#f4f9fc;transform:translateY(-5px)}
.vh-stat strong{display:block;font:600 46px 'Playfair Display',serif;color:var(--navy);font-variant-numeric:lining-nums}
.vh-stat span{font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted)}

.vh-serve{padding:75px 7% 100px;background:#f4f9fc}
.vh-heading{text-align:center;margin-bottom:45px}
.vh-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;max-width:1250px;margin:auto}
.vh-grid>.vh-reveal{display:flex}
.vh-card{--rx:0deg;--ry:0deg;display:flex;flex-direction:column;width:100%;background:#fff;color:var(--navy);text-decoration:none;border-radius:4px;overflow:hidden;box-shadow:0 10px 35px #1e41520f;transform:perspective(900px) rotateX(var(--rx)) rotateY(var(--ry));transition:transform .2s,box-shadow .35s}
.vh-card:hover{box-shadow:0 28px 55px #1e415233}
.vh-photo{height:250px;overflow:hidden;background:linear-gradient(135deg,#193748,#719fba);position:relative}
.vh-photo:after{content:"";position:absolute;inset:14px;border:1px solid var(--gold);opacity:0;transform:scale(1.1);transition:.45s}
.vh-card:hover .vh-photo:after{opacity:1;transform:none}
.vh-photo img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .9s}
.vh-card:hover img{transform:scale(1.12)}
.vh-card-body{position:relative;padding:26px;flex:1}
.vh-card-body:before{content:"";position:absolute;top:0;left:0;height:3px;width:0;background:var(--gold);transition:width .5s}
.vh-card:hover .vh-card-body:before{width:100%}
.vh-card-body small{color:#a08043;font-size:9px;letter-spacing:2px}
.vh-card-body h3{font:600 24px 'Playfair Display',serif;margin:12px 0}
.vh-card-body p{color:#7b8b94;font-size:11px;line-height:1.8}
.vh-card-body span{display:inline-flex;align-items:center;gap:10px;margin-top:20px;font-size:11px;font-weight:700;color:#527e95}
.vh-card:hover .vh-arrow{transform:translate(4px,-4px)}

.vh-visit{text-align:center;padding:90px 20px;color:#fff;background:radial-gradient(circle at 50% 0,#2b5269,var(--navy) 70%)}
.vh-visit h2{color:#fff}
.vh-visit h2 em{color:var(--gold)}
.vh-visit p{font-size:13px;color:#c5d6e0;margin-bottom:30px}
.vh-visit .vh-buttons{justify-content:center}

@keyframes vhUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
@keyframes vhRise{from{transform:translateY(110%)}to{transform:none}}
@keyframes vhShine{from{background-position:100% 0}to{background-position:-150% 0}}
@keyframes vhSweep{0%,55%{left:-60%}100%{left:150%}}
@keyframes vhSpin{to{transform:rotate(360deg)}}
@keyframes vhFloat{50%{transform:translateY(-22px) rotate(90deg);opacity:.4}}
@keyframes vhPop{from{opacity:0;transform:scale(.3)}}
@keyframes vhMarquee{to{transform:translateX(-50%)}}

@media(max-width:1000px){.vh-badge,.vh-side{display:none}.vh-grid{grid-template-columns:1fr;max-width:460px}}
@media(max-width:768px){
  .vh-hero{min-height:660px;padding:70px 7% 90px}
  .vh-slide{background-position:58% center}
  .vh-shade{background:linear-gradient(90deg,#0c1f2ceb,#0c1f2ca6)}
  .vh-stats{grid-template-columns:repeat(2,1fr)}
  .vh-stat+.vh-stat{border-left:0}
  .vh-spark{display:none}
}
@media(prefers-reduced-motion:reduce){.vh *,.vh *:before,.vh *:after{animation:none!important;transition:none!important}.vh-reveal{opacity:1;transform:none}.vh h1 em{color:var(--gold)}.vh-gold:after{display:none}}
`;

import React, { useEffect, useRef, useState } from "react";
import { Eyebrow, address, mapsUrl, phoneLink, waLink } from "../shared.jsx";

const mapQuery = encodeURIComponent("Vyas Bhojnalaya, Shop No. 11, Ground Floor, Matru Chaya, Woodland Cinemas, Agashi Road, Virar West, Vasai-Virar, Maharashtra 401303, India");
const embedUrl = `https://maps.google.com/maps?q=${mapQuery}&output=embed`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

const WORDS = ["Thalis", "Punjabi Curries", "Tandoor Breads", "Chinese Dishes", "Pav Bhaji", "Pure Vegetarian"];

/* Listed hours: 10:30 AM to 12:00 AM, checked against India time */
const OPENS_AT = 10 * 60 + 30;
const isOpenNow = () => {
  const [h, m] = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .format(new Date()).split(":").map(Number);
  return h * 60 + m >= OPENS_AT;
};

const ICONS = {
  arrow: <path d="M7 17L17 7M8 7h9v9" />,
  pin: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  chat: <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5z" />
};

/* Drawn icons, so arrows never turn into blue emoji boxes */
const Icon = ({ name }) => (
  <svg className={`vv-icon vv-i-${name}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
);

function Reveal({ children, from = "up", delay = 0, className = "" }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.1 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`vv-reveal vv-${from} ${seen ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export default function Visit() {
  const [open, setOpen] = useState(isOpenNow);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setOpen(isOpenNow()), 60000);
    return () => clearInterval(timer);
  }, []);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* copying is blocked in some browsers */ }
  };

  const actions = [
    ["pin", "Get directions", "Open the route in Google Maps", directionsUrl, true],
    ["phone", "Call us", "+91 93234 18418", phoneLink, false],
    ["chat", "Message us", "Chat with us on WhatsApp", waLink, true]
  ];

  return (
    <div className="vv">
      <style>{CSS}</style>

      {/* HERO */}
      <section className="vv-hero">
        <img src="/images/restaurant-interior.webp" alt="Restaurant dining area" />
        <div className="vv-shade" />
        <div className="vv-hero-copy">
          <div className="vv-eyebrow"><Eyebrow>WE LOOK FORWARD TO SEEING YOU</Eyebrow></div>
          <h1><span>Visit <em>Vyas</em></span><span>Bhojnalaya.</span></h1>
          <p>Drop in for vegetarian thalis, Indian favourites and Chinese dishes in Virar West.</p>
          <div className={`vv-status ${open ? "open" : ""}`}>
            <b />{open ? "Open now, as per listed hours" : "Closed now, listed opening is 10:30 AM"}
          </div>
        </div>
        <div className="vv-pin" aria-hidden="true"><i /><i /><Icon name="pin" /></div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="vv-actions">
        {actions.map(([icon, title, text, href, newTab], i) => (
          <Reveal key={title} delay={i * 130} className="vv-cell">
            <a className="vv-action" href={href} {...(newTab ? { target: "_blank", rel: "noreferrer" } : {})}>
              <span className="vv-round"><Icon name={icon} /></span>
              <span><strong>{title}</strong><small>{text}</small></span>
              <Icon name="arrow" />
            </a>
          </Reveal>
        ))}
      </section>

      {/* DETAILS AND MAP */}
      <section className="vv-details">
        <Reveal from="left">
          <div className="vv-eyebrow"><Eyebrow>PLAN YOUR VISIT</Eyebrow></div>
          <h2>Find us in<br /><em>Virar West.</em></h2>

          <div className="vv-row">
            <span className="vv-round"><Icon name="pin" /></span>
            <div>
              <h3>Restaurant address</h3>
              <p>{address}</p>
              <a href={mapsUrl} target="_blank" rel="noreferrer">Open exact address in Google Maps <Icon name="arrow" /></a>
              <button type="button" onClick={copyAddress} aria-live="polite">{copied ? "Copied!" : "Copy address"}</button>
            </div>
          </div>

          <div className="vv-row">
            <span className="vv-round"><Icon name="phone" /></span>
            <div>
              <h3>Call us</h3>
              <p>+91 93234 18418</p>
              <a href={phoneLink}>Call Vyas Bhojnalaya <Icon name="arrow" /></a>
            </div>
          </div>

          <div className="vv-row">
            <span className="vv-round"><Icon name="clock" /></span>
            <div>
              <h3>Opening hours</h3>
              <p>10:30 AM – 12:00 AM (as listed; please confirm before visiting).</p>
              <a href={phoneLink}>Call to confirm today's hours <Icon name="arrow" /></a>
            </div>
          </div>

          <a className="vv-button" href={waLink} target="_blank" rel="noreferrer">Message us <Icon name="arrow" /></a>
        </Reveal>

        <Reveal from="right" delay={150} className="vv-map-wrap">
          <div className="vv-map">
            <div className="vv-map-top"><span>FIND VYAS BHOJNALAYA</span><b>Woodland Cinemas · Agashi Road</b></div>
            <iframe title="Google map search for Vyas Bhojnalaya, Shop 11, Matru Chaya, Woodland Cinemas, Agashi Road, Virar West" src={embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            <div className="vv-map-bottom">
              <span>SHOP NO. 11 · MATRU CHAYA · VIRAR WEST</span>
              <a href={mapsUrl} target="_blank" rel="noreferrer">Open in Google Maps <Icon name="arrow" /></a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* MOVING STRIP */}
      <div className="vv-marquee" aria-hidden="true">
        <div>{[...WORDS, ...WORDS, ...WORDS, ...WORDS].map((w, i) => <span key={i}>{w}<em>✦</em></span>)}</div>
      </div>
    </div>
  );
}

const CSS = `
.vv{--navy:#193748;--gold:#e6b958;--blue:#719fba;--pale:#eaf5fb;--muted:#71828b;font-family:'DM Sans',sans-serif;background:#fff;color:var(--navy);overflow:clip}
.vv *{box-sizing:border-box}
.vv h1,.vv h2,.vv h3,.vv p{margin:0}
.vv-icon{width:20px;height:20px;flex:0 0 auto}
.vv-i-arrow{width:14px;height:14px;transition:transform .3s}
.vv a:hover>.vv-i-arrow{transform:translate(4px,-4px)}

.vv-hero{position:relative;min-height:560px;display:flex;align-items:center;padding:70px 8% 120px;color:#fff;overflow:hidden;background:var(--navy);isolation:isolate}
.vv-hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;animation:vvZoom 16s ease-in-out infinite alternate}
.vv-shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#0c1f2cf2,#193748d9 45%,#19374844)}
.vv-hero-copy{max-width:620px}
.vv-hero-copy>*{animation:vvUp .9s cubic-bezier(.2,.8,.2,1) both}
.vv-hero .vv-eyebrow,.vv-hero .vv-eyebrow *{color:var(--gold)!important}
.vv h1{color:#fff;font:600 clamp(48px,7vw,88px)/1.08 'Playfair Display',serif;letter-spacing:-1.5px;margin:24px 0;animation:none}
.vv h1>span{display:block;animation:vvUp .9s .15s cubic-bezier(.2,.8,.2,1) both}
.vv h1>span+span{animation-delay:.35s}
.vv h1 em{font-weight:500;background:linear-gradient(100deg,var(--gold) 35%,#fff4d2 50%,var(--gold) 65%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;padding-right:.1em;animation:vvShine 5s linear infinite}
.vv-hero p{max-width:460px;font-size:15px;line-height:1.9;color:#d6e3ea;animation-delay:.5s}
.vv-status{display:inline-flex;align-items:center;gap:11px;margin-top:28px;padding:11px 18px;border:1px solid #ffffff40;border-radius:3px;background:#ffffff17;backdrop-filter:blur(8px);font-size:12px;font-weight:700;animation-delay:.7s}
.vv-status b{width:9px;height:9px;border-radius:50%;background:#f0a060}
.vv-status.open b{background:#5fe093;animation:vvPulse 1.6s infinite}
.vv-pin{position:absolute;right:16%;top:40%;width:86px;height:86px;border-radius:50%;background:var(--gold);color:var(--navy);display:grid;place-items:center;animation:vvBob 2.4s ease-in-out infinite}
.vv-pin .vv-icon{width:40px;height:40px}
.vv-pin i{position:absolute;inset:0;border-radius:50%;border:2px solid var(--gold);animation:vvRing 2.4s ease-out infinite}
.vv-pin i+i{animation-delay:1.2s}

.vv-actions{position:relative;z-index:2;display:grid;grid-template-columns:repeat(3,1fr);gap:20px;max-width:1150px;margin:-55px auto 0;padding:0 22px}
.vv-cell{display:flex}
.vv-action{display:flex;align-items:center;gap:16px;width:100%;background:#fff;color:var(--navy);text-decoration:none;border-radius:4px;padding:24px;box-shadow:0 16px 40px #1937481f;border-bottom:3px solid var(--gold);transition:transform .35s,background .35s,color .35s}
.vv-action:hover{transform:translateY(-8px);background:var(--navy);color:#fff}
.vv-action>span:nth-child(2){flex:1;min-width:0}
.vv-action strong{display:block;font:600 19px 'Playfair Display',serif;margin-bottom:4px}
.vv-action small{font-size:11px;opacity:.7}
.vv-round{width:52px;height:52px;flex:0 0 52px;border-radius:50%;display:grid;place-items:center;background:var(--pale);color:var(--navy);transition:transform .5s,background .3s}
.vv-action:hover .vv-round,.vv-row:hover .vv-round{background:var(--gold);color:var(--navy);transform:rotate(360deg)}

.vv-reveal{opacity:0;transition:opacity .9s,transform .9s cubic-bezier(.2,.8,.2,1)}
.vv-up{transform:translateY(45px)}.vv-left{transform:translateX(-55px)}.vv-right{transform:translateX(55px)}
.vv-reveal.in{opacity:1;transform:none}

.vv-details{display:grid;grid-template-columns:.9fr 1.1fr;gap:6%;max-width:1200px;margin:auto;padding:100px 28px}
.vv h2{color:var(--navy);font:600 clamp(36px,4.4vw,54px)/1.16 'Playfair Display',serif;margin:18px 0 30px}
.vv h2 em{color:var(--blue);font-weight:500}
.vv-row{display:flex;gap:18px;padding:24px 10px;border-top:1px solid #e0ebf1;transition:background .3s,padding .3s}
.vv-row:hover{background:#f4f9fc;padding-left:18px}
.vv-row>div{min-width:0}
.vv-row h3{font:600 20px 'Playfair Display',serif;color:var(--navy)}
.vv-row p{font-size:13px;line-height:1.8;color:var(--muted);margin:7px 0 10px;overflow-wrap:anywhere}
.vv-row a{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:700;color:#527e95;text-decoration:none}
.vv-row button{display:block;margin-top:12px;border:1px solid #d5e4ec;background:#fff;color:var(--navy);border-radius:3px;padding:8px 14px;font:700 11px 'DM Sans',sans-serif;cursor:pointer;transition:.3s}
.vv-row button:hover{background:var(--navy);color:var(--gold)}
.vv-button{display:inline-flex;align-items:center;gap:18px;margin-top:20px;background:var(--navy);color:#fff;text-decoration:none;font-size:12px;font-weight:700;padding:17px 27px;border-radius:3px;transition:.3s}
.vv-button:hover{background:var(--gold);color:var(--navy);transform:translateY(-4px)}

.vv-map-wrap{display:flex;min-width:0}
.vv-map{display:flex;flex-direction:column;width:100%;border-radius:4px;overflow:hidden;background:var(--navy);box-shadow:0 26px 55px #19374830;transition:transform .4s}
.vv-map:hover{transform:translateY(-6px)}
.vv-map-top{padding:24px 28px;color:#fff}
.vv-map-top span{display:block;color:var(--gold);font-size:10px;font-weight:700;letter-spacing:3px;margin-bottom:9px}
.vv-map-top b{font:600 21px 'Playfair Display',serif}
.vv-map iframe{flex:1;width:100%;min-height:440px;border:0;background:var(--pale)}
.vv-map-bottom{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;padding:18px 28px;color:#c5d6e0;font-size:10px;letter-spacing:1px}
.vv-map-bottom a{display:inline-flex;align-items:center;gap:8px;color:var(--gold);font-weight:700;text-decoration:none}

.vv-marquee{background:var(--pale);overflow:hidden;white-space:nowrap;padding:18px 0}
.vv-marquee>div{display:inline-block;animation:vvMarquee 34s linear infinite;font:italic 500 20px 'Playfair Display',serif}
.vv-marquee em{color:var(--gold);font-style:normal;font-size:13px;margin:0 32px}

@keyframes vvUp{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:none}}
@keyframes vvZoom{to{transform:scale(1.15)}}
@keyframes vvShine{from{background-position:100% 0}to{background-position:-150% 0}}
@keyframes vvPulse{0%{box-shadow:0 0 0 0 #5fe09399}100%{box-shadow:0 0 0 11px #5fe09300}}
@keyframes vvBob{50%{transform:translateY(-14px)}}
@keyframes vvRing{from{opacity:.9}to{opacity:0;transform:scale(2.1)}}
@keyframes vvMarquee{to{transform:translateX(-50%)}}

@media(max-width:900px){
  .vv-actions,.vv-details{grid-template-columns:1fr}
  .vv-actions{max-width:500px;gap:14px}
  .vv-details{padding:70px 7%;gap:50px}
  .vv-pin{display:none}
}
@media(prefers-reduced-motion:reduce){.vv *,.vv *:before,.vv *:after{animation:none!important;transition:none!important}.vv-reveal{opacity:1;transform:none}.vv h1 em{color:var(--gold)}.vv-pin i{display:none}}
`;

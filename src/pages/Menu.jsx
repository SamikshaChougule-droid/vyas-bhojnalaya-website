import React, { useEffect, useMemo, useRef, useState } from "react";

const MENU = [
  { name: "Thali", subtitle: "Complete meals, served with all the essentials", items: [
    ["Full Thali",120,"3 sabji, dal, rice, 6 roti, sweet, papad and salad."],
    ["Half Thali",70,"2 sabji, dal, rice and 3 roti."],
    ["Roti Sabji",70,"5 roti with 2 vati sabji."],
    ["Dal Rice Plate",70,"Dal, rice, papad and salad."],
    ["Puri Bhaji",80,"6 puri with bhaji."],
    ["Kadi Khichdi",100]
  ]},
  { name: "Jain Sabji", subtitle: "Jain-friendly choices", items: [
    ["Sev Tomato",120],["Bhindi Fry",140]
  ]},
  { name: "Main Course", subtitle: "Everyday Indian favourites", items: [
    ["Dal Fry",120],["Dal Tadka Fry",140],["Dal Palak",140],["Dal Kadai",150],["Dal Handi",150],["Butter Dal Fry",160],
    ["Aloo Jeera",120],["Aloo Mutter",140],["Aloo Methi",150],["Aloo Palak",140],["Aloo Gobi",140],["Lasuniya Aloo",130],
    ["Dum Aloo Punjabi",170],["Dum Aloo Kashmiri",170],["Plain Palak",120],["Palak Kofta",200],["Gobhi Mutter",140],
    ["Channa Masala",140],["Mix Veg",140],["Bhindi Masala",140],["Bhindi Fry",150],["Chole Masala",140],
    ["Baigan Masala",150],["Baigan Bharta",160],["Veg Bhuna",160],["Mutter Methi",160]
  ]},
  { name: "Vegetable Specialities", subtitle: "Rich gravies and special vegetable preparations", items: [
    ["Veg Kolhapuri",160],["Veg Kurma",160],["Veg Katta",170],["Veg Handi",160],["Veg Hariyali",170],
    ["Stuff Shimla Mirchi",170],["Veg Kolawada",170],["Veg Badshahi",200],["Veg Peshawari",200],
    ["Mushroom Kolhapuri",200],["Mushroom Handi",200],["Veg Patiyala",200],["Veg Chilli Milli",200],
    ["Veg Tawa",200],["Veg Nizami",200],["Veg Angara",200],["Veg Sunehari",200],["Veg Malai Kofta",200],
    ["Malai Cheese Kofta",220],["Veg Makhai Kotta",220],["Kaju Kotta",240],["Kaju Spl. Veg",240]
  ]},
  { name: "Special Punjabi Curry", subtitle: "Paneer favourites and Punjabi-style gravies", items: [
    ["Shahi Paneer",200],["Paneer Mutter",180],["Paneer Tikka Masala",200],["Paneer Kurma",180],
    ["Paneer Kadai",180],["Paneer Kolwada",200],["Paneer Methi",180],["Paneer Hariyali",180],
    ["Paneer Pasanda",180],["Paneer Bhurji",200],["Paneer Kolhapuri",200],["Paneer Palak",180],
    ["Paneer Bahar",180],["Paneer Sutani",200],["Paneer Lajawab",200],["Paneer Shansar",200],
    ["Paneer Kaju Masala",200],["Paneer Cheese",200],["Butter Masala",200],["Kaju Masala",240],["Kaju Curry",240]
  ]},
  { name: "Roti & Paratha", subtitle: "Freshly made breads to pair with your meal", items: [
    ["Phulka Roti",8],["Butter Phulka Roti",12],["Plain Paratha",20],["Butter Paratha",30],
    ["Desi Ghee Paratha",40],["Puri Plate (5 pcs.)",60],["Aloo Paratha with Dahi",80],
    ["Veg Paratha",80],["Gobi Paratha",100],["Paneer Paratha",100],["Cheese Paratha",100]
  ]},
  { name: "Rice Dishes", subtitle: "Rice, pulao and biryani favourites", items: [
    ["Steam Rice",120],["Curd Rice",120],["Lemon Rice",120],["Jeera Rice",120],["Dal Khichdi",140],
    ["Veg Pulao",120],["Green Peas Pulav",140],["Tava Pulav",140],["Veg Biryani",140],
    ["Palak Khichdi",150],["Hyderabadi Biryani",160],["Kadai Biryani",160],["Cheese Tawa Pulav",200],
    ["Paneer Biryani",180],["Paneer Pulav",170],["Cheese Pulav",200]
  ]},
  { name: "Papad, Salad & Raita", subtitle: "Simple sides and accompaniments", items: [
    ["Papad Roast",10],["Papad Fried",20],["Papad Masala",40],["Veg. Raita",70],
    ["Boondi Raita",70],["Green Salad",70],["Plain Dahi",70]
  ]},
  { name: "Tandoori Roti & Naan", subtitle: "Tandoor-fresh breads", items: [
    ["Tandoori Roti",20],["Butter Tandoori Roti",25],["Naan",30],["Butter Naan",35],["Garlic Naan",40],
    ["Butter Garlic Naan",45],["Cheese Garlic Naan",60],["Missi Roti",25],["Chilly Paratha",30],
    ["Tandoori Cheese Paratha",100],["Kalonji Chapati (Plain Naan)",30],["Kulcha",25],["Butter Kulcha",30]
  ]},
  { name: "Pav Bhaji", subtitle: "Mumbai's much-loved street-food classic", items: [
    ["Bhaji",80],["Pav Bhaji",90],["Jain Bhaji",100],["Butter Pav Bhaji",90],["Jain Pav Bhaji",110],
    ["Khada Pav Bhaji",130],["Cheese Pav Bhaji",140],["Special Pav Bhaji",150],["Butter Pav",10],["Masala Pav",70]
  ]},
  { name: "Chole Bhature", subtitle: "A hearty North Indian favourite", items: [
    ["Chole Bhature",150],["Bhature",25]
  ]},
  { name: "Chinese Starters", subtitle: "Crispy and flavourful Indo-Chinese bites", items: [
    ["Veg. Ball Chilli",140],["Paneer Chilli",180],["Veg. Crispy",150],["Paneer Crispy",180],
    ["Paneer Manchurian",180],["Veg. Manchurian",140],["Paneer 65",180]
  ]},
  { name: "Soup", subtitle: "Warm bowls to start your meal", items: [
    ["Veg. Clear Soup",70],["Manchow Soup",80],["Hot N Sour Soup",90],["Manchurian Soup",90],["Royal Soup",100]
  ]},
  { name: "Chinese Rice", subtitle: "Wok-tossed rice favourites", items: [
    ["Veg. Fried Rice",120],["Singapore Fried Rice",140],["Mushroom Fried Rice",160],["Schezwan Fried Rice",160],
    ["Garlic Fried Rice",150],["Combination Rice",150],["Triple Schezwan Rice",200],["Manchurian Rice",160]
  ]},
  { name: "Chinese Noodles", subtitle: "Noodles with a choice of classic flavours", items: [
    ["Veg. Hakka Noodles",140],["Mushroom Noodles",160],["Schezwan Noodles",150],["Hong Kong Noodles",160],
    ["Ginger Noodles",160],["Triple Noodles",180],["Manchurian Noodles",160]
  ]},
  { name: "Parcel (Per Kg.)", subtitle: "Larger portions for sharing and taking home", items: [
    ["Veg. Pulao",650],["Veg. Biryani",700],["Veg. Paneer Biryani",800],
    ["Veg. Hyderabadi Biryani",800],["Paneer Tikka Biryani",900]
  ]},
  { name: "Extra Items", subtitle: "A little something extra", items: [
    ["Gulab Jamun (2 pcs.)",20],["Butter Milk",10],["Dahi Vati",20],
    ["500 ml Mineral Water",20],["1 Ltr. Mineral Water",20],["Cold Drink (500 ml)",50]
  ]}
];

/* Drawn icons (SVG), so they look the same on every computer and phone */
const SHAPES = {
  thali: <><circle cx="24" cy="24" r="20" /><circle cx="13.5" cy="21" r="4.5" /><circle cx="24" cy="13.5" r="4.5" /><circle cx="34.5" cy="21" r="4.5" /><path d="M13 33q2-8 11-8t11 8zM20 30l1 1M27 29l1 1" /></>,
  roti: <><ellipse cx="24" cy="21" rx="18" ry="11" /><path d="M6 21v6c0 6 8 11 18 11s18-5 18-11v-6M17 18l2 2M27 16l2 2M28 24l2 2M19 25l1 1" /></>,
  rice: <><path d="M7 25h34c-1 9-8 15-17 15S8 34 7 25zM11 25c0-7 6-12 13-12s13 5 13 12M18 20l2 2M25 17l2 2M30 21l2 1" /></>,
  curry: <><path d="M10 22h28l-3 14q-2 5-11 5t-11-5zM7 22h34M10 26H5M38 26h5M18 16q-4-4 0-8M25 16q-4-4 0-8M32 16q-4-4 0-8" /></>,
  noodles: <><path d="M8 26h32c-1 8-7 14-16 14S9 34 8 26zM14 26q-3-6 0-12M20 26q-3-6 0-12M26 26q-3-6 0-12M26 8l16 12M31 7l13 8" /></>,
  soup: <><path d="M9 24h30c0 10-6 15-15 15S9 34 9 24zM6 43h36M19 18q-4-4 0-9M28 18q-4-4 0-9" /></>,
  leaf: <><path d="M10 38C8 20 20 9 40 9c0 20-11 31-30 29zM8 42c6-12 14-19 24-24" /></>,
  paneer: <><path d="M5 43l7-7M36 12l7-7M17 24l7 7-7 7-7-7zM24 17l7 7-7 7-7-7zM31 10l7 7-7 7-7-7z" /></>,
  bread: <><path d="M9 23c-6-4-3-13 6-13h18c9 0 12 9 6 13v14q0 3-3 3H12q-3 0-3-3z" /><path d="M17 19l4 4M27 18l4 4" /></>,
  chilli: <><path d="M31 15c6 4 3 16-7 22-6 4-13 4-17 2 10-1 13-7 15-14 1-6 3-11 9-10zM31 15q0-7 8-8" /></>,
  glass: <><path d="M12 10h24l-3 31q0 2-2 2H17q-2 0-2-2zM13 19h22M27 19l5-15h7" /></>,
  sweet: <><circle cx="17" cy="23" r="8" /><circle cx="31" cy="23" r="8" /><path d="M6 31h36c-2 7-9 10-18 10S8 38 6 31z" /></>,
  bag: <><path d="M10 16h28l3 26H7zM17 20v-7a7 7 0 0 1 14 0v7" /></>
};

function Icon({ name }) {
  return (
    <svg className="vx-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {SHAPES[name] || SHAPES.thali}
    </svg>
  );
}

/* One icon per category, in the same order as MENU */
const ICONS = ["thali","leaf","curry","leaf","paneer","roti","rice","leaf","roti","bread","bread","chilli","soup","rice","noodles","bag","sweet"];

/* Picks a better icon from the dish name. First match wins. */
const ICON_RULES = [
  [/water|cold drink|milk/i,"glass"],[/jamun/i,"sweet"],[/soup/i,"soup"],[/noodle/i,"noodles"],
  [/rice|biryani|pulao|pulav|khichdi/i,"rice"],[/pav|bhature/i,"bread"],
  [/roti|naan|paratha|kulcha|chapati|puri/i,"roti"],[/thali/i,"thali"],[/salad|raita|papad|palak|methi/i,"leaf"],
  [/paneer|cheese/i,"paneer"],[/chilli|schezwan/i,"chilli"],[/dal|chole|channa|sabji|bhaji|masala/i,"curry"]
];
const iconFor = (name, fallback) => (ICON_RULES.find(([re]) => re.test(name)) || [0, fallback])[1];

/* Signature cards: change these four names to whatever the restaurant wants to highlight */
const PICKS = [["Thali","Full Thali"],["Special Punjabi Curry","Paneer Tikka Masala"],["Rice Dishes","Veg Biryani"],["Pav Bhaji","Special Pav Bhaji"]]
  .map(([section, name]) => ({ section, item: MENU.find(s => s.name === section).items.find(i => i[0] === name) }));

const totalDishes = MENU.reduce((n, s) => n + s.items.length, 0);
const SPARKS = Array.from({ length: 10 }, (_, i) => i);

/* Fades and slides its children in when they scroll into view */
function Reveal({ children, delay = 0, from = "up", className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) { setShown(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.08 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`vx-reveal vx-from-${from} ${shown ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* Number that counts up when the page opens */
function CountUp({ to }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let frame, start;
    const tick = time => {
      start = start || time;
      const progress = Math.min((time - start) / 1400, 1);
      setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return value;
}

/* 3D tilt that follows the mouse */
const tilt = event => {
  const el = event.currentTarget, box = el.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  el.style.setProperty("--rx", `${-y * 10}deg`);
  el.style.setProperty("--ry", `${x * 10}deg`);
};
const untilt = event => {
  event.currentTarget.style.setProperty("--rx", "0deg");
  event.currentTarget.style.setProperty("--ry", "0deg");
};

function Title({ script, accent, sub }) {
  return (
    <Reveal className="vx-title">
      <h2>{script} <em>{accent}</em></h2>
      <div className="vx-divider"><i />✦<i /></div>
      <p>{sub}</p>
    </Reveal>
  );
}

export default function Menu() {
  const [active, setActive] = useState("All Menu");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MENU
      .filter(s => active === "All Menu" || s.name === active)
      .map(s => ({ ...s, items: s.items.filter(i => !q || i[0].toLowerCase().includes(q) || (i[2] || "").toLowerCase().includes(q)) }))
      .filter(s => s.items.length);
  }, [active, search]);

  return (
    <main className="vx">
      <style>{CSS}</style>

      {/* HERO */}
      <header className="vx-hero">
        <img className="vx-hero-bg" src="/images/hero-thali.webp" alt="" />
        <div className="vx-hero-shade" />
        <div className="vx-hero-content">
          <span className="vx-eyebrow">Pure Vegetarian Cuisine</span>
          <h1><span>Our Menu of</span><span><em>Pure Veg.</em></span><span>Favourites.</span></h1>
          <p>Wholesome thalis, traditional Indian curries, Punjabi specialities and Chinese favourites from Vyas Bhojnalaya, Virar.</p>
          <a className="vx-cta" href="#vx-menu">Explore Our Menu <i>↓</i></a>
          <div className="vx-stats">
            <div><strong><CountUp to={totalDishes} /></strong>Dishes</div>
            <div><strong><CountUp to={MENU.length} /></strong>Categories</div>
            <div><strong><CountUp to={40} /></strong>Years of experience</div>
          </div>
        </div>
        <div className="vx-side-text" aria-hidden="true">A good meal brings everyone together</div>
      </header>

      {/* MOVING STRIP */}
      <div className="vx-marquee" aria-hidden="true">
        <div>{[...MENU, ...MENU].map((s, i) => <span key={i}>{s.name} <em>✺</em></span>)}</div>
      </div>

      {/* SIGNATURE PICKS */}
      <section className="vx-wrap">
        <Title script="Our Signature" accent="Picks." sub="Four favourites to start your meal with." />
        <div className="vx-picks">
          {PICKS.map(({ section, item }, i) => (
            <Reveal key={item[0]} delay={i * 130} from="zoom">
              <article className="vx-card" onMouseMove={tilt} onMouseLeave={untilt}>
                <div className="vx-bigplate">
                  <div className="vx-ring" />
                  <span><Icon name={iconFor(item[0], "thali")} /></span>
                </div>
                <h3>{item[0]}</h3>
                <p>{item[2] || section}</p>
                <div className="vx-tag">₹{item[1]}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FULL MENU */}
      <section className="vx-menu" id="vx-menu">
        {SPARKS.map(i => (
          <span key={i} className="vx-side" aria-hidden="true"
            style={{ [i % 2 ? "right" : "left"]: `${1 + (i % 3)}%`, top: `${3 + i * 8}%`, animationDelay: `${-i * 0.7}s` }}>✦</span>
        ))}
        <div className="vx-wrap">
          <Title script="Find your" accent="favourite." sub={`${totalDishes} dishes. Search by name or pick a category.`} />

          <label className="vx-search">
            <svg className="vx-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden="true"><circle cx="21" cy="21" r="13" /><path d="M31 31l10 10" /></svg>
            <input type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search for a dish..." aria-label="Search menu items" />
          </label>

          <nav className="vx-tabs" aria-label="Menu categories">
            {["All Menu", ...MENU.map(s => s.name)].map((name, i) => (
              <button type="button" key={name} className={active === name ? "on" : ""} aria-pressed={active === name} onClick={() => setActive(name)}>
                <Icon name={i ? ICONS[i - 1] : "thali"} />{name}
              </button>
            ))}
          </nav>

          <div aria-live="polite">
            {filtered.map(section => {
              const icon = ICONS[MENU.findIndex(s => s.name === section.name)];
              return (
                <section className="vx-section" key={section.name}>
                  <Reveal from="left" className="vx-head">
                    <span className="vx-head-icon"><Icon name={icon} /></span>
                    <div><h3>{section.name}</h3><p>{section.subtitle}</p></div>
                    <small>{section.items.length} items</small>
                  </Reveal>
                  <div className="vx-grid">
                    {section.items.map(([name, price, description], i) => (
                      <Reveal key={name} from={i % 2 ? "right" : "left"} delay={(i % 2) * 90}>
                        <article className="vx-item">
                          <div className="vx-plate"><span><Icon name={iconFor(name, icon)} /></span></div>
                          <div className="vx-info">
                            <div className="vx-line">
                              <h4>{name}</h4><i /><b>₹{price}</b>
                            </div>
                            <p><span className="vx-veg" title="Vegetarian" />{description || section.name}</p>
                          </div>
                        </article>
                      </Reveal>
                    ))}
                  </div>
                </section>
              );
            })}
            {!filtered.length && <div className="vx-empty"><span><Icon name="thali" /></span><h3>No dishes found</h3>Try another name or category.</div>}
          </div>

          <Reveal className="vx-note">
            <b>A note about our menu</b><br />Prices are transcribed from the restaurant menu shared with us. Availability and prices may change. Please confirm with the restaurant before ordering. Parcel prices are listed per kilogram.
          </Reveal>
        </div>
      </section>
    </main>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Playfair+Display:ital,wght@0,600;0,700;1,500;1,600&display=swap');
.vx{--navy:#1a3446;--blue:#5f8ea8;--gold:#e4b95b;--pale:#e8f3f9;--ink:#1a3446;--muted:#718793;background:#fff;color:var(--ink);font-family:'DM Sans',sans-serif;overflow:clip}
.vx *{box-sizing:border-box}
.vx h1,.vx h2,.vx h3,.vx h4,.vx p{margin:0}
.vx-wrap{max-width:1140px;margin:auto;padding:70px 22px;position:relative}

.vx-hero{position:relative;min-height:680px;display:flex;align-items:center;color:#fff;overflow:hidden;background:var(--navy)}
.vx-hero-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:vxZoom 18s ease-in-out infinite alternate}
.vx-hero-shade{position:absolute;inset:0;background:linear-gradient(90deg,#132a39fa 0%,#1a3446e6 40%,#1a344655 100%)}
.vx-hero-content{position:relative;z-index:2;padding:70px 7%;max-width:780px}
.vx-hero-content>*{animation:vxUp .9s cubic-bezier(.2,.8,.2,1) both}
.vx-eyebrow{display:flex;align-items:center;gap:14px;color:var(--gold);font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase}
.vx-eyebrow:before{content:"";width:38px;height:2px;background:var(--gold);animation:vxLine 1.2s .3s both}
.vx h1{font:600 clamp(48px,7vw,92px)/1.08 'Playfair Display',serif;letter-spacing:-1.5px;margin:24px 0 22px}
.vx h1>span{display:block;animation:vxUp .9s both}
.vx h1>span:nth-child(2){animation-delay:.18s}.vx h1>span:nth-child(3){animation-delay:.36s}
.vx h1 em{font-weight:500;background:linear-gradient(100deg,var(--gold) 35%,#fff3cf 50%,var(--gold) 65%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;padding:0 .12em .14em 0;animation:vxShine 5s linear infinite}
.vx-hero p{max-width:520px;margin:0 0 30px;line-height:1.9;font-size:15px;color:#e6eef3;animation-delay:.45s}
.vx-cta{display:inline-flex;gap:22px;background:var(--gold);color:var(--navy);text-decoration:none;font-weight:700;font-size:13px;padding:18px 26px;border-radius:3px;animation-delay:.55s!important;transition:transform .3s,box-shadow .3s}
.vx-cta:hover{transform:translateY(-4px);box-shadow:0 16px 34px #e4b95b55}
.vx-cta i{font-style:normal;animation:vxBob 1.3s ease-in-out infinite}
.vx-stats{display:flex;gap:clamp(22px,5vw,55px);margin-top:44px;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#b9cbd6;animation-delay:.7s}
.vx-stats strong{display:block;font:600 34px 'Playfair Display',serif;color:var(--gold);letter-spacing:0}
.vx-side-text{position:absolute;z-index:2;right:26px;top:50%;transform:translateY(-50%);writing-mode:vertical-rl;white-space:nowrap;font-size:9px;letter-spacing:5px;text-transform:uppercase;color:#ffffffb3}
.vx-side{position:absolute;pointer-events:none;color:var(--gold);animation:vxFloat 7s ease-in-out infinite}

.vx-marquee{background:var(--pale);color:var(--navy);overflow:hidden;padding:17px 0;white-space:nowrap}
.vx-marquee>div{display:inline-block;animation:vxMarquee 40s linear infinite;font:600 18px 'Playfair Display',serif}
.vx-marquee span{margin-right:28px}.vx-marquee em{color:var(--gold);font-style:normal;margin-left:24px}

.vx-title{text-align:center;margin-bottom:45px}
.vx-title h2{font:600 clamp(34px,5vw,48px)/1.25 'Playfair Display',serif;color:var(--navy)}
.vx-title h2 em{font-weight:500;color:var(--blue)}
.vx-title p{color:var(--muted);font-size:14px}
.vx-divider{display:flex;align-items:center;justify-content:center;gap:12px;color:var(--gold);margin:4px 0 12px}
.vx-divider i{width:0;height:2px;background:var(--gold);transition:width 1s .3s}
.vx-title.in .vx-divider i{width:60px}

.vx-reveal{opacity:0;transition:opacity .7s ease,transform .7s cubic-bezier(.2,.8,.2,1)}
.vx-from-up{transform:translateY(40px)}.vx-from-left{transform:translateX(-45px)}.vx-from-right{transform:translateX(45px)}.vx-from-zoom{transform:scale(.7) translateY(30px)}
.vx-reveal.in{opacity:1;transform:none}

.vx-picks{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}
.vx-picks>.vx-reveal{display:flex}
.vx-card{--rx:0deg;--ry:0deg;width:100%;background:#fff;border-radius:4px;padding:30px 18px 24px;text-align:center;box-shadow:0 14px 35px #1a344614;transform:perspective(700px) rotateX(var(--rx)) rotateY(var(--ry));transition:transform .15s,box-shadow .3s}
.vx-card:hover{box-shadow:0 26px 50px #1a34462e}
.vx-bigplate{position:relative;width:132px;height:132px;margin:0 auto 20px;display:grid;place-items:center}
.vx-bigplate span{width:108px;height:108px;border-radius:50%;display:grid;place-items:center;font-size:56px;background:radial-gradient(circle,#fff 45%,#d9edf7 100%);box-shadow:inset 0 0 0 8px #fff,0 8px 22px #1a344626;transition:transform .6s cubic-bezier(.3,1.6,.5,1)}
.vx-card:hover .vx-bigplate span{transform:rotate(360deg) scale(1.1)}
.vx-ring{position:absolute;inset:0;border-radius:50%;border:2px dashed var(--gold);animation:vxSpin 16s linear infinite}
.vx-card h3{font:700 18px 'Playfair Display',serif;margin-bottom:8px}
.vx-card p{font-size:12px;line-height:1.7;color:var(--muted);min-height:42px}
.vx-tag{display:inline-block;margin-top:14px;background:var(--navy);color:#fff;font-weight:700;padding:8px 22px;border-radius:3px}

.vx-menu{position:relative;background:linear-gradient(180deg,var(--pale),#f8fbfd)}
.vx-side{font-size:22px;opacity:.6}
.vx-search{display:flex;align-items:center;gap:12px;max-width:470px;margin:0 auto 24px;background:#fff;border:2px solid transparent;border-radius:3px;padding:0 22px;box-shadow:0 10px 30px #1a344617;transition:.35s}
.vx-search:focus-within{border-color:var(--blue);transform:scale(1.04)}
.vx-search input{flex:1;min-width:0;border:0;outline:0;height:52px;font:14px 'DM Sans',sans-serif;background:none;color:var(--ink)}
.vx-tabs{display:flex;flex-wrap:wrap;justify-content:center;gap:9px;background:#ffffffc7;backdrop-filter:blur(10px);padding:18px;border-radius:4px;box-shadow:0 10px 30px #1a344612;margin-bottom:45px}
.vx-tabs button{display:flex;align-items:center;gap:7px;border:1px solid #d5e4ec;background:#fff;color:var(--ink);border-radius:3px;padding:10px 15px;font:700 12px 'DM Sans',sans-serif;cursor:pointer;transition:transform .25s,background .25s,color .25s}
.vx-tabs button:hover{transform:translateY(-4px);border-color:var(--blue)}
.vx-tabs button:hover span{animation:vxWiggle .5s}
.vx-tabs button.on{background:var(--navy);border-color:transparent;color:#fff;box-shadow:0 8px 20px #1a344633;animation:vxPop .4s}

.vx-section{margin-bottom:50px}
.vx-head{display:flex;align-items:center;gap:15px;margin-bottom:20px}
.vx-head-icon{width:58px;height:58px;flex:0 0 58px;display:grid;place-items:center;font-size:28px;border-radius:4px;background:var(--navy);box-shadow:0 8px 20px #e4b95b40;animation:vxBob 2.6s ease-in-out infinite}
.vx-head h3{font:700 27px 'Playfair Display',serif;color:var(--navy)}
.vx-head p{font-size:12px;color:var(--muted)}
.vx-head small{margin-left:auto;white-space:nowrap;background:#fff;border-radius:4px;padding:6px 13px;font-weight:700;color:var(--blue)}
.vx-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.vx-grid>.vx-reveal{display:flex}
.vx-item{position:relative;overflow:hidden;width:100%;display:flex;align-items:center;gap:15px;background:#fff;border-radius:4px;padding:14px 18px 14px 14px;box-shadow:0 6px 18px #1a34460f;transition:transform .3s,box-shadow .3s}
.vx-item:before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:linear-gradient(var(--gold),var(--gold));transform:scaleY(0);transition:transform .35s}
.vx-item:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,#e4b95b33,transparent);transform:skewX(-20deg);pointer-events:none}
.vx-item:hover{transform:translateY(-6px);box-shadow:0 18px 34px #1a344624}
.vx-item:hover:before{transform:scaleY(1)}
.vx-item:hover:after{left:130%;transition:left .8s}
.vx-plate{width:64px;height:64px;flex:0 0 64px;border-radius:50%;display:grid;place-items:center;font-size:31px;background:var(--pale);border:5px solid #fff;box-shadow:0 4px 14px #1a344622;transition:transform .5s cubic-bezier(.3,1.6,.5,1)}
.vx-item:hover .vx-plate{transform:rotate(20deg) scale(1.15)}
.vx-info{flex:1;min-width:0}
.vx-line{display:flex;align-items:baseline;gap:8px}
.vx-line h4{font:700 15px 'DM Sans',sans-serif}
.vx-line i{flex:1;min-width:14px;border-bottom:2px dotted #cfdfe8}
.vx-line b{font:700 18px 'Playfair Display',serif;color:#a97c1f}
.vx-info p{display:flex;align-items:center;gap:7px;font-size:11px;color:var(--muted);margin-top:6px;line-height:1.5}
.vx-veg{width:11px;height:11px;flex:0 0 11px;border:1.5px solid #3f9b63;display:grid;place-items:center}
.vx-veg:after{content:"";width:5px;height:5px;border-radius:50%;background:#3f9b63}
.vx-empty{text-align:center;padding:50px;color:var(--muted)}.vx-empty span{font-size:54px;display:inline-block;animation:vxWiggle 1s infinite}
.vx-note{background:var(--navy);color:#d3e2ec;border-radius:4px;padding:24px 28px;font-size:12px;line-height:1.8;text-align:center}
.vx-note b{color:var(--gold);font-size:14px}

@keyframes vxLine{from{width:0}}
@keyframes vxUp{from{opacity:0;transform:translateY(35px)}to{opacity:1;transform:none}}
@keyframes vxZoom{to{transform:scale(1.18)}}
@keyframes vxShine{from{background-position:100% 0}to{background-position:-150% 0}}
@keyframes vxFloat{50%{transform:translateY(-24px) rotate(18deg)}}
@keyframes vxPulse{0%{box-shadow:0 0 0 0 #55e08f99}100%{box-shadow:0 0 0 12px #55e08f00}}
@keyframes vxBob{50%{transform:translateY(-6px)}}
@keyframes vxSpin{to{transform:rotate(360deg)}}
@keyframes vxMarquee{to{transform:translateX(-50%)}}
@keyframes vxWiggle{25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}
@keyframes vxPop{50%{transform:scale(1.12)}}

@media(max-width:900px){.vx-picks{grid-template-columns:repeat(2,1fr)}.vx-side{display:none}}
@media(max-width:700px){
  .vx-grid{grid-template-columns:1fr}
  .vx-wrap{padding:52px 16px}
  .vx-tabs{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;padding:14px}
  .vx-tabs button{white-space:nowrap}
  .vx-side-text{display:none}
}
@media(max-width:480px){.vx-picks{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.vx *,.vx *:before,.vx *:after{animation:none!important;transition:none!important}.vx-reveal{opacity:1;transform:none}.vx-divider i{width:60px}.vx h1 em{color:var(--gold)}}

/* icons and finishing touches */
.vx-icon{width:1em;height:1em;flex:0 0 auto;display:block}
.vx h1,.vx h2,.vx h3,.vx b,.vx strong,.vx-tag{font-variant-numeric:lining-nums}
.vx-bigplate span{background:var(--navy);color:var(--gold);box-shadow:0 0 0 6px #fff,0 0 0 7px #e4b95b80,0 14px 28px #1a344640}
.vx-card{border:1px solid #e3edf2;position:relative}
.vx-card:before,.vx-card:after{content:"";position:absolute;width:26px;height:26px;border:2px solid var(--gold);transition:width .45s,height .45s}
.vx-card:before{top:10px;left:10px;border-width:2px 0 0 2px}.vx-card:after{bottom:10px;right:10px;border-width:0 2px 2px 0}
.vx-card:hover:before,.vx-card:hover:after{width:calc(100% - 20px);height:calc(100% - 20px)}
.vx-plate{background:var(--pale);color:var(--navy);font-size:34px;transition:transform .5s cubic-bezier(.3,1.6,.5,1),background .3s,color .3s}
.vx-item:hover .vx-plate{background:var(--navy);color:var(--gold);transform:rotate(360deg) scale(1.1)}
.vx-head{border-bottom:1px solid #d5e4ec;padding-bottom:16px;position:relative}
.vx-head:after{content:"";position:absolute;left:0;bottom:-1px;width:0;height:3px;background:var(--gold);transition:width 1s .3s}
.vx-head.in:after{width:140px}
.vx-head-icon{color:var(--gold);font-size:34px}
.vx-tabs button .vx-icon{font-size:19px;color:#a97c1f}
.vx-tabs button.on .vx-icon{color:var(--gold)}
.vx-search>.vx-icon{font-size:19px;color:var(--blue)}
.vx-empty span{color:var(--gold)}.vx-empty .vx-icon{margin:auto}
`;

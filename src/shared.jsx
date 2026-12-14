import React, {useState} from 'react';
import {Link, NavLink, useLocation} from 'react-router-dom';

const phone='9323418418';
export const mapsUrl='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Vyas Bhojnalaya, Shop No. 11, Ground Floor, Matru Chaya, Woodland Cinemas, Agashi Road, Virar West, Maharashtra 401303, India');
export const address='Ground Floor, Woodland Cinemas, Matru Chaya, Shop No. 11, Agashi Road, Virar West, Vasai-Virar, Maharashtra 401303';
export const phoneLink=`tel:+91${phone}`;
export const waLink=`https://wa.me/91${phone}?text=${encodeURIComponent('Hello Vyas Bhojnalaya, I would like to know more about your menu and dining options.')}`;
export function ButtonLink({to,children,light=false}){return <Link className={`button ${light?'button-light':''}`} to={to}>{children}<span>↗</span></Link>}
export function Eyebrow({children}){return <div className="eyebrow"><span/> {children}</div>}
export default function Layout({children}){
 const [open,setOpen]=useState(false); const loc=useLocation(); React.useEffect(()=>{setOpen(false);window.scrollTo(0,0)},[loc.pathname]);
 const links=[['Home','/'],['Menu','/menu'],['Our Story','/our-story'],['Gallery','/gallery'],['Visit Us','/visit']];
 return <><div className="topline"><span>PURE VEGETARIAN • FAMILY DINING</span><span>Virar West, Maharashtra <i>✦</i> Open until 12 AM</span></div>
 <header className="header"><Link className="brand" to="/"><span className="brand-mark">V<span>✦</span></span><span><b>VYAS</b><small>BHOJNALAYA</small></span></Link>
 <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?'✕':'☰'}</button>
 <nav className={open?'nav nav-open':'nav'}>{links.map(([label,path])=><NavLink key={path} to={path} end={path==='/'}>{label}</NavLink>)}<Link className="nav-cta" to="/visit">Plan your visit <span>↗</span></Link></nav></header>
 <main>{children}</main>
 <footer className="footer"><div className="footer-main"><div className="footer-brand"><Link className="brand brand-footer" to="/"><span className="brand-mark">V<span>✦</span></span><span><b>VYAS</b><small>BHOJNALAYA</small></span></Link><p>Good food, generous servings and a place that feels like home. Serving vegetarian favourites in Virar.</p></div><div><h4>Explore</h4><Link to="/menu">Our Menu</Link><Link to="/our-story">Our Story</Link><Link to="/gallery">Gallery</Link><Link to="/visit">Visit Us</Link></div><div><h4>Get in touch</h4><a href={phoneLink}>+91 93234 18418</a><a href={mapsUrl} target="_blank" rel="noreferrer">Woodland Cinemas, Agashi Road, Virar West</a><span>Open until 12:00 AM*</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Vyas Bhojnalaya. All rights reserved.</span><span>*Please call to confirm today's timings and availability.</span></div></footer>
 <a className="whatsapp-float" href={waLink} target="_blank" rel="noreferrer" aria-label="Contact Vyas Bhojnalaya on WhatsApp">◔</a>
 </>;
}

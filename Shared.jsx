// Shared UI atoms & nav
const { useState, useEffect, useRef } = React;

// ---------- Icons (inline SVG, consistent 1.8 stroke) ----------
const Icon = ({ name, size = 20, className = '' }) => {
  const s = size;
  const props = { width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', className };
  switch (name) {
    case 'door':   return <svg {...props}><path d="M4 20h16"/><path d="M6 20V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v14"/><circle cx="15" cy="13" r="0.8" fill="currentColor"/></svg>;
    case 'heart':  return <svg {...props}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 1 0-7.8 7.8l1.1 1L12 21l7.7-7.6 1.1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>;
    case 'hand':   return <svg {...props}><path d="M8 13V5a2 2 0 0 1 4 0v6"/><path d="M12 11V4a2 2 0 0 1 4 0v9"/><path d="M16 9a2 2 0 0 1 4 0v6a6 6 0 0 1-6 6H11a6 6 0 0 1-6-6v-1l-2-3a1.5 1.5 0 0 1 2.5-1.5L8 12"/></svg>;
    case 'phone':  return <svg {...props}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/></svg>;
    case 'pin':    return <svg {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
    case 'clock':  return <svg {...props}><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>;
    case 'arrow':  return <svg {...props}><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>;
    case 'arrow-l':return <svg {...props}><path d="M19 12H5"/><path d="M11 18l-6-6 6-6"/></svg>;
    case 'chev-r': return <svg {...props}><path d="M9 6l6 6-6 6"/></svg>;
    case 'chev-d': return <svg {...props}><path d="M6 9l6 6 6-6"/></svg>;
    case 'bag':    return <svg {...props}><path d="M6 7h12l-1 13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>;
    case 'users':  return <svg {...props}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/></svg>;
    case 'home':   return <svg {...props}><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/></svg>;
    case 'sun':    return <svg {...props}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>;
    case 'book':   return <svg {...props}><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22.5z"/><path d="M4 4.5v18"/></svg>;
    case 'chart':  return <svg {...props}><path d="M3 3v18h18"/><path d="M7 15l4-4 4 4 6-7"/></svg>;
    case 'gift':   return <svg {...props}><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v9h14v-9"/><path d="M7.5 8a2.5 2.5 0 1 1 0-5c2 0 4.5 5 4.5 5M16.5 8a2.5 2.5 0 1 0 0-5c-2 0-4.5 5-4.5 5"/></svg>;
    case 'check':  return <svg {...props}><path d="M20 6L9 17l-5-5"/></svg>;
    case 'menu':   return <svg {...props}><path d="M3 6h18M3 12h18M3 18h18"/></svg>;
    case 'x':      return <svg {...props}><path d="M18 6L6 18M6 6l12 12"/></svg>;
    case 'fb':     return <svg {...props}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
    case 'ig':     return <svg {...props}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"/></svg>;
    case 'yt':     return <svg {...props}><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>;
    case 'quote':  return <svg {...props}><path d="M7 7h4v4H7a4 4 0 0 0 4 4v2a6 6 0 0 1-6-6V9a2 2 0 0 1 2-2zM15 7h4v4h-4a4 4 0 0 0 4 4v2a6 6 0 0 1-6-6V9a2 2 0 0 1 2-2z" fill="currentColor" stroke="none"/></svg>;
    case 'sparkle':return <svg {...props}><path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></svg>;
    case 'leaf':   return <svg {...props}><path d="M11 20A7 7 0 0 1 4 13V5a2 2 0 0 1 2-2h4a9 9 0 0 1 9 9 8 8 0 0 1-8 8z"/><path d="M4 21l5-5"/></svg>;
    default: return null;
  }
};

// ---------- Router ----------
const Router = {
  listeners: new Set(),
  go(page) { localStorage.setItem('hoh_page', page); window.scrollTo(0, 0); this.listeners.forEach(l => l(page)); },
  use() {
    const [page, setPage] = useState(() => localStorage.getItem('hoh_page') || 'home');
    useEffect(() => { const l = (p) => setPage(p); this.listeners.add(l); return () => this.listeners.delete(l); }, []);
    return [page, (p) => this.go(p)];
  }
};

// ---------- Top Nav ----------
function TopNav({ current, onNav }) {
  const [open, setOpen] = useState(false);
  const items = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'impact', label: 'Our Impact' },
    { id: 'involved', label: 'Get Involved' },
  ];
  return (
    <header className="topnav">
      <div className="container nav-row">
        <a className="logo" href="#" onClick={(e)=>{e.preventDefault();onNav('home');}}>
          <span className="logo-mark"><Icon name="home" size={22}/></span>
          <span className="logo-wordmark">
            <span className="lw-1">House of Hope</span>
            <span className="lw-2">Green Bay</span>
          </span>
        </a>
        <nav className="nav-links">
          {items.map(i => (
            <a key={i.id} href="#" onClick={(e)=>{e.preventDefault();onNav(i.id);}}
               className={'nav-link' + (current===i.id?' is-active':'')}>{i.label}</a>
          ))}
        </nav>
        <div className="nav-ctas">
          <button className="btn btn-quiet btn-sm" onClick={()=>onNav('help')}>
            <Icon name="hand" size={16}/> I need help
          </button>
          <button className="btn btn-primary" onClick={()=>onNav('donate')}>
            <Icon name="heart" size={16}/> Donate
          </button>
          <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Menu">
            <Icon name={open?'x':'menu'} size={22}/>
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-menu">
          {items.map(i => <a key={i.id} href="#" onClick={(e)=>{e.preventDefault();onNav(i.id);setOpen(false);}}>{i.label}</a>)}
          <a href="#" onClick={(e)=>{e.preventDefault();onNav('help');setOpen(false);}}>I need help</a>
          <a href="#" onClick={(e)=>{e.preventDefault();onNav('donate');setOpen(false);}} className="mm-cta">Donate →</a>
        </div>
      )}
    </header>
  );
}

// ---------- Footer ----------
function Footer({ onNav }) {
  return (
    <footer className="footer">
      {/* Top band — brand + nav columns */}
      <div className="footer-top">
        <div className="container footer-top-inner">

          {/* Brand */}
          <div className="footer-brand">
            <a className="logo" href="#" onClick={(e)=>{e.preventDefault();onNav('home');}}>
              <span className="logo-mark"><Icon name="home" size={20}/></span>
              <span className="logo-wordmark">
                <span className="lw-1">House of Hope</span>
                <span className="lw-2">Green Bay</span>
              </span>
            </a>
            <p className="footer-tagline">
              Homelessness ends<br/>with an open door.
            </p>
            <div className="footer-contact-compact">
              <a href="tel:9208846740" className="fcc-item">
                <Icon name="phone" size={13}/>
                920-884-6740
              </a>
              <span className="fcc-item">
                <Icon name="pin" size={13}/>
                1660 Christiana St, Green Bay
              </span>
            </div>
            <div className="socials">
              <a href="#" aria-label="Facebook"><Icon name="fb" size={16}/></a>
              <a href="#" aria-label="Instagram"><Icon name="ig" size={16}/></a>
              <a href="#" aria-label="YouTube"><Icon name="yt" size={16}/></a>
            </div>
          </div>

          {/* Nav columns */}
          <nav className="footer-nav">
            <div className="footer-col">
              <h5>Services</h5>
              <a href="#" onClick={(e)=>{e.preventDefault();onNav('services');}}>Emergency shelter</a>
              <a href="#" onClick={(e)=>{e.preventDefault();onNav('services');}}>Drop-In center</a>
              <a href="#" onClick={(e)=>{e.preventDefault();onNav('services');}}>Case management</a>
              <a href="#" onClick={(e)=>{e.preventDefault();onNav('help');}}>Get help now</a>
            </div>
            <div className="footer-col">
              <h5>About</h5>
              <a href="#" onClick={(e)=>{e.preventDefault();onNav('about');}}>Our story</a>
              <a href="#" onClick={(e)=>{e.preventDefault();onNav('impact');}}>Data &amp; impact</a>
              <a href="#" onClick={(e)=>{e.preventDefault();onNav('involved');}}>Careers</a>
              <a href="#" onClick={(e)=>{e.preventDefault();onNav('involved');}}>Volunteer</a>
            </div>
            <div className="footer-col">
              <h5>Give</h5>
              <a href="#" onClick={(e)=>{e.preventDefault();onNav('donate');}}>Donate online</a>
              <a href="#" onClick={(e)=>{e.preventDefault();onNav('donate');}}>Monthly giving</a>
              <a href="#" onClick={(e)=>{e.preventDefault();onNav('donate');}}>Wish list</a>
              <a href="#" onClick={(e)=>{e.preventDefault();onNav('donate');}}>Corporate partners</a>
            </div>
          </nav>

          {/* CTA card */}
          <div className="footer-cta-block">
            <div className="fcb-inner">
              <Icon name="heart" size={20}/>
              <p>$50 gives one young person a warm bed &amp; meal tonight.</p>
              <button className="btn btn-primary btn-sm" onClick={()=>onNav('donate')}>
                Donate now
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom legal bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© 2026 House of Hope Green Bay · 501(c)(3) nonprofit · EIN 39-1910940</span>
          <div className="footer-bottom-links">
            <a href="#" onClick={(e)=>e.preventDefault()}>Privacy</a>
            <a href="#" onClick={(e)=>e.preventDefault()}>Accessibility</a>
            <a href="https://www.houseofhopegb.org" target="_blank" rel="noopener noreferrer">houseofhopegb.org</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Icon, Router, TopNav, Footer });

Object.assign(window, { Icon, Router, TopNav, Footer });

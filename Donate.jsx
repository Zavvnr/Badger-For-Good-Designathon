// Donate page — unified hub consolidating: GIVE NOW, Wish List, Events,
// Corporate giving, Planned giving, Volunteer gifts-of-time
const { useState: dUS } = React;

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
  window.scrollTo({ top, behavior: 'smooth' });
}

function DonateHero({ onNav }) {
  return (
    <section className="d-hero">
      <div className="container d-hero-grid">
        <div>
          <span className="eyebrow">Ways to give</span>
          <h1>Every door that opens starts with someone like you.</h1>
          <p className="lead">
            Whether you give $10 a month, drop off diapers, show up to an event, or leave a legacy — every path leads to the same place: a young person with a safe place to sleep tonight.
          </p>
          <div className="d-hero-jumps">
            <a href="#give"      onClick={(e)=>{e.preventDefault();scrollToId('give');}}>Give money</a>
            <a href="#wishlist"  onClick={(e)=>{e.preventDefault();scrollToId('wishlist');}}>Wish list</a>
            <a href="#events"    onClick={(e)=>{e.preventDefault();scrollToId('events');}}>Events</a>
            <a href="#corporate" onClick={(e)=>{e.preventDefault();scrollToId('corporate');}}>Corporate</a>
            <a href="#legacy"    onClick={(e)=>{e.preventDefault();scrollToId('legacy');}}>Legacy giving</a>
          </div>
        </div>
        <div className="d-hero-impact">
          <div className="dhi-row"><span className="dhi-amt">$25</span><span className="dhi-outcome">One hot meal for 10 youth</span></div>
          <div className="dhi-row"><span className="dhi-amt">$50</span><span className="dhi-outcome">A warm bed &amp; meal, one night</span></div>
          <div className="dhi-row"><span className="dhi-amt">$150</span><span className="dhi-outcome">A full week of shelter</span></div>
          <div className="dhi-row dhi-feature"><span className="dhi-amt">$600</span><span className="dhi-outcome">A month of case management — life-changing.</span></div>
        </div>
      </div>
    </section>
  );
}

function GiveForm() {
  const [freq, setFreq] = dUS('monthly');
  const [amt, setAmt] = dUS(50);
  const [custom, setCustom] = dUS('');
  const presets = freq === 'monthly' ? [10, 25, 50, 100] : [50, 100, 250, 500];
  const display = custom ? parseInt(custom) || 0 : amt;
  return (
    <section className="d-give" id="give">
      <div className="container d-give-grid">
        <div className="d-give-copy">
          <span className="eyebrow">Donate</span>
          <h2>Give once. Or give monthly — it's how we keep the door open.</h2>
          <p>Monthly donors are the backbone of House of Hope. Steady gifts mean we can say yes when a young person calls at 3am.</p>
          <ul className="d-give-list">
            <li><Icon name="check" size={16}/> 100% of your gift stays in Brown County</li>
            <li><Icon name="check" size={16}/> Tax-deductible — you'll get a receipt by email</li>
            <li><Icon name="check" size={16}/> Cancel or change your monthly gift anytime</li>
          </ul>
        </div>
        <div className="d-give-form card">
          <div className="d-freq">
            <button className={'d-freq-btn' + (freq==='monthly'?' is-active':'')} onClick={()=>setFreq('monthly')}>Monthly</button>
            <button className={'d-freq-btn' + (freq==='one'?' is-active':'')} onClick={()=>setFreq('one')}>One-time</button>
          </div>
          <div className="d-amts">
            {presets.map(p => (
              <button key={p} className={'d-amt' + (amt===p && !custom?' is-active':'')} onClick={()=>{setAmt(p); setCustom('');}}>
                ${p}{freq==='monthly' && <small>/mo</small>}
              </button>
            ))}
          </div>
          <div className="d-custom">
            <span>$</span>
            <input placeholder="Other amount" value={custom} onChange={(e)=>setCustom(e.target.value.replace(/\D/g,''))} inputMode="numeric"/>
          </div>
          <div className="d-impact-line">
            <Icon name="sparkle" size={14}/>
            <span>${display}{freq==='monthly'?'/mo':''} — {display >= 150 ? 'a full week of shelter' : display >= 50 ? 'a warm bed tonight' : display >= 25 ? 'a hot meal for 10' : 'every bit helps'}</span>
          </div>
          <button className="btn btn-primary btn-lg d-submit">
            <Icon name="heart" size={18}/> Continue to secure checkout
          </button>
          <div className="d-pay-methods">
            <span>Accepted:</span> Visa · Mastercard · Amex · Apple Pay · Google Pay · ACH
          </div>
        </div>
      </div>
    </section>
  );
}

function WishList() {
  const items = [
    { cat: 'Essentials', things: ['Diapers (size 3, 4, 5)', 'Baby wipes', 'Formula (Similac)', 'Twin sheet sets', 'Pillows (new)'] },
    { cat: 'Hygiene',    things: ['Shampoo &amp; conditioner', 'Body wash', 'Toothbrushes &amp; toothpaste', 'Deodorant', 'Menstrual products'] },
    { cat: 'Pantry',     things: ['Peanut butter', 'Canned pasta', 'Granola bars', 'Coffee', 'Frozen pizza'] },
    { cat: 'Gift cards', things: ['Walmart', 'Target', 'Kwik Trip (gas)', 'Festival Foods', 'Visa / Mastercard'] },
  ];
  return (
    <section className="d-wishlist" id="wishlist">
      <div className="container">
        <div className="d-section-head">
          <span className="eyebrow">Wish list</span>
          <h2>Can't give cash? Give the stuff we run out of every week.</h2>
          <p className="lead">Drop off at 1660 Christiana St., Mon–Fri 8am–6pm. Or ship from the online wish list.</p>
        </div>
        <div className="wl-grid">
          {items.map((c, i) => (
            <div key={i} className="wl-card card">
              <h4>{c.cat}</h4>
              <ul>{c.things.map((t, j) => <li key={j} dangerouslySetInnerHTML={{__html: t}}/>)}</ul>
            </div>
          ))}
        </div>
        <div className="wl-actions">
          <button className="btn btn-secondary"><Icon name="bag" size={16}/> Shop Amazon wish list</button>
          <button className="btn btn-ghost"><Icon name="pin" size={16}/> Get directions to drop-off</button>
        </div>
      </div>
    </section>
  );
}

function Events() {
  const events = [
    { date: { m: 'MAY', d: '18' }, title: 'Doors Open Gala', when: 'Saturday · 6:00pm', where: 'KI Convention Center', body: 'An evening of stories, live music, and direct giving. All proceeds fund emergency shelter.', cta: 'Reserve seats' },
    { date: { m: 'JUN', d: '22' }, title: 'Pancake Breakfast for Hope', when: 'Sunday · 8:00am', where: 'Titletown District', body: 'Family-friendly breakfast with the House of Hope team. $12 adults, kids free.', cta: 'Get tickets' },
    { date: { m: 'AUG', d: '09' }, title: 'Community 5K', when: 'Saturday · 8:00am', where: 'Bay Beach Wildlife', body: 'Walk or run with us. Every bib sponsors a week of shelter.', cta: 'Register' },
    { date: { m: 'NOV', d: '14' }, title: 'Giving Tuesday kickoff', when: 'Friday · 5:30pm', where: 'Online + Hope Center', body: 'Join us to launch our biggest campaign of the year.', cta: 'RSVP' },
  ];
  return (
    <section className="d-events" id="events">
      <div className="container">
        <div className="d-section-head">
          <span className="eyebrow">Fundraising events</span>
          <h2>Show up, eat, walk, listen — and fund the work.</h2>
        </div>
        <div className="ev-grid">
          {events.map((e, i) => (
            <article key={i} className="ev-card">
              <div className="ev-date"><span className="ev-m">{e.date.m}</span><span className="ev-d">{e.date.d}</span></div>
              <div className="ev-body">
                <h4>{e.title}</h4>
                <div className="ev-meta"><Icon name="clock" size={12}/> {e.when} &nbsp;·&nbsp; <Icon name="pin" size={12}/> {e.where}</div>
                <p>{e.body}</p>
                <a href="#" className="ev-cta" onClick={(ev)=>ev.preventDefault()}>{e.cta} <Icon name="arrow" size={14}/></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Corporate() {
  const tiers = [
    { name: 'Neighbor',   amt: '$1,000+',   perks: ['Logo on website', 'Social media thanks', 'Annual impact report'] },
    { name: 'Partner',    amt: '$5,000+',   perks: ['Everything in Neighbor', 'Named event sponsorship', 'Staff volunteer day'], feature: true },
    { name: 'Champion',   amt: '$25,000+',  perks: ['Everything in Partner', 'Private Hope Center tour', 'Named program room', 'Annual briefing with ED'] },
  ];
  return (
    <section className="d-corporate" id="corporate">
      <div className="container">
        <div className="d-section-head">
          <span className="eyebrow">For businesses</span>
          <h2>Corporate partners fund the long game.</h2>
          <p className="lead">From workplace giving to named sponsorships, we'll build a partnership that fits your mission and your team.</p>
        </div>
        <div className="corp-grid">
          {tiers.map((t, i) => (
            <div key={i} className={'corp-tier' + (t.feature?' is-feature':'')}>
              {t.feature && <div className="corp-flag">Most partners start here</div>}
              <div className="corp-name">{t.name}</div>
              <div className="corp-amt">{t.amt}</div>
              <ul>{t.perks.map((p, j) => <li key={j}><Icon name="check" size={14}/> {p}</li>)}</ul>
              <button className={'btn ' + (t.feature?'btn-primary':'btn-ghost')}>Start a conversation</button>
            </div>
          ))}
        </div>
        <div className="corp-logos">
          <span>Proud to partner with</span>
          <div className="cl-row">
            {['Schreiber', 'Associated Bank', 'Green Bay Packers', 'Nicolet', 'Bellin', 'Kwik Trip'].map(l => (
              <div key={l} className="cl-logo">{l}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Legacy() {
  return (
    <section className="d-legacy" id="legacy">
      <div className="container d-legacy-grid">
        <div className="d-legacy-copy">
          <span className="eyebrow">Legacy &amp; planned giving</span>
          <h2>A gift that outlives you.</h2>
          <p>Include House of Hope in your estate plan, donor-advised fund, or IRA distribution. Your legacy keeps the door open for generations of young people in Brown County.</p>
          <div className="lg-options">
            <div className="lg-opt"><Icon name="leaf" size={18}/><div><h4>Bequests</h4><p>Name us in your will or trust.</p></div></div>
            <div className="lg-opt"><Icon name="gift" size={18}/><div><h4>Donor-advised funds</h4><p>Recommend a grant through your DAF.</p></div></div>
            <div className="lg-opt"><Icon name="sparkle" size={18}/><div><h4>IRA distributions</h4><p>Qualified charitable distributions from your IRA.</p></div></div>
            <div className="lg-opt"><Icon name="heart" size={18}/><div><h4>Stock &amp; securities</h4><p>Donate appreciated stock, avoid capital gains.</p></div></div>
          </div>
          <button className="btn btn-secondary">Talk with our development team</button>
        </div>
        <aside className="d-legacy-aside card">
          <div className="lg-contact" style={{paddingTop:0, borderTop:'none', marginTop:0}}>
            <strong>Development office</strong>
            <p style={{color:'rgba(246,239,227,.75)',fontSize:'0.9rem',margin:'8px 0 12px'}}>Reach out to our development team to learn more about legacy giving options and how your gift will be put to work.</p>
            <a href="mailto:giving@houseofhopegb.org">giving@houseofhopegb.org</a>
            <a href="tel:9208846740">920-884-6740</a>
          </div>
        </aside>
      </div>
    </section>
  );
}

function GiveTimeCta({ onNav }) {
  return (
    <section className="d-gt">
      <div className="container d-gt-inner">
        <h2>Can't give money? Give time.</h2>
        <p>We're always looking for meal preppers, mentors, pantry stockers, and event volunteers.</p>
        <button className="btn btn-ghost btn-lg" onClick={()=>onNav('involved')}>See volunteer roles <Icon name="arrow" size={16}/></button>
      </div>
    </section>
  );
}

function DonatePage({ onNav }) {
  return (
    <>
      <DonateHero onNav={onNav}/>
      <GiveForm/>
      <WishList/>
      <Events/>
      <Corporate/>
      <Legacy/>
      <GiveTimeCta onNav={onNav}/>
    </>
  );
}

Object.assign(window, { DonatePage });

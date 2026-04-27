// Home page — with impact facts slider sourced from houseofhopegb.org/data-and-reports
const { useState: uS, useEffect: uE, useRef: uR } = React;

// ── Facts drawn from House of Hope's published data & reports ──────────────
const FACTS = [
  {
    number: '76%',
    headline: 'of clients left homelessness for safe, stable housing.',
    detail: 'Between 2024 and 2025, more than three out of four young people who came through our doors moved on to housing they can count on — a bed that belongs to them.',
    tag: 'Housing outcomes · 2024–25',
    tint: 'terra',
    source: 'House of Hope Annual Outcomes Report 2025',
  },
  {
    number: '1,279',
    headline: 'neighbors served in a single year.',
    detail: '754 of them were children ages 0–17. Every number is a name. Every name came to a door that was already open.',
    tag: 'July 2024 – June 2025',
    tint: 'pine',
    source: 'House of Hope Annual Outcomes Report 2025',
  },
  {
    number: '1 in 4',
    headline: 'people experiencing homelessness in Brown County is a child.',
    detail: 'The youngest members of our community are carrying a weight no child should carry. We answer that weight with warm beds, warm meals, and adults who stay.',
    tag: 'Brown County · 2024',
    tint: 'cream',
    source: 'Brown County HMIS Homeless Census 2024',
  },
  {
    number: '76%',
    headline: 'fewer ER visits after youth received housing support.',
    detail: '319 youth tracked across Brown County showed a dramatic drop in emergency hospital use once they had a stable place to sleep. Stable housing is healthcare.',
    tag: 'Impact study · 2025',
    tint: 'marigold',
    source: 'Housing is Healthcare — Brown County study 2025',
  },
  {
    number: '20,195',
    headline: 'Wisconsin students experienced homelessness in 2024.',
    detail: 'Youth homelessness reaches into classrooms across Wisconsin. House of Hope serves as a critical lifeline for Brown County young people caught in that number.',
    tag: 'Statewide · 2024',
    tint: 'pine',
    source: 'WI Dept. of Public Instruction — Student Homelessness Report 2024',
  },
  {
    number: '25+',
    headline: 'years of keeping the door open in Green Bay.',
    detail: 'For more than a quarter century, a coalition of donors, staff, and volunteers has answered the phone at 3am so that no young person in Brown County sleeps outside alone.',
    tag: 'Since 1999',
    tint: 'terra',
    source: 'House of Hope founding history',
  },
];

function FactsSlider() {
  const [idx, setIdx] = uS(0);
  const [paused, setPaused] = uS(false);

  uE(() => {
    if (paused) return;
    const t = setInterval(() => setIdx(i => (i + 1) % FACTS.length), 6500);
    return () => clearInterval(t);
  }, [paused]);

  const go = (n) => setIdx((n + FACTS.length) % FACTS.length);
  const f = FACTS[idx];

  return (
    <section
      className="facts-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="fs-header">
          <span className="eyebrow">By the numbers</span>
          <h2>Every number is a young person who came home.</h2>
        </div>

        {/* Main slide */}
        <div className={`fs-card fs-tint-${f.tint}`} key={idx}>
          <div className="fs-left">
            <div className="fs-tag">{f.tag}</div>
            <div className="fs-number">{f.number}</div>
          </div>
          <div className="fs-right">
            <h3 className="fs-headline">{f.headline}</h3>
            <p className="fs-detail">{f.detail}</p>
            <div className="fs-source">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
              {f.source}
            </div>
          </div>
        </div>

        {/* Controls row */}
        <div className="fs-controls">
          <button className="fs-arrow" onClick={() => go(idx - 1)} aria-label="Previous">
            <Icon name="arrow-l" size={18} />
          </button>

          <div className="fs-dots">
            {FACTS.map((_, i) => (
              <button
                key={i}
                className={'fs-dot' + (i === idx ? ' is-active' : '')}
                onClick={() => go(i)}
                aria-label={`Fact ${i + 1}`}
              >
                <span className="fs-dot-fill" style={{ animationPlayState: (i === idx && !paused) ? 'running' : 'paused' }} />
              </button>
            ))}
          </div>

          <button className="fs-arrow" onClick={() => go(idx + 1)} aria-label="Next">
            <Icon name="arrow" size={18} />
          </button>
        </div>

        {/* Thumbnail strip */}
        <div className="fs-strip">
          {FACTS.map((fact, i) => (
            <button
              key={i}
              className={'fs-thumb' + (i === idx ? ' is-active' : '')}
              onClick={() => go(i)}
            >
              <span className="fs-thumb-num">{fact.number}</span>
              <span className="fs-thumb-tag">{fact.tag}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hero({ onNav }) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">House of Hope · Green Bay, WI</span>
          <h1 className="hero-title">
            Homelessness ends with <em>an open door.</em>
          </h1>
          <p className="lead hero-lead">
            We walk alongside young people in Brown County — ages 17 to 24, and the children growing up with them — until every one of them has a place to call home.
          </p>
          <div className="hero-ctas">
            <button className="btn btn-primary btn-lg" onClick={() => onNav('donate')}>
              <Icon name="heart" size={18} /> Open a door today
            </button>
            <button className="btn btn-ghost btn-lg" onClick={() => onNav('impact')}>
              See our impact <Icon name="arrow" size={16} />
            </button>
          </div>
          <div className="hero-reassure">
            <span><Icon name="check" size={14} /> 100% of gifts stay in Brown County</span>
            <span><Icon name="check" size={14} /> Tax-deductible · 501(c)(3)</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="doorway hero-door">
            <div className="hero-door-inner">
              <div className="hero-door-scene">
                <div className="hero-door-sky" />
                <div className="hero-door-floor" />
                <div className="hero-door-frame" />
                <div className="hero-door-light" />
              </div>
              <span className="hero-door-label">Photography placeholder</span>
            </div>
          </div>
          <div className="hero-stat-card">
            <div className="hsc-num">1,279</div>
            <div className="hsc-label">young people &amp; children<br />served this year</div>
          </div>

        </div>
      </div>
    </section>
  );
}

function UrgentBar({ onNav }) {
  return (
    <div className="urgent-bar">
      <div className="container urgent-row">
        <div className="urgent-item">
          <div className="ub-icon"><Icon name="phone" size={18} /></div>
          <div className="ub-text">
            <div className="ub-eyebrow">In crisis right now?</div>
            <div className="ub-body">Call <a href="tel:9208846740">920-884-6740</a> — we answer 24/7</div>
          </div>
        </div>
        <div className="urgent-item">
          <div className="ub-icon"><Icon name="door" size={18} /></div>
          <div className="ub-text">
            <div className="ub-eyebrow">Need a warm place?</div>
            <div className="ub-body"><a href="#" onClick={(e) => { e.preventDefault(); onNav('help'); }}>Walk into the Drop-In</a> at 1660 Christiana St.</div>
          </div>
        </div>
        <div className="urgent-item">
          <div className="ub-icon"><Icon name="heart" size={18} /></div>
          <div className="ub-text">
            <div className="ub-eyebrow">Want to help a youth tonight?</div>
            <div className="ub-body"><a href="#" onClick={(e) => { e.preventDefault(); onNav('donate'); }}>$50 gives one young person a warm bed &amp; meal</a></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Pathways({ onNav }) {
  const paths = [
    { id: 'donate',   icon: 'heart', eyebrow: 'Donors',     title: 'Give',           body: 'One-time or monthly gifts, wish list items, planned giving, and corporate partnerships — all in one place.', cta: 'Ways to give' },
    { id: 'help',     icon: 'door',  eyebrow: 'Youth 17–24', title: 'Get help',      body: 'Emergency shelter, case management, housing, food, and trusted adults. No wrong door.',                         cta: 'Request services' },
    { id: 'involved', icon: 'hand',  eyebrow: 'Community',  title: 'Volunteer',      body: 'Prep meals, stock the pantry, mentor, or join our team. We have a role that fits your time.',                   cta: 'See openings' },
    { id: 'impact',   icon: 'chart', eyebrow: 'Data',       title: 'See the impact', body: 'Outcomes, research, and the county-wide coalition working to end youth homelessness in Brown County.',            cta: 'Read the reports' },
  ];
  return (
    <section className="pathways">
      <div className="container">
        <div className="pw-head">
          <span className="eyebrow">Find your way in</span>
          <h2>One organization. One door. Four ways to walk through it.</h2>
        </div>
        <div className="pw-grid">
          {paths.map(p => (
            <button key={p.id} className={'pw-card pw-' + p.id} onClick={() => onNav(p.id)}>
              <div className="pw-icon"><Icon name={p.icon} size={22} /></div>
              <div className="pw-eyebrow">{p.eyebrow}</div>
              <h3 className="pw-title">{p.title}</h3>
              <p className="pw-body">{p.body}</p>
              <span className="pw-cta">{p.cta} <Icon name="arrow" size={14} /></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function StoryBlock({ onNav }) {
  return (
    <section className="story">
      <div className="container story-grid">
        <div className="story-img doorway">
          <div className="story-img-inner">
            <div className="si-top" />
            <div className="si-mid" />
            <span className="si-label">Photography placeholder — staff with resident</span>
          </div>
        </div>
        <div className="story-copy">
          <span className="eyebrow">Our approach</span>
          <h2>A heavy story doesn't need heavy hands. It needs open ones.</h2>
          <p className="lead">
            Youth homelessness in Wisconsin is real — and it's changing. Because a whole community showed up.
          </p>
          <p>
            For 25 years, House of Hope has met young people exactly where they are: in the middle of the night, in the middle of a crisis, in the middle of a story that isn't over yet. We don't ask them to prove they deserve help. We open the door.
          </p>
          <div className="story-pills">
            <span className="chip">Emergency shelter</span>
            <span className="chip">Case management</span>
            <span className="chip">Supportive housing</span>
            <span className="chip">Young parent programs</span>
            <span className="chip">Drop-In center</span>
          </div>
          <button className="btn btn-secondary" onClick={() => onNav('about')}>
            Our full story <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

function CommunityBlock({ onNav }) {
  return (
    <section className="community">
      <div className="container community-inner">
        <span className="eyebrow eyebrow-light">Not on our own</span>
        <h2 className="community-title">
          No single person ends youth homelessness.<br />
          <em>We do it together, or not at all.</em>
        </h2>
        <p className="community-lead">
          Donors, volunteers, partner agencies, local businesses, and the youth themselves — every role matters, and no role is too small.
        </p>
        <div className="community-stats">
          <div className="cs-item"><div className="cs-n">2,400+</div><div className="cs-l">monthly donors keeping the lights on</div></div>
          <div className="cs-sep" />
          <div className="cs-item"><div className="cs-n">180+</div><div className="cs-l">volunteers who showed up this year</div></div>
          <div className="cs-sep" />
          <div className="cs-item"><div className="cs-n">32</div><div className="cs-l">local partner agencies &amp; coalitions</div></div>
        </div>
        <div className="community-ctas">
          <button className="btn btn-primary" onClick={() => onNav('donate')}>Join as a donor</button>
          <button className="btn btn-ghost btn-ghost-light" onClick={() => onNav('involved')}>Volunteer with us</button>
        </div>
      </div>
    </section>
  );
}

function NewsBlock({ onNav }) {
  const items = [
    { tag: 'Event',  date: 'May 18, 2026',  title: 'Doors Open — our annual spring gala',  body: 'An evening of stories, music, and direct giving. All proceeds fund the Drop-In.' },
    { tag: 'Report', date: 'Mar 4, 2026',   title: '2025 outcomes report is live',          body: 'Read how 1,279 young people and kids moved closer to stability this year.' },
    { tag: 'Policy', date: 'Feb 12, 2026',  title: 'A plan to end youth homelessness',      body: 'The Brown County Blueprint, and House of Hope\'s role in the coalition.' },
  ];
  return (
    <section className="news">
      <div className="container">
        <div className="news-head">
          <div>
            <span className="eyebrow">Latest</span>
            <h2>From the Hope Center</h2>
          </div>
          <button className="btn btn-quiet" onClick={() => onNav('impact')}>All updates <Icon name="arrow" size={14} /></button>
        </div>
        <div className="news-grid">
          {items.map((it, i) => (
            <article key={i} className="news-card">
              <div className="news-img-placeholder"><Icon name="sparkle" size={22} /></div>
              <div className="news-tag">{it.tag} · {it.date}</div>
              <h4 className="news-title">{it.title}</h4>
              <p className="news-body">{it.body}</p>
              <a className="news-link" href="#" onClick={(e) => e.preventDefault()}>Read more <Icon name="arrow" size={14} /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ onNav }) {
  return (
    <section className="final-cta">
      <div className="container final-cta-inner">
        <div className="fc-door" aria-hidden="true">
          <div className="fc-door-frame" />
          <div className="fc-door-light" />
        </div>
        <div className="fc-copy">
          <h2>Open a door tonight.</h2>
          <p className="lead">A young person in Brown County will need a warm place to sleep this evening. Your gift decides whether that door is open when they arrive.</p>
          <div className="fc-amounts">
            {[25, 50, 100, 250].map(a => (
              <button key={a} className="fc-amt" onClick={() => onNav('donate')}>${a}</button>
            ))}
            <button className="fc-amt fc-amt-other" onClick={() => onNav('donate')}>Other</button>
          </div>
          <button className="btn btn-primary btn-lg" onClick={() => onNav('donate')}>
            <Icon name="heart" size={18} /> Give now
          </button>
          <p className="fc-fine">Monthly giving makes the biggest difference — start at $10/mo.</p>
        </div>
      </div>
    </section>
  );
}

function HomePage({ onNav }) {
  return (
    <>
      <Hero onNav={onNav} />
      <UrgentBar onNav={onNav} />
      <FactsSlider />
      <Pathways onNav={onNav} />
      <StoryBlock onNav={onNav} />
      <CommunityBlock onNav={onNav} />
      <NewsBlock onNav={onNav} />
      <FinalCTA onNav={onNav} />
    </>
  );
}

Object.assign(window, { HomePage, FactsSlider, FinalCTA });

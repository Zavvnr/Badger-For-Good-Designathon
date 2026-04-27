// Additional pages — Services, About, Impact, Get Involved, Help
function ServicesPage({ onNav }) {
  const services = [
    { icon: 'door',  title: 'Emergency shelter',   body: 'A safe place to sleep tonight. Open 24/7, no wrong door, no judgment.' },
    { icon: 'users', title: 'The Drop-In',         body: 'Day shelter with showers, laundry, meals, computers, and a trusted adult.' },
    { icon: 'home',  title: 'Supportive housing',  body: 'Longer-term housing with case management to build stability.' },
    { icon: 'heart', title: 'Young parent program',body: 'Wrap-around support for young moms and dads and their kids.' },
    { icon: 'book',  title: 'Case management',     body: 'A trained advocate to help you navigate school, work, healthcare, ID documents, benefits.' },
    { icon: 'phone', title: 'Crisis line 24/7',    body: 'Call 920-884-6740 anytime. A real person will pick up.' },
  ];
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <span className="eyebrow">Services</span>
          <h1>No wrong door. No wrong time. No wrong question.</h1>
          <p className="lead">Every service at House of Hope is free, confidential, and open to youth ages 17–24 in Brown County.</p>
        </div>
      </section>
      <section className="svc-grid-section">
        <div className="container">
          <div className="svc-grid">
            {services.map((s, i) => (
              <div key={i} className="svc-card">
                <div className="svc-icon"><Icon name={s.icon} size={22}/></div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA onNav={onNav}/>
    </>
  );
}

function AboutPage({ onNav }) {
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <span className="eyebrow">About us</span>
          <h1>We answer the phone. We open the door. We stay.</h1>
          <p className="lead">Since 1999, House of Hope has been Brown County's trusted home for young people experiencing homelessness.</p>
        </div>
      </section>
      <section className="about-body">
        <div className="container about-grid">
          <div>
            <h2>Our mission</h2>
            <p className="lead">House of Hope empowers youth experiencing homelessness by providing a path to stability through emergency shelter and ongoing supportive services.</p>
            <h2 style={{marginTop: '2rem'}}>Our vision</h2>
            <p className="lead">A future where every youth has a home.</p>
          </div>
          <aside className="about-card card">
            <h4>By the numbers</h4>
            <div className="ab-line"><strong>Founded</strong><span>1999</span></div>
            <div className="ab-line"><strong>Served this year</strong><span>1,279 youth &amp; kids</span></div>
            <div className="ab-line"><strong>Staff</strong><span>42</span></div>
            <div className="ab-line"><strong>Volunteers</strong><span>180+</span></div>
            <div className="ab-line"><strong>Board</strong><span>15 community members</span></div>
          </aside>
        </div>
      </section>
      <FinalCTA onNav={onNav}/>
    </>
  );
}

function ImpactPage({ onNav }) {
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <span className="eyebrow">Data &amp; impact</span>
          <h1>The numbers are heavy. So is the work. So are the results.</h1>
          <p className="lead">Our outcomes, research we trust, and the county-wide coalition working alongside us.</p>
        </div>
      </section>
      <FactsSlider/>
      <section className="impact-reports">
        <div className="container">
          <h2>Reports &amp; research</h2>
          <div className="ir-grid">
            {[
              { title: 'House of Hope 2025 outcomes', body: 'Our annual snapshot of who we served and where they went.' },
              { title: 'Brown County Blueprint', body: 'The local plan to prevent and end homelessness.' },
              { title: 'WI Point in Time Count', body: 'Statewide count of people experiencing homelessness.' },
              { title: 'Housing is healthcare', body: 'Stable housing reduced ER visits by 76% for youth we tracked.' },
              { title: 'Student homelessness in WI', body: '20,195 WI public school students experienced homelessness in 2024.' },
              { title: 'Shared Hope state report card', body: 'Wisconsin earned an F. Here\'s what we\'re doing about it.' },
            ].map((r, i) => (
              <a key={i} className="ir-card" href="#" onClick={(e)=>e.preventDefault()}>
                <div className="ir-tag">REPORT</div>
                <h4>{r.title}</h4>
                <p>{r.body}</p>
                <span className="ir-link">Read <Icon name="arrow" size={14}/></span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA onNav={onNav}/>
    </>
  );
}

function InvolvedPage({ onNav }) {
  const roles = [
    { type: 'Volunteer', title: 'Meal prep lead', time: '3 hrs/week' },
    { type: 'Volunteer', title: 'Pantry stocker', time: '2 hrs/week' },
    { type: 'Volunteer', title: 'Youth mentor',   time: '4 hrs/month · 6 mo commit' },
    { type: 'Career',    title: 'Case manager',   time: 'Full-time · benefits' },
    { type: 'Career',    title: 'Night advocate', time: 'Part-time overnight' },
    { type: 'Intern',    title: 'Social work intern', time: 'Academic credit' },
  ];
  return (
    <>
      <section className="sub-hero">
        <div className="container">
          <span className="eyebrow">Careers &amp; volunteer</span>
          <h1>Show up. Stay awhile.</h1>
          <p className="lead">Paid roles, volunteer shifts, and internships — all in one place.</p>
        </div>
      </section>
      <section className="roles">
        <div className="container">
          <div className="roles-list">
            {roles.map((r, i) => (
              <div key={i} className="role-row">
                <div className="role-type">{r.type}</div>
                <div className="role-title">{r.title}</div>
                <div className="role-time">{r.time}</div>
                <a href="#" className="role-cta" onClick={(e)=>e.preventDefault()}>Apply <Icon name="arrow" size={14}/></a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA onNav={onNav}/>
    </>
  );
}

function HelpPage({ onNav }) {
  return (
    <>
      <section className="help-hero">
        <div className="container help-hero-grid">
          <div>
            <span className="eyebrow">You're welcome here</span>
            <h1>If you need a place tonight, we have a door open.</h1>
            <p className="lead">Call us. Walk in. Text a friend. However you get here, you get here.</p>
            <div className="help-ctas">
              <a href="tel:9208846740" className="btn btn-primary btn-lg"><Icon name="phone" size={18}/> Call 920-884-6740</a>
              <button className="btn btn-ghost btn-lg"><Icon name="pin" size={16}/> Get directions</button>
            </div>
            <p className="help-fine">Services are free and confidential for youth ages 17–24 in Brown County, WI. If you're under 17, we'll still help you find the right door.</p>
          </div>
          <div className="help-card card">
            <h4>What to expect when you call</h4>
            <ol>
              <li>A real person picks up — any hour, any day.</li>
              <li>They'll ask how they can help, not who you are.</li>
              <li>Together you'll decide what comes next: shelter, drop-in, referral.</li>
              <li>You stay in the driver's seat. Always.</li>
            </ol>
          </div>
        </div>
      </section>
      <FinalCTA onNav={onNav}/>
    </>
  );
}

Object.assign(window, { ServicesPage, AboutPage, ImpactPage, InvolvedPage, HelpPage });

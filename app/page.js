import { FullPage } from "@/components/FullPage";
import { JsonLd } from "@/components/JsonLd";
import { PreventDefaultForm } from "@/components/PreventDefaultForm";

export const metadata = {
  "title": "ACCESS ENERGY — Solar, done properly. | Nigeria's trusted exterior power experts",
  "description": "Access Energy designs, installs and monitors premium solar + storage for homes and businesses across Nigeria. 4,800 systems since 2014."
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How does a solar energy system actually work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It's simpler than it sounds! Solar panels installed on your roof absorb sunlight and convert it into clean electricity. Your inverter then changes that electricity into the standard power your home or business uses for appliances. Any extra power produced during the day is stored safely in high-capacity lithium batteries so you have seamless, uninterrupted power through the night or during grid outages."
        }
      },
      {
        "@type": "Question",
        "name": "Can solar power my entire home or business?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, absolutely! Solar can easily run high-energy appliances like air conditioners, refrigerators, water pumps, televisions, and lighting. Because we design before we install, we carefully assess your property's specific load requirements first. This ensures your system is sized correctly to run everything you need reliably and safely."
        }
      },
      {
        "@type": "Question",
        "name": "Do solar panels still work on rainy or cloudy days in Lagos?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, they do! Solar panels generate power from ambient daylight, not heat. While power generation may be slightly lower on heavy rainy days, your system will still absorb sunlight. Plus, our reliable lithium battery storage stores energy during sunny periods so your lights, fans, and essentials stay powered no matter the weather."
        }
      },
      {
        "@type": "Question",
        "name": "How long will my battery backup last at night or during an outage?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Your backup time depends entirely on your system size, battery capacity, and the appliances you run. During our free consultation, we ask about your desired backup hours and custom-size a lithium battery storage system that comfortably covers your night-time or power-outage needs."
        }
      },
      {
        "@type": "Question",
        "name": "How long does the installation process take?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Once we've completed your custom energy assessment and finalized your design, the physical installation typically takes 1 to 2 days. Our team works neatly and efficiently to ensure zero disruption to your home or business routine."
        }
      },
      {
        "@type": "Question",
        "name": "Can I start with a smaller backup system and upgrade later?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, definitely! We build modular, future-proof systems. If you're working with a specific budget, you can start with a basic Inverter & Lithium Battery setup to replace your generator during grid outages, and we can seamlessly add solar panels or additional batteries as your energy needs expand."
        }
      },
      {
        "@type": "Question",
        "name": "How much money can I really save on generator fuel?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most of our residential and business clients see a 70% to 90% drop in fuel and generator maintenance costs within the first month. Instead of spending money every day on fuel that disappears, your investment goes into a long-lasting asset that pays for itself over time."
        }
      },
      {
        "@type": "Question",
        "name": "What kind of warranty and after-sales support do you offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We believe in building long-term relationships, not just one-time sales. All our solar panels, smart inverters, and lithium batteries come with valid manufacturer warranties. More importantly, we provide 100% professional installation and dedicated after-sales support whenever you need help, maintenance, or advice."
        }
      }
    ]
  }
];

export default function IndexPage() {
  return (
    <FullPage>
      {jsonLd.map((data, i) => <JsonLd key={i} data={data} />)}
      <main>

  
  <section className="hero hero--dark">
    <div className="hero-bg" aria-hidden="true"><img src="/img/hero-house.jpg" alt="" /></div>
    <div className="hero-inner">
      <div className="hero-copy">
        <span className="eyebrow">⚡ BEST SOLAR &amp; INVERTER INSTALLATION IN LAGOS, NIGERIA</span>
        <h1 className="display">
          <span className="line"><span>Custom Solar</span></span>
          <span className="line"><span>&amp; Inverter Systems</span></span>
          <span className="line"><span>for Homes</span></span>
          <span className="line"><span>&amp; Businesses<span className="dot">.</span></span></span>
        </h1>
        <p className="hero-lead">Tired of high fuel costs and unreliable NEPA power?</p>
        <p className="hero-body">We <strong>design and install</strong> solar panels, inverters, and lithium batteries <strong>tailored to your exact energy needs</strong>—so you can <strong>stop wasting money on generators</strong> and enjoy <strong>24/7 reliable electricity</strong>.</p>
        <div className="hero-badges-dark" data-reveal="">
          <div className="badge-dark">
            <span className="ico"><svg className="gmark" aria-hidden="true" focusable="false"><use href="#ico-google" /></svg></span>
            <span><b>4.9 <span className="stars">★★★★★</span></b><br />Based on 118 Reviews</span>
          </div>
          <div className="badge-dark">
            <span className="ico fb">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <circle cx="12" cy="12" r="12" fill="#1877F2" />
                <path fill="#fff" d="M16.671 15.469 17.203 12h-3.328V9.75c0-.949.465-1.874 1.956-1.874h1.513V4.922s-1.374-.235-2.686-.235c-2.741 0-4.533 1.662-4.533 4.669V12H7.078v3.469h3.047V24a12.1 12.1 0 0 0 3.75 0v-8.531h2.796z" />
              </svg>
            </span>
            <span><b>5.0 <span className="stars">★★★★★</span></b><br />Facebook Reviews</span>
          </div>
        </div>
        <div className="meet-card" data-reveal="">
          <strong>Meet Alita Chinedu — Founder, Access Solar Energy</strong>
          <p>Driven by a passion to solve Nigeria's power challenges, Alita leads every installation with precision and customer care. Every system is carefully sized, installed, and tested — ensuring quality power from the first rail to the final switch-on.</p>
        </div>
      </div>
      <div className="hero-person-wrap" data-reveal="">
        <div className="hero-slash" aria-hidden="true" />
        <img className="hero-person" src="/img/tech-cutout.png" alt="Smiling solar engineer with arms crossed" />
      </div>
    </div>
  </section>

  
  <div className="quick-quote" data-reveal="">
    <h3>Request a <em>custom</em> quote</h3>
    <PreventDefaultForm id="quickQuote" redirectTo="/contact#quote">
      <div className="qq-field"><label htmlFor="qqName">NAME</label><input id="qqName" type="text" placeholder="Name" required /></div>
      <div className="qq-field"><label htmlFor="qqPhone">PHONE</label><input id="qqPhone" type="tel" placeholder="Phone" required /></div>
      <div className="qq-field"><label htmlFor="qqEmail">EMAIL</label><input id="qqEmail" type="email" placeholder="Email" required /></div>
      <div className="qq-field"><label htmlFor="qqHelp">HOW CAN WE HELP?</label><select id="qqHelp"><option>Hybrid Solar + Storage</option><option>Roof-Integrated</option><option>Ground-Mount</option><option>C&amp;I Array</option></select></div>
      <button className="pill qq-go" type="submit">Lets Talk Solution</button>
    </PreventDefaultForm>
  </div>

  
  <section className="trust-bar" aria-label="Trusted certifications & partners">
    <div className="trust-head">
      <span className="eyebrow" style={{margin: "0"}}>CERTIFIED &amp; ACCREDITED</span>
      <span className="trust-line" aria-hidden="true" />
      <span className="trust-note">BUILT TO SPEC · BACKED BY THE BEST</span>
    </div>
        <div className="trust-grid">
      
      <div className="t-logo">
        <div className="t-jinko">
          <span className="t-shield" aria-hidden="true">
            <svg width="28" height="34" viewBox="0 0 28 34" fill="none"><path d="M14 0L2 8v10c0 7 5 12 12 16C21 30 26 25 26 18V8L14 0Z" fill="#E31E24" /><path d="M14 3L5 10v8c0 5 3.5 9 9 12 5.5-3 9-7 9-12v-8L14 3Z" fill="white" opacity=".92" /><path d="M14 7L8 11v5c0 3 2 6 6 8 4-2 6-5 6-8v-5L14 7Z" fill="#E31E24" /></svg>
          </span>
          <span className="t-wordmark"><b>JINKO</b><i>SOLAR</i></span>
        </div>
      </div>
      
      <div className="t-logo">
        <div className="t-longi">
          <b>LONGi</b>
          <span>Solar Technology</span>
          <i aria-hidden="true">✦</i>
        </div>
      </div>
      
      <div className="t-logo">
        <div className="t-mcs">
          <span className="t-oval"><b>MCS</b><i>★★★</i></span>
          <span className="t-mcs-text"><b>CERTIFIED</b><br />INSTALLER</span>
        </div>
      </div>
      
      <div className="t-logo">
        <div className="t-victron">
          <span className="t-leaf" aria-hidden="true">
            <svg width="34" height="22" viewBox="0 0 34 22" fill="none"><path d="M2 18C6 8 14 2 26 2c-4 3-7 7-8 12-1 4 1 7 4 8-6 0-12-2-14-4 -3-2-5-6-6-8Z" fill="#2E7D32" /><path d="M22 6c2 1 4 3 5 6" stroke="#81C784" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </span>
          <span className="t-victron-wordmark"><b>Victron</b><em>energy</em><small>THE PROFESSIONAL CHOICE</small></span>
        </div>
      </div>
      
      <div className="t-logo">
        <div className="t-tesla">
          <b>TESLA</b>
          <span>POWERWALL</span>
          <small>CERTIFIED INSTALLER</small>
        </div>
      </div>
      
      <div className="t-logo t-logo--accent">
        <div className="t-niceic">
          <b>NICEIC</b>
          <span>APPROVED CONTRACTOR</span>
        </div>
      </div>
      
      <div className="t-logo" aria-hidden="true">
        <div className="t-jinko">
          <span className="t-shield" aria-hidden="true">
            <svg width="28" height="34" viewBox="0 0 28 34" fill="none"><path d="M14 0L2 8v10c0 7 5 12 12 16C21 30 26 25 26 18V8L14 0Z" fill="#E31E24" /><path d="M14 3L5 10v8c0 5 3.5 9 9 12 5.5-3 9-7 9-12v-8L14 3Z" fill="white" opacity=".92" /><path d="M14 7L8 11v5c0 3 2 6 6 8 4-2 6-5 6-8v-5L14 7Z" fill="#E31E24" /></svg>
          </span>
          <span className="t-wordmark"><b>JINKO</b><i>SOLAR</i></span>
        </div>
      </div>
      <div className="t-logo" aria-hidden="true">
        <div className="t-longi">
          <b>LONGi</b>
          <span>Solar Technology</span>
          <i aria-hidden="true">✦</i>
        </div>
      </div>
      <div className="t-logo" aria-hidden="true">
        <div className="t-mcs">
          <span className="t-oval"><b>MCS</b><i>★★★</i></span>
          <span className="t-mcs-text"><b>CERTIFIED</b><br />INSTALLER</span>
        </div>
      </div>
      <div className="t-logo" aria-hidden="true">
        <div className="t-victron">
          <span className="t-leaf" aria-hidden="true">
            <svg width="34" height="22" viewBox="0 0 34 22" fill="none"><path d="M2 18C6 8 14 2 26 2c-4 3-7 7-8 12-1 4 1 7 4 8-6 0-12-2-14-4 -3-2-5-6-6-8Z" fill="#2E7D32" /><path d="M22 6c2 1 4 3 5 6" stroke="#81C784" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </span>
          <span className="t-victron-wordmark"><b>Victron</b><em>energy</em><small>THE PROFESSIONAL CHOICE</small></span>
        </div>
      </div>
      <div className="t-logo" aria-hidden="true">
        <div className="t-tesla">
          <b>TESLA</b>
          <span>POWERWALL</span>
          <small>CERTIFIED INSTALLER</small>
        </div>
      </div>
      <div className="t-logo t-logo--accent" aria-hidden="true">
        <div className="t-niceic">
          <b>NICEIC</b>
          <span>APPROVED CONTRACTOR</span>
        </div>
      </div>
    </div>
  </section>

  
  <section className="reviews on-dark">
    <div className="sec-head">
      <h2 data-reveal="">Real reviews from<br /><em>real customers</em></h2>
      <p className="note" data-reveal="">AVERAGE 4.9 / 5<br />ACROSS 1,120 VERIFIED REVIEWS</p>
    </div>
    <div className="rev-viewport">
      <div className="rev-track" id="revTrack">
        <article className="rev-card">
          <div className="rev-top">
            <svg className="gmark" aria-hidden="true" focusable="false"><use href="#ico-google" /></svg>
            <span className="stars" aria-hidden="true">★★★★★</span>
            <span className="sr-only">Rated 5 out of 5 on Google</span>
          </div>
          <div className="rev-scroll">
            <div className="rev-body" tabIndex="0" role="group" aria-label="Review by Mrs. A. Bakare — scrollable">
              <p>"We had been running two generators for years and the noise and the diesel bills were wearing us down. The survey was thorough — they spent a full afternoon measuring what we actually consume instead of guessing from the size of the roof. Installation took three days and the team cleaned up completely every evening before they left. Eleven months on, the generator has not come on once. The app shows exactly what we are producing and storing, and we have honestly forgotten what a bill looks like. My husband now checks the dashboard more often than the football scores."</p>
            </div>
          </div>
          <div className="who">
            <img className="rev-face" src="/img/rev-1.jpg" alt="" width="44" height="44" loading="lazy" decoding="async" />
            <span className="who-txt"><b>MRS. A. BAKARE</b><span>IKOYI — 8.4 kW HYBRID</span></span>
          </div>
        </article>
        <article className="rev-card">
          <div className="rev-top">
            <svg className="gmark" aria-hidden="true" focusable="false"><use href="#ico-google" /></svg>
            <span className="stars" aria-hidden="true">★★★★★</span>
            <span className="sr-only">Rated 5 out of 5 on Google</span>
          </div>
          <div className="rev-scroll">
            <div className="rev-body" tabIndex="0" role="group" aria-label="Review by T. Adeyemi — scrollable">
              <p>"From first survey to switch-on was nineteen days, which I did not think was possible in Lagos. They gave me a written schedule at the start and hit every single date on it. The crew arrived at seven each morning, worked two full days on the roof, and the scaffolding was gone by Friday afternoon. What impressed me most was the handover. They sat with me for an hour explaining the inverter settings, the battery reserve level, and exactly what happens if the grid drops while the system is mid-charge. No jargon and no rushing."</p>
            </div>
          </div>
          <div className="who">
            <img className="rev-face" src="/img/rev-2.jpg" alt="" width="44" height="44" loading="lazy" decoding="async" />
            <span className="who-txt"><b>T. ADEYEMI</b><span>LEKKI — 6.1 kW</span></span>
          </div>
        </article>
        <article className="rev-card">
          <div className="rev-top">
            <svg className="gmark" aria-hidden="true" focusable="false"><use href="#ico-google" /></svg>
            <span className="stars" aria-hidden="true">★★★★★</span>
            <span className="sr-only">Rated 5 out of 5 on Google</span>
          </div>
          <div className="rev-scroll">
            <div className="rev-body" tabIndex="0" role="group" aria-label="Review by Ops Director — scrollable">
              <p>"We approached three companies and this was the only one that asked to see twelve months of diesel invoices before putting a number on paper. They built a consumption model, walked us through every assumption in it, and projected an 87% reduction. Nine months into operation we are tracking at 86.4%, close enough that I have stopped checking weekly. The system has ridden out two grid failures during peak warehouse hours without a flicker. For a commercial operation the reporting alone justified the spend — I pull runtime and yield per month straight into the board pack."</p>
            </div>
          </div>
          <div className="who">
            <img className="rev-face" src="/img/rev-3.jpg" alt="" width="44" height="44" loading="lazy" decoding="async" />
            <span className="who-txt"><b>OPS DIRECTOR</b><span>V.I. LOGISTICS — 84 kW C&amp;I</span></span>
          </div>
        </article>
        <article className="rev-card">
          <div className="rev-top">
            <svg className="gmark" aria-hidden="true" focusable="false"><use href="#ico-google" /></svg>
            <span className="stars" aria-hidden="true">★★★★★</span>
            <span className="sr-only">Rated 5 out of 5 on Google</span>
          </div>
          <div className="rev-scroll">
            <div className="rev-body" tabIndex="0" role="group" aria-label="Review by C. Okonkwo — scrollable">
              <p>"This is the third system they have installed across our extended family, which should tell you most of what you need to know. The ground-mount at Epe was not straightforward. The soil needed different anchoring from what was originally specified, and rather than cut a corner and hope, they came back with a revised foundation design and absorbed the cost themselves. That is rare here, and it is the reason I keep recommending them. They treat every roof and every plot as if it were their own. My brother in Ibadan is next on the list."</p>
            </div>
          </div>
          <div className="who">
            <img className="rev-face" src="/img/rev-4.jpg" alt="" width="44" height="44" loading="lazy" decoding="async" />
            <span className="who-txt"><b>C. OKONKWO</b><span>EPE — 12 kW GROUND-MOUNT</span></span>
          </div>
        </article>
        <article className="rev-card">
          <div className="rev-top">
            <svg className="gmark" aria-hidden="true" focusable="false"><use href="#ico-google" /></svg>
            <span className="stars" aria-hidden="true">★★★★★</span>
            <span className="sr-only">Rated 5 out of 5 on Google</span>
          </div>
          <div className="rev-scroll">
            <div className="rev-body" tabIndex="0" role="group" aria-label="Review by Dr. F. Balogun — scrollable">
              <p>"The interest-free finance is what made this possible for us. Paying monthly rather than in one large outlay meant we could go ahead nearly two years earlier than we had planned. Their payback model said forty-one months and we are currently running a little ahead of that. The clinic runs on it through the day and the house takes over at night. In three years we have had exactly one panel fault — reported on a Tuesday, replaced under warranty by Thursday, with no argument and no invoice at the end of it."</p>
            </div>
          </div>
          <div className="who">
            <img className="rev-face" src="/img/rev-5.jpg" alt="" width="44" height="44" loading="lazy" decoding="async" />
            <span className="who-txt"><b>DR. F. BALOGUN</b><span>IKEJA — 5.2 kW</span></span>
          </div>
        </article>
        <article className="rev-card">
          <div className="rev-top">
            <svg className="gmark" aria-hidden="true" focusable="false"><use href="#ico-google" /></svg>
            <span className="stars" aria-hidden="true">★★★★★</span>
            <span className="sr-only">Rated 5 out of 5 on Google</span>
          </div>
          <div className="rev-scroll">
            <div className="rev-body" tabIndex="0" role="group" aria-label="Review by S. Mohammed — scrollable">
              <p>"I was sceptical going in, because I had been burned by an installer in Abuja who effectively disappeared the week after commissioning. This team were different from the very first call. Everything was documented — the load assessment, the cable runs, the commissioning certificate, all of it handed over in a folder. They registered the warranty on my behalf rather than leaving it as my problem to chase. When I rang eight months later about an app login issue, a person picked up and talked me through it in four minutes."</p>
            </div>
          </div>
          <div className="who">
            <img className="rev-face" src="/img/rev-6.jpg" alt="" width="44" height="44" loading="lazy" decoding="async" />
            <span className="who-txt"><b>S. MOHAMMED</b><span>ABUJA — 7.7 kW</span></span>
          </div>
        </article>
      </div>
    </div>
    <div className="rev-nav">
      <div className="rev-dots" id="revDots" />
      <div className="rev-arrows">
        <button id="revPrev" aria-label="Previous reviews"><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 1L1 6l5 5M1 6h15" /></svg></button>
        <button id="revNext" aria-label="Next reviews"><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10 1l5 5-5 5M15 6H0" /></svg></button>
      </div>
    </div>
  </section>

  
  <section className="about-teaser">
    <figure className="left" data-reveal="">
      <div className="house-clip"><img src="/img/team.jpg" alt="The Access Solar Energy installation team" /></div>
      <figcaption>THE CREW — AMUWO, LAGOS. PASSIONATE SOLAR SPECIALISTS</figcaption>
    </figure>
    <div className="right">
      <span className="eyebrow" data-reveal="">MEET ACCESS SOLAR ENERGY</span>
      <h2 data-reveal="">Your local solar partners, bringing <em>comfort</em> home.</h2>
      <p data-reveal="">Grown from a genuine desire to make everyday life easier for Nigerians, Access Solar Energy started with one goal: to replace generator worries with clean, quiet, and dependable power. Today, we help homeowners and businesses enjoy smooth, 24/7 electricity — guided by technical expertise, honesty, and heart.</p>
      <p data-reveal="">Every project gets a tailored appliance assessment, a custom design that respects your budget, and a promise of support long after the lights come on.</p>
      <ul className="checks" data-reveal="">
        <li>WE DESIGN BEFORE WE INSTALL</li>
        <li>100% PROFESSIONAL INSTALLATION</li>
        <li>QUALITY PANELS &amp; LITHIUM BATTERIES</li>
        <li>LIFELONG CUSTOMER SUPPORT</li>
      </ul>
      <a className="ghost magnet" href="/about" data-reveal="">More About Us →</a>
    </div>
  </section>

  
  <div className="marquee dark" aria-hidden="true">
    <div className="marquee-track">
      <span>ROOF-INTEGRATED SOLAR</span><span>HYBRID STORAGE</span><span>GROUND-MOUNT</span><span>C&amp;I ARRAYS</span><span>MAINTENANCE</span><span>MONITORING</span>
      <span>ROOF-INTEGRATED SOLAR</span><span>HYBRID STORAGE</span><span>GROUND-MOUNT</span><span>C&amp;I ARRAYS</span><span>MAINTENANCE</span><span>MONITORING</span>
    </div>
  </div>

  
  <div className="sec-head">
    <h2 data-reveal="">Types of solar panels <em>we install</em></h2>
    <p className="note" data-reveal="">THE FOUR MOST DEMANDED BY<br />NIGERIAN HOMES &amp; BUSINESSES</p>
  </div>
  <section className="values values--panels">
    <div className="value" data-reveal="">
      <img className="card-img" src="/img/panel-mono.jpg" alt="Black monocrystalline solar panel with octagonal cells" loading="lazy" width="1000" height="558" />
      <div className="v-body"><h3>Monocrystalline</h3><p>Up to 22% efficient — the premium pick when roof space is tight.</p></div>
    </div>
    <div className="value" data-reveal="">
      <img className="card-img" src="/img/panel-poly.jpg" alt="Speckled blue polycrystalline solar panel cells" loading="lazy" width="1000" height="558" />
      <div className="v-body"><h3>Polycrystalline</h3><p>Solid, dependable output at the lowest cost per watt.</p></div>
    </div>
    <div className="value" data-reveal="">
      <img className="card-img" src="/img/panel-halfcut.jpg" alt="Half-cut cell solar panel with split rectangular cells" loading="lazy" width="1000" height="558" />
      <div className="v-body"><h3>Half-Cut Cell</h3><p>Split cells that shrug off shade and run cooler in the heat.</p></div>
    </div>
    <div className="value" data-reveal="">
      <img className="card-img" src="/img/panel-bifacial.jpg" alt="Bifacial glass solar panel on a ground mount rack" loading="lazy" width="1000" height="558" />
      <div className="v-body"><h3>Bifacial</h3><p>Harvests light on both faces — ideal for ground mounts and carports.</p></div>
    </div>
  </section>

  
  <section className="svc-acc on-dark" data-acc="" data-stage="#accStage">
    <div className="head">
      <h2 data-reveal="">Complete power services, down to every detail.</h2>
      <p className="note" style={{color: "var(--paper-mute)"}} data-reveal="">(01–05) SELECT A SERVICE</p>
    </div>
    <div className="grid">
      <div>
        <div className="acc-item">
          <button className="acc-head"><span className="idx">(01)</span><span className="name">Residential Solar Installation</span><span className="plus">+</span></button>
          <div className="acc-body"><div className="acc-body-in">Solar built around how your home actually uses power — not a package guessed from your roof size. We measure your appliances, model your daily load, and design a system that carries you through the night without a generator.<a href="/residential-solar-installation">EXPLORE →</a></div></div>
        </div>
        <div className="acc-item">
          <button className="acc-head"><span className="idx">(02)</span><span className="name">Commercial Solar Installation</span><span className="plus">+</span></button>
          <div className="acc-body"><div className="acc-body-in">Solar that is justified on your diesel invoices, not on optimism. We model twelve months of actual fuel and grid spend, then engineer an array and storage strategy against it — and show you every assumption we used.<a href="/commercial-solar-installation">EXPLORE →</a></div></div>
        </div>
        <div className="acc-item">
          <button className="acc-head"><span className="idx">(03)</span><span className="name">Inverter Systems</span><span className="plus">+</span></button>
          <div className="acc-body"><div className="acc-body-in">The inverter is the part of your system that decides whether the lights flicker. We specify it against surge behaviour and real load, install it with proper protection, and configure it so changeover is something you never notice.<a href="/inverter-systems">EXPLORE →</a></div></div>
        </div>
        <div className="acc-item">
          <button className="acc-head"><span className="idx">(04)</span><span className="name">Lithium Battery Storage</span><span className="plus">+</span></button>
          <div className="acc-body"><div className="acc-body-in">Storage is what turns daytime sunshine into a quiet night. We size lithium banks on the load you need to carry after dark, and use LFP chemistry because it tolerates Nigerian heat and daily deep cycling far better than the alternatives.<a href="/lithium-battery-storage">EXPLORE →</a></div></div>
        </div>
        <div className="acc-item">
          <button className="acc-head"><span className="idx">(05)</span><span className="name">Energy Consultations</span><span className="plus">+</span></button>
          <div className="acc-body"><div className="acc-body-in">Before anyone sells you equipment, someone should measure what you need. A consultation gives you an appliance-level load profile, an honest system size, and a costed recommendation — written so you could hand it to any installer.<a href="/energy-consultation">EXPLORE →</a></div></div>
        </div>
        <div className="cta-row">
          <a className="ghost magnet" href="/systems">View All Systems</a>
          <a className="pill orange magnet" href="/contact#quote">Get A Quote</a>
        </div>
      </div>
      <div className="acc-stage" id="accStage">
        <img src="/img/roof-aerial.jpg" alt="All-black residential solar array installed on a Lagos rooftop" className="on" data-cap="3 – 20 kW · TIER-1 MONOCRYSTALLINE · HYBRID, DUAL MPPT" />
        <img src="/img/commercial.jpg" alt="Commercial rooftop solar array on a Nigerian warehouse" data-cap="30 – 500 kW · STRING + OPTIMISERS · ROOF, CARPORT OR GROUND" />
        <img src="/img/tech.jpg" alt="Engineer commissioning a hybrid solar inverter installation" data-cap="1.5 – 30 kVA · HYBRID OR OFF-GRID · PURE SINE WAVE" />
        <img src="/img/battery.jpg" alt="Wall-mounted LFP lithium battery bank installed beside a hybrid inverter" data-cap="LFP (LiFePO4) · 5 – 100 kWh · UP TO 90%" />
        <img src="/img/team.jpg" alt="Energy consultant carrying out a load assessment with a client" data-cap="HOME OR BUSINESS · APPLIANCE-LEVEL AUDIT · WRITTEN REPORT" />
        <span className="cap">3 – 20 kW · TIER-1 MONOCRYSTALLINE · HYBRID, DUAL MPPT</span>
      </div>
    </div>
  </section>

  
  <div className="sec-head">
    <h2 data-reveal="">The Access <em>difference</em></h2>
    <p className="note" data-reveal="">WHY HOMES &amp; BUSINESSES<br />CHOOSE US</p>
  </div>
  <section className="diff">
    <div className="diff-card" data-reveal="">
      <div className="ic"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" strokeWidth="1.5" aria-hidden="true"><rect x="2" y="2" width="16" height="16" /><path d="M2 8h16M8 2v16" /></svg></div>
      <h3>Quality components</h3><p>Reliable solar panels, smart hybrid inverters, and long-lasting lithium battery storage — carefully chosen for durability, safety, and peak performance.</p>
    </div>
    <div className="diff-card" data-reveal="">
      <div className="ic"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" strokeWidth="1.5" aria-hidden="true"><path d="M3 6.5h14M3 13.5h14" /><circle cx="7.5" cy="6.5" r="2.3" /><circle cx="13" cy="13.5" r="2.3" /></svg></div>
      <h3>Engineered for your needs</h3><p>We assess your appliances, calculate your exact power needs, and design every system before we install. No generic kits, no guesswork.</p>
    </div>
    <div className="diff-card" data-reveal="">
      <div className="ic"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" strokeWidth="1.5" aria-hidden="true"><path d="M10 1l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V4l8-3z" /><path d="M6.5 10l2.5 2.5L14 7" /></svg></div>
      <h3>Peace of mind guaranteed</h3><p>Enjoy valid equipment warranties, 100% professional installation, and caring after-sales support that stays with you long after the setup is complete.</p>
    </div>
  </section>

  
  <div className="sec-head">
    <h2 data-reveal="">Recent projects,<br />built to <em>last</em></h2>
    <p className="note" data-reveal="">A SLICE OF THE<br />PORTFOLIO — 2019–2026</p>
  </div>
  <section className="folio">
    <div className="folio-grid">
      <a className="f1" href="/projects" data-reveal=""><img src="/img/roof-aerial.jpg" alt="Ikoyi residence solar" /><span className="tag">IKOYI — 8.4 kW</span></a>
      <a className="f2" href="/projects" data-reveal=""><img src="/img/battery.jpg" alt="Home battery storage" /><span className="tag">STORAGE — 15 kWh</span></a>
      <a className="f3" href="/projects" data-reveal=""><img src="/img/ground.jpg" alt="Epe ground mount" /><span className="tag">EPE — 12 kW</span></a>
      <a className="f4" href="/projects" data-reveal=""><img src="/img/commercial.jpg" alt="Victoria Island commercial solar" /><span className="tag">V.I. — 84 kW C&amp;I</span></a>
      <a className="f5" href="/projects" data-reveal=""><img src="/img/panel-studio.png" alt="Lekki all-black roof" /><span className="tag">LEKKI — 5.2 kW</span></a>
      <a className="f6" href="/projects" data-reveal=""><img src="/img/team.jpg" alt="Abuja residence" /><span className="tag">ABUJA — 7.7 kW</span></a>
    </div>
    <div className="folio-cta"><a className="ghost magnet" href="/projects" data-reveal="">View All Projects →</a></div>
  </section>

  
  <div className="sec-head">
    <h2 data-reveal="">Our proven <em>process</em></h2>
    <p className="note" data-reveal="">FROM FIRST CONTACT<br />TO RELIABLE POWER</p>
  </div>
  <section className="proc">
    <div className="proc-step" data-reveal=""><span className="sq">1</span><h3>Assessment</h3><p>We review your appliances &amp; power needs</p></div>
    <div className="proc-step" data-reveal=""><span className="sq">2</span><h3>Design</h3><p>Tailored system sizing for your load</p></div>
    <div className="proc-step" data-reveal=""><span className="sq">3</span><h3>Clear Quote</h3><p>Transparent pricing built for your budget</p></div>
    <div className="proc-step" data-reveal=""><span className="sq">4</span><h3>Install</h3><p>Neat, professional installation &amp; testing</p></div>
    <div className="proc-step" data-reveal=""><span className="sq">5</span><h3>Switch-On</h3><p>Power up &amp; simple guidance on how it works</p></div>
    <div className="proc-step" data-reveal=""><span className="sq">6</span><h3>Aftercare</h3><p>Solid warranties &amp; long-term support</p></div>
  </section>

  
  <section className="finance on-dark">
    <div className="right">
      <h2 data-reveal="">Stop burning cash on fuel. Invest in power that <em>pays you back</em>.</h2>
      <p className="lead" data-reveal="">Why keep throwing money into noisy generators? Switch to a clean, reliable solar solution custom-built for your property — and watch your monthly power expenses plummet.</p>
      <div className="fin-row" data-reveal="">
        <div className="ic"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" strokeWidth="1.5" aria-hidden="true"><path d="M2.5 7.5h15v3.5h-15zM4 11h12v6.5H4zM10 7.5v10M10 7.5S8.3 2.6 6.3 3.9 10 7.5 10 7.5zM10 7.5s1.7-4.9 3.7-3.6S10 7.5 10 7.5z" /></svg></div>
        <div><h3>FREE custom appliance &amp; load audit (value: ₦50,000 — yours free)</h3><p>We assess your exact appliances, power habits, and backup needs to build a stress-tested energy plan — no obligation, zero hidden fees, and yours to keep.</p></div>
      </div>
      <div className="fin-row" data-reveal="">
        <div className="ic"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" strokeWidth="1.5" aria-hidden="true"><path d="M2.5 14.5l4.5-4.5 3 3 6.5-6.5M12.5 6.5h4v4" /></svg></div>
        <div><h3>Flexible “grow-as-you-go” modular designs</h3><p>On a budget? Start with an inverter &amp; lithium battery backup system today, and seamlessly add solar panels whenever you're ready. We design for your future, not just today.</p></div>
      </div>
      <div className="fin-row" data-reveal="">
        <div className="ic"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" strokeWidth="1.5" aria-hidden="true"><path d="M10 1l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V4l8-3z" /></svg></div>
        <div><h3>Complete peace of mind guarantee</h3><p>Enjoy durable equipment warranties, 100% professional installation, and lifetime after-sales technical support.</p></div>
      </div>
      <a className="pill orange magnet" href="/contact#quote" data-reveal="">Claim Your Free Energy Audit Today</a>
      <p className="fine" data-reveal="">LIMITED AUDIT SLOTS AVAILABLE IN LAGOS THIS WEEK</p>
    </div>
  </section>


  <section className="quote-sec on-dark" id="quote">
    <div className="left">
      <span className="eyebrow" data-reveal="">NIGERIA'S POWER COMPANY</span>
      <h2 data-reveal="">Ready when <em>you are</em>.</h2>
      <p data-reveal="">Take the first step toward quiet, uninterrupted power for your home or business. We're here to make switching to solar simple and stress-free.</p>
      <a className="q-phone" href="tel:+2349056977454" data-reveal="">+234 905 697 7454</a>
      <div className="q-lines" data-reveal="">
        <span>MON–SAT 08:00–18:00 WAT</span>
        <span>ACCESSSOLARENERGY@GMAIL.COM</span>
        <span>56 CASCO STREET, AGBOJU, AMUWO, FESTAC, LAGOS, 102314</span>
      </div>
    </div>
    <div className="right" data-reveal="">
      <div className="form-card">
        <form id="quoteForm" noValidate>
          <h3>Request a free quote</h3>
          <div className="f-grid">
            <div className="f-field"><label htmlFor="qName">FULL NAME *</label><input id="qName" name="name" type="text" required autoComplete="name" /><span className="err">REQUIRED</span></div>
            <div className="f-field"><label htmlFor="qPhone">PHONE *</label><input id="qPhone" name="phone" type="tel" required autoComplete="tel" /><span className="err">REQUIRED</span></div>
            <div className="f-field"><label htmlFor="qEmail">EMAIL *</label><input id="qEmail" name="email" type="email" required autoComplete="email" /><span className="err">VALID EMAIL REQUIRED</span></div>
            <div className="f-field"><label htmlFor="qCity">LOCATION</label><select id="qCity" name="city"><optgroup label="Lagos"><option>Lagos</option><option>Lekki Phase 1</option><option>Ajah</option><option>Ikeja GRA</option><option>Sangotedo</option><option>Lekki Phase 2</option><option>Ikoyi</option><option>Victoria Island</option><option>Magodo</option><option>Yaba</option><option>Gbagada</option></optgroup><option>Abuja</option><option>Port Harcourt</option><option>Ibadan</option><option>Other</option></select><span className="err" /></div>
            <div className="f-field full"><label htmlFor="qInterest">I'M INTERESTED IN</label><select id="qInterest" name="interest"><option>Hybrid Solar + Storage</option><option>Roof-Integrated</option><option>Ground-Mount</option><option>Commercial &amp; Industrial</option><option>Not sure yet</option></select><span className="err" /></div>
            <div className="f-field full"><label htmlFor="qMsg">ANYTHING ELSE?</label><textarea id="qMsg" name="message" rows="3" /><span className="err" /></div>
          </div>
          <button className="pill magnet" type="submit">Request My Quote</button>
        </form>
        <div className="form-success" id="formSuccess">
          <div className="ok">✓</div>
          <h4>Request received.</h4>
          <p>Our surveys team will call you within 24 hours to book your free drone survey.</p>
        </div>
      </div>
    </div>
  </section>

  
  <div className="sec-head">
    <h2 data-reveal="">Helpful insights &amp; <em>energy guides</em></h2>
    <p className="note" data-reveal="">LATEST FROM<br />OUR BLOG</p>
  </div>
  <section className="advice">
    <div className="adv-grid">
      <a className="adv-card" href="/advice#battery-sizing" data-reveal="">
        <div className="img"><img src="/img/battery.jpg" alt="Home battery unit" /></div>
        <div className="body">
          <span className="date">SEP 2026 — STORAGE</span>
          <h3>Sizing a battery for Lagos load-shedding</h3>
          <p>How to size storage against your actual night load — not the brochure number.</p>
          <span className="more">READ →</span>
        </div>
      </a>
      <a className="adv-card" href="/advice#all-black" data-reveal="">
        <div className="img"><img src="/img/roof-aerial.jpg" alt="All black solar roof" /></div>
        <div className="body">
          <span className="date">AUG 2026 — DESIGN</span>
          <h3>Why all-black panels are winning Nigerian roofs</h3>
          <p>The aesthetics-versus-efficiency trade-off, settled with real yield data.</p>
          <span className="more">READ →</span>
        </div>
      </a>
      <a className="adv-card" href="/advice#diesel-math" data-reveal="">
        <div className="img"><img src="/img/commercial.jpg" alt="Commercial solar at dusk" /></div>
        <div className="body">
          <span className="date">JUL 2026 — C&amp;I</span>
          <h3>Diesel vs solar: the c&amp;I math in 2026</h3>
          <p>Runtime cost, maintenance and resale — what the spreadsheet actually says.</p>
          <span className="more">READ →</span>
        </div>
      </a>
    </div>
  </section>

  
  <section className="faq on-dark" data-acc="">
    <div className="head"><h2 data-reveal="">FAQs from<br />Nigerian solar customers.</h2></div>
    <div className="faq-item">
      <button className="faq-q">How does a solar energy system actually work?<span className="plus">+</span></button>
      <div className="faq-a"><p>It's simpler than it sounds! Solar panels installed on your roof absorb sunlight and convert it into clean electricity. Your inverter then changes that electricity into the standard power your home or business uses for appliances. Any extra power produced during the day is stored safely in high-capacity lithium batteries so you have seamless, uninterrupted power through the night or during grid outages.</p></div>
    </div>
    <div className="faq-item">
      <button className="faq-q">Can solar power my entire home or business?<span className="plus">+</span></button>
      <div className="faq-a"><p>Yes, absolutely! Solar can easily run high-energy appliances like air conditioners, refrigerators, water pumps, televisions, and lighting. Because <strong>we design before we install</strong>, we carefully assess your property's specific load requirements first. This ensures your system is sized correctly to run everything you need reliably and safely.</p></div>
    </div>
    <div className="faq-item">
      <button className="faq-q">Do solar panels still work on rainy or cloudy days in Lagos?<span className="plus">+</span></button>
      <div className="faq-a"><p>Yes, they do! Solar panels generate power from ambient daylight, not heat. While power generation may be slightly lower on heavy rainy days, your system will still absorb sunlight. Plus, our reliable lithium battery storage stores energy during sunny periods so your lights, fans, and essentials stay powered no matter the weather.</p></div>
    </div>
    <div className="faq-item">
      <button className="faq-q">How long will my battery backup last at night or during an outage?<span className="plus">+</span></button>
      <div className="faq-a"><p>Your backup time depends entirely on your system size, battery capacity, and the appliances you run. During our free consultation, we ask about your desired backup hours and custom-size a lithium battery storage system that comfortably covers your night-time or power-outage needs.</p></div>
    </div>
    <div className="faq-item">
      <button className="faq-q">How long does the installation process take?<span className="plus">+</span></button>
      <div className="faq-a"><p>Once we've completed your custom energy assessment and finalized your design, the physical installation typically takes <strong>1 to 2 days</strong>. Our team works neatly and efficiently to ensure zero disruption to your home or business routine.</p></div>
    </div>
    <div className="faq-item">
      <button className="faq-q">Can I start with a smaller backup system and upgrade later?<span className="plus">+</span></button>
      <div className="faq-a"><p>Yes, definitely! We build modular, future-proof systems. If you're working with a specific budget, you can start with a basic Inverter &amp; Lithium Battery setup to replace your generator during grid outages, and we can seamlessly add solar panels or additional batteries as your energy needs expand.</p></div>
    </div>
    <div className="faq-item">
      <button className="faq-q">How much money can I really save on generator fuel?<span className="plus">+</span></button>
      <div className="faq-a"><p>Most of our residential and business clients see a <strong>70% to 90% drop in fuel and generator maintenance costs</strong> within the first month. Instead of spending money every day on fuel that disappears, your investment goes into a long-lasting asset that pays for itself over time.</p></div>
    </div>
    <div className="faq-item">
      <button className="faq-q">What kind of warranty and after-sales support do you offer?<span className="plus">+</span></button>
      <div className="faq-a"><p>We believe in building long-term relationships, not just one-time sales. All our solar panels, smart inverters, and lithium batteries come with valid manufacturer warranties. More importantly, we provide <strong>100% professional installation</strong> and dedicated after-sales support whenever you need help, maintenance, or advice.</p></div>
    </div>
  </section>

  
  <section className="area">
    <div className="map" data-reveal="">
      <svg viewBox="0 0 400 400" width="100%" role="img" aria-label="Service coverage radiating from the Festac headquarters in Lagos across Nigeria">
        <circle cx="200" cy="210" r="60" fill="none" stroke="rgba(14,14,12,.18)" />
        <circle cx="200" cy="210" r="115" fill="none" stroke="rgba(14,14,12,.14)" />
        <circle cx="200" cy="210" r="170" fill="none" stroke="rgba(14,14,12,.1)" />
        <line x1="200" y1="20" x2="200" y2="400" stroke="rgba(14,14,12,.08)" />
        <line x1="10" y1="210" x2="390" y2="210" stroke="rgba(14,14,12,.08)" />
        <line x1="200" y1="210" x2="230" y2="158" stroke="rgba(14,14,12,.2)" />
        <line x1="200" y1="210" x2="258" y2="226" stroke="rgba(14,14,12,.2)" />
        <line x1="200" y1="210" x2="105" y2="145" stroke="rgba(14,14,12,.2)" />
        <line x1="200" y1="210" x2="280" y2="60" stroke="rgba(14,14,12,.2)" />
        <line x1="200" y1="210" x2="295" y2="351" stroke="rgba(14,14,12,.2)" />
        <circle cx="230" cy="158" r="4" fill="#4F6154" /><text x="240" y="155">IKEJA</text>
        <circle cx="258" cy="226" r="4" fill="#4F6154" /><text x="268" y="230">LEKKI</text>
        <circle cx="105" cy="145" r="4" fill="#4F6154" /><text x="95" y="138" textAnchor="end">IBADAN</text>
        <circle cx="280" cy="60" r="4" fill="#4F6154" /><text x="290" y="58">ABUJA</text>
        <circle cx="295" cy="351" r="4" fill="#4F6154" /><text x="288" y="368" textAnchor="end">PORT HARCOURT</text>
        <rect x="195" y="205" width="10" height="10" fill="#A6E060" stroke="#13251A" strokeWidth="1.5" />
        <text x="214" y="214" style={{fill: "#13251A"}}>FESTAC — HQ</text>
      </svg>
    </div>
    <div className="txt">
      <span className="eyebrow" data-reveal="">COVERAGE</span>
      <h2 data-reveal="">Trusted solar solutions, <em>right where you are</em>.</h2>
      <p data-reveal="">Headquartered in Amuwo-Festac, Lagos, with the capacity to design and install systems across Nigeria. Wherever you need reliable power, our team is ready to help.</p>
      <div className="cities-group" data-reveal="">
        <div className="cg">
          <span className="cg-label">LAGOS — HQ</span>
          <div className="cities"><span className="hq">FESTAC &amp; AMUWO</span><span>SATELLITE TOWN</span><span>IKEJA GRA</span><span>LEKKI PHASE 1</span><span>LEKKI PHASE 2</span><span>IKOYI</span><span>VICTORIA ISLAND</span><span>SURULERE</span><span>AJAH</span><span>SANGOTEDO</span><span>MAGODO</span><span>YABA</span><span>GBAGADA</span></div>
        </div>
        <div className="cg">
          <span className="cg-label">NIGERIA</span>
          <div className="cities"><span>ABUJA</span><span>PORT HARCOURT</span><span>IBADAN</span><span>ENUGU</span><span>ASABA</span><span>KANO</span></div>
        </div>
      </div>
    </div>
  </section>

  
  <section className="cta">
    <h2 data-reveal="">Sun's out.<br />Save on.</h2>
    <a className="pill magnet" href="/contact#quote" data-reveal="">Book A Survey</a>
    <p className="fine" data-reveal="">SURVEYS ARE FREE — INSTALL SLOTS THIS MONTH: 7 — RESPONSE WITHIN 24H</p>
  </section>

</main>
    </FullPage>
  );
}

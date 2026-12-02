import { FullPage } from "@/components/FullPage";

export const metadata = {
  "title": "ABOUT — ACCESS ENERGY | Three generations of builders, one obsession",
  "description": "The story of Access Energy: three generations of Nigerian builders who went from re-roofing homes to powering them."
};

export default function AboutPage() {
  return (
    <FullPage>
      <main>

  <section className="page-hero">
    <span className="crumb">( HOME <i>/</i> ABOUT )</span>
    <h1>About<span className="dot">.</span></h1>
    <p className="intro">We started re-roofing homes and ended up powering them. Same crew, same obsession with doing it right — now measured in gigawatt-hours.</p>
    <div className="ph-row">
      <span>EST. <b>2014</b> — LAGOS</span>
      <span><b>3</b> GENERATIONS</span>
      <span><b>62</b> CREW &amp; ENGINEERS</span>
      <button className="ghost js-film">( Watch The Film )</button>
    </div>
  </section>

  <p className="statement" data-reveal="">THREE GENERATIONS OF BUILDERS. ONE OBSESSION: <em>DO IT PROPERLY.</em></p>

  <section className="story">
    <div className="col" data-reveal="">
      <h4>( Origin )</h4>
      <p>2014. A father, son and daughter of builders, re-roofing houses across Lagos. Clients kept asking the same question: "while you're up there — can it also power the house?" We spent two years learning solar the way we learned roofing: properly, or not at all.</p>
    </div>
    <div className="col" data-reveal="">
      <h4>( Crew )</h4>
      <p>62 people today — engineers, drone surveyors, electricians and installers. Salaried and certified, never day-labour with a ladder. The crew on your roof has done this hundreds of times, and their name is on the warranty.</p>
    </div>
    <div className="col" data-reveal="">
      <h4>( Promise )</h4>
      <p>Fixed quotes, honest yield models, Tier-1 materials and a 10-year workmanship warranty we honour without small print. If a number we promised ever misses, we make it right. That's the whole brand.</p>
    </div>
  </section>

  <section className="about-teaser" style={{paddingTop: "0"}}>
    <figure className="left" data-reveal="">
      <div className="house-clip"><img src="/img/team.jpg" alt="The Access Energy team" /></div>
      <figcaption>THE CREW — LEKKI YARD, LAGOS. THREE GENERATIONS OF BUILDERS.</figcaption>
    </figure>
    <div className="right">
      <span className="eyebrow" data-reveal="">THE YARD</span>
      <h2 data-reveal="">Built like a family business. Because it is one.</h2>
      <p data-reveal="">Every Helios system is surveyed by drone, modelled to the kWh, and signed off by a named engineer. We grow by referral — most new roofs come from an old customer waving a neighbour over the fence.</p>
      <ul className="checks" data-reveal="">
        <li>FAMILY-OWNED SINCE 2014</li>
        <li>SALARIED CERTIFIED CREWS</li>
        <li>TIER-1 MATERIALS ONLY</li>
        <li>REFERRAL-DRIVEN GROWTH</li>
      </ul>
      <a className="ghost magnet" href="/projects" data-reveal="">See The Work →</a>
    </div>
  </section>

  <div className="marquee dark" aria-hidden="true">
    <div className="marquee-track">
      <span>HONESTY FIRST</span><span>ENGINEERED PROPERLY</span><span>LASTING CARE</span><span>HOME AT HEART</span>
      <span>HONESTY FIRST</span><span>ENGINEERED PROPERLY</span><span>LASTING CARE</span><span>HOME AT HEART</span>
    </div>
  </div>

  <div className="sec-head">
    <h2 data-reveal="">What Helios <em>stands for</em></h2>
    <p className="note" data-reveal="">FOUR PROMISES ON<br />EVERY SINGLE ROOF</p>
  </div>
  <section className="values">
    <div className="value" data-reveal=""><span className="glyph">H</span><h3>Honesty first</h3><p>Fixed quotes, honest yield models and no surprise line-items. Ever.</p></div>
    <div className="value" data-reveal=""><span className="glyph">E</span><h3>Engineered properly</h3><p>Every array modelled to the kWh against your real load profile.</p></div>
    <div className="value" data-reveal=""><span className="glyph">L</span><h3>Lasting care</h3><p>10-year workmanship warranty, lifetime monitoring, 48-hour response.</p></div>
    <div className="value" data-reveal="">
      <span className="glyph"><svg width="56" height="56" viewBox="0 0 56 56" fill="none" strokeWidth="2"><path d="M8 26L28 8l20 18M14 24v24h28V24M24 48V34h8v14" /></svg></span>
      <h3>Home at heart</h3><p>Every roof treated like our own family's. Three generations in.</p>
    </div>
  </section>

  <div className="sec-head">
    <h2 data-reveal="">How it goes</h2>
    <p className="note" data-reveal="">SURVEY TO SWITCH-ON<br />IN 21 DAYS</p>
  </div>
  <section className="proc">
    <div className="proc-step" data-reveal=""><span className="sq">1</span><h3>Survey</h3><p>Drone scan &amp; shade model</p></div>
    <div className="proc-step" data-reveal=""><span className="sq">2</span><h3>Design</h3><p>Yield to the kWh</p></div>
    <div className="proc-step" data-reveal=""><span className="sq">3</span><h3>Approve</h3><p>Fixed quote, 0% finance</p></div>
    <div className="proc-step" data-reveal=""><span className="sq">4</span><h3>Install</h3><p>Two days, zero mess</p></div>
    <div className="proc-step" data-reveal=""><span className="sq">5</span><h3>Activate</h3><p>Switch-on &amp; app setup</p></div>
    <div className="proc-step" data-reveal=""><span className="sq">6</span><h3>Monitor</h3><p>Lifetime care</p></div>
  </section>

  <section className="numbers">
    <h2 data-reveal="">The numbers <em>don't lie.</em></h2>
    <div className="stat-grid">
      <div className="stat" data-reveal=""><b><span data-count="4800">0</span></b><span>SYSTEMS INSTALLED</span></div>
      <div className="stat" data-reveal=""><b><span data-count="12.4" data-dec="1">0</span><i> GWh</i></b><span>GENERATED EVERY YEAR</span></div>
      <div className="stat" data-reveal=""><b><span data-count="62">0</span></b><span>CREW &amp; ENGINEERS</span></div>
      <div className="stat" data-reveal=""><b><span data-count="10">0</span><i> YR</i></b><span>WORKMANSHIP WARRANTY</span></div>
    </div>
  </section>

  <section className="cta">
    <h2 data-reveal="">Come meet<br />the crew.</h2>
    <a className="pill magnet" href="/contact#quote" data-reveal="">Book A Survey</a>
    <p className="fine" data-reveal="">THE YARD IS AT 14 ADMIRALTY WAY, LEKKI — COFFEE'S ON US</p>
  </section>

</main>
    </FullPage>
  );
}

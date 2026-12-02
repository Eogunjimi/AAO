import { FullPage } from "@/components/FullPage";

export const metadata = {
  "title": "ADVICE — ACCESS ENERGY | Solar advice, trends and seasonal tips",
  "description": "Field notes from the Helios engineering team: battery sizing, all-black panels, and the diesel-vs-solar math."
};

export default function AdvicePage() {
  return (
    <FullPage>
      <main>

  <section className="page-hero">
    <span className="crumb">( HOME <i>/</i> ADVICE )</span>
    <h1>Advice<span className="dot">.</span></h1>
    <p className="intro">Notes from the field — what our engineers actually tell clients at the kitchen table, written down. No brochure language.</p>
    <div className="ph-row">
      <span>WRITTEN BY THE <b>ENGINEERING DESK</b></span>
      <span>UPDATED <b>MONTHLY</b></span>
    </div>
  </section>

  <article className="article" id="battery-sizing">
    <div className="img" data-reveal=""><img src="/img/battery.jpg" alt="Home battery storage unit on a wall" /></div>
    <div className="txt">
      <span className="eyebrow" data-reveal="">SEP 2026 — STORAGE</span>
      <h3 data-reveal="">Sizing a battery for Lagos load-shedding</h3>
      <p data-reveal="">The most expensive mistake we fix is a battery sized from a brochure, not from a load audit. Storage should be sized against your actual night-time load — the hours between sunset and the morning's first kettle — not against the size of your panels.</p>
      <h4 data-reveal="">Do this first</h4>
      <ul data-reveal="">
        <li>List what actually runs at night: fridge, freezer, TV, fans, routers, pumps, AC (be honest).</li>
        <li>Multiply watts by hours to get your night kWh. A typical Lekki home lands between 6–10 kWh.</li>
        <li>Add 20% headroom for battery round-trip efficiency and old-fridge surprises.</li>
        <li>Keep the AC on its own circuit — if you must run it at night, size for it separately or not at all.</li>
      </ul>
      <p data-reveal="">Rule of thumb from the yard: 5 kWh of LFP per bedroom that sleeps with the AC off, and a serious conversation if it sleeps with the AC on. Our surveys measure this with a week of logging before we quote a single cell.</p>
    </div>
  </article>

  <article className="article" id="all-black">
    <div className="img" data-reveal=""><img src="/img/roof-aerial.jpg" alt="All-black solar panels on a modern roof" /></div>
    <div className="txt">
      <span className="eyebrow" data-reveal="">AUG 2026 — DESIGN</span>
      <h3 data-reveal="">Why all-black panels are winning Nigerian roofs</h3>
      <p data-reveal="">Ten years ago, all-black modules cost you 4–6% efficiency for the look. Today's N-type all-black cells have closed that gap to under 2%, and on a visible roof the aesthetic dividend is real: an array that reads as architecture adds value at resale in a way a blue-grid patchwork never did.</p>
      <h4 data-reveal="">What we spec, and why</h4>
      <ul data-reveal="">
        <li>All-black cells with black backsheets and dark frames — no silver gridlines shouting from the street.</li>
        <li>Concealed cabling and black MC4 runs; the difference is in the details people feel but can't name.</li>
        <li>Rail kits torqued and marked — a pretty array that leaks is just a pretty leak.</li>
      </ul>
      <p data-reveal="">The one place we still spec standard blue-cell modules: ground-mount arrays behind a hedge, where nobody sees them and every naira should go to yield. Looks where it's seen, yield where it isn't.</p>
    </div>
  </article>

  <article className="article" id="diesel-math">
    <div className="img" data-reveal=""><img src="/img/commercial.jpg" alt="Warehouse roof covered in solar panels at dusk" /></div>
    <div className="txt">
      <span className="eyebrow" data-reveal="">JUL 2026 — C&amp;I</span>
      <h3 data-reveal="">Diesel vs solar: the c&amp;I math in 2026</h3>
      <p data-reveal="">Every facilities manager knows the fuel bill; fewer know the true runtime cost. Add maintenance, oil, filters, depreciation and the night security of a generator that dies at 2 a.m., and diesel's effective cost per kWh in Lagos sits far above the pump price suggests.</p>
      <h4 data-reveal="">The spreadsheet, simplified</h4>
      <ul data-reveal="">
        <li>Diesel effective cost: fuel + service + downtime risk, per kWh actually delivered.</li>
        <li>Solar levelised cost: capex ÷ (25 years × annual yield), typically a fraction of diesel.</li>
        <li>Hybrid strategy: solar carries the base load, the generator becomes backup for the 3% of hours that need it.</li>
      </ul>
      <p data-reveal="">On our 2026 C&amp;I projects, paybacks have landed between 2.6 and 3.4 years. After that, the roof is simply profit. Bring us your fuel logbook — we'll show you the number in one meeting.</p>
    </div>
  </article>

  <section className="cta">
    <h2 data-reveal="">Questions?<br />Ask the desk.</h2>
    <a className="pill magnet" href="/contact#quote" data-reveal="">Talk To An Engineer</a>
    <p className="fine" data-reveal="">NO SALES SCRIPTS — THE PERSON WHO ANSWERS DESIGNED SYSTEMS LAST WEEK</p>
  </section>

</main>
    </FullPage>
  );
}

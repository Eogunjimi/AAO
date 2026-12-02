import { FullPage } from "@/components/FullPage";

export const metadata = {
  "title": "SYSTEMS — ACCESS ENERGY | Hybrid, roof-integrated, ground-mount & C&I solar",
  "description": "Four ways to own your power. Hybrid solar + storage, roof-integrated arrays, ground-mount and commercial systems by Access Energy."
};

export default function SystemsPage() {
  return (
    <FullPage>
      <main>

  <section className="page-hero">
    <span className="crumb">( HOME <i>/</i> SYSTEMS )</span>
    <h1>Solar Systems &amp; Backup Power — Built Around <em>Your Load</em></h1>
    <p className="intro">Four ways to own your own power. Every system below is designed against your real load profile, installed by salaried certified crews, and monitored for life.</p>
    <div className="ph-row">
      <span>(01–04) CATALOGUE</span>
      <span>TIER-1 PANELS <b>ONLY</b></span>
      <span><b>10-YR</b> WORKMANSHIP WARRANTY</span>
    </div>
  </section>

  
  <section className="sys-detail" id="hybrid">
    <div className="img" data-reveal=""><img src="/img/battery.jpg" alt="Hybrid solar plus battery storage system" /></div>
    <div className="txt">
      <span className="eyebrow" data-reveal="">01 — RESIDENTIAL</span>
      <h3 data-reveal="">Hybrid solar + storage</h3>
      <p data-reveal="">The definitive answer to an unreliable grid. Tier-1 panels charge LFP storage through a hybrid inverter, so your home runs on sunlight at night and the generator becomes a very expensive paperweight.</p>
      <dl className="specs" data-reveal="">
        <div><dt>OUTPUT RANGE</dt><dd>3 – 15 kW</dd></div>
        <div><dt>PANELS</dt><dd>JINKO N-TYPE ALL-BLACK</dd></div>
        <div><dt>INVERTER</dt><dd>HYBRID, DUAL MPPT</dd></div>
        <div><dt>STORAGE</dt><dd>LFP 5 – 30 kWh</dd></div>
        <div><dt>BEST FOR</dt><dd>HOMES TIRED OF OUTAGES</dd></div>
      </dl>
      <a className="ghost magnet" href="/contact#quote" data-reveal="">Get This System →</a>
    </div>
  </section>

  
  <section className="sys-detail flip" id="roof">
    <div className="img" data-reveal=""><img src="/img/roof-aerial.jpg" alt="Roof integrated all-black solar array" /></div>
    <div className="txt">
      <span className="eyebrow" data-reveal="">02 — RESIDENTIAL</span>
      <h3 data-reveal="">Roof-integrated</h3>
      <p data-reveal="">All-black, flush-mounted arrays that read as architecture. Concealed cabling, torqued rails, and not a single penetration left unsealed — your roof stays a roof, just quietly profitable.</p>
      <dl className="specs" data-reveal="">
        <div><dt>OUTPUT RANGE</dt><dd>4 – 20 kW</dd></div>
        <div><dt>PANELS</dt><dd>LONGi HI-MO ALL-BLACK</dd></div>
        <div><dt>MOUNTING</dt><dd>CONCEALED, IN-SEAL</dd></div>
        <div><dt>STORAGE</dt><dd>OPTIONAL, PHASED</dd></div>
        <div><dt>BEST FOR</dt><dd>NEW BUILDS &amp; AESTHETES</dd></div>
      </dl>
      <a className="ghost magnet" href="/contact#quote" data-reveal="">Get This System →</a>
    </div>
  </section>

  
  <section className="sys-detail" id="ground">
    <div className="img" data-reveal=""><img src="/img/ground.jpg" alt="Ground mount solar array in a garden" /></div>
    <div className="txt">
      <span className="eyebrow" data-reveal="">03 — RESIDENTIAL</span>
      <h3 data-reveal="">Ground-mount</h3>
      <p data-reveal="">For homes with land: east-west garden arrays on galvanised steel. Cooler panels, easier maintenance and yields that routinely beat roofs — plus you can hose them down yourself.</p>
      <dl className="specs" data-reveal="">
        <div><dt>OUTPUT RANGE</dt><dd>6 – 30 kW</dd></div>
        <div><dt>ORIENTATION</dt><dd>EAST–WEST SPLIT</dd></div>
        <div><dt>FRAMING</dt><dd>GALVANISED STEEL</dd></div>
        <div><dt>STORAGE</dt><dd>OPTIONAL, PHASED</dd></div>
        <div><dt>BEST FOR</dt><dd>HOMEOWNERS WITH LAND</dd></div>
      </dl>
      <a className="ghost magnet" href="/contact#quote" data-reveal="">Get This System →</a>
    </div>
  </section>

  
  <section className="sys-detail flip" id="ci">
    <div className="img" data-reveal=""><img src="/img/commercial.jpg" alt="Commercial rooftop solar array at dusk" /></div>
    <div className="txt">
      <span className="eyebrow" data-reveal="">04 — COMMERCIAL</span>
      <h3 data-reveal="">Commercial &amp; industrial</h3>
      <p data-reveal="">C&amp;I-scale arrays engineered against diesel runtime, not vibes. Optimised strings, a CFO-friendly monitoring dashboard, and finance structures including PPA options.</p>
      <dl className="specs" data-reveal="">
        <div><dt>OUTPUT RANGE</dt><dd>30 – 500 kW</dd></div>
        <div><dt>INVERTERS</dt><dd>STRING + OPTIMISERS</dd></div>
        <div><dt>MONITORING</dt><dd>C&amp;I DASHBOARD</dd></div>
        <div><dt>FINANCE</dt><dd>CAPEX / PPA OPTIONS</dd></div>
        <div><dt>BEST FOR</dt><dd>FACTORIES, WAREHOUSES, SCHOOLS</dd></div>
      </dl>
      <a className="ghost magnet" href="/contact#quote" data-reveal="">Get This System →</a>
    </div>
  </section>

  <section className="cta">
    <h2 data-reveal="">Not sure<br />which fits?</h2>
    <a className="pill magnet" href="/contact#quote" data-reveal="">Book A Free Survey</a>
    <p className="fine" data-reveal="">THE DRONE SHADE REPORT TELLS US IN 40 MINUTES — RESPONSE WITHIN 24H</p>
  </section>

</main>
    </FullPage>
  );
}

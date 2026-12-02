import { FullPage } from "@/components/FullPage";

export const metadata = {
  "title": "PROJECTS — ACCESS ENERGY | Recent solar installations built to last",
  "description": "A slice of the Access Energy portfolio: hybrid residences, ground-mount farmhouses and commercial arrays across Nigeria."
};

export default function ProjectsPage() {
  return (
    <FullPage>
      <main>

  <section className="page-hero">
    <span className="crumb">( HOME <i>/</i> PROJECTS )</span>
    <h1>Projects<span className="dot">.</span></h1>
    <p className="intro">Recent work, built to last. Every project below is still monitored by us today — the numbers are live, not marketing.</p>
    <div className="ph-row">
      <span>2019 — 2026</span>
      <span><b>48</b> PROJECTS THIS YEAR</span>
      <span><b>6</b> CITIES</span>
    </div>
  </section>

  <section className="proj-grid">
    <article className="proj-card" data-reveal="">
      <div className="img"><img src="/img/roof-aerial.jpg" alt="Ikoyi residence rooftop solar" /></div>
      <div className="body">
        <div className="meta"><span>CASE 01 — IKOYI</span><i>2026</i></div>
        <h3>The blackout-proof residence</h3>
        <p>8.4 kW all-black array with 15 kWh LFP storage. Generator silent eleven months and counting.</p>
        <div className="stats"><span><b>11,300</b>kWh / YR</span><span><b>96%</b>BILL CUT</span><span><b>4.1</b>YR PAYBACK</span></div>
      </div>
    </article>
    <article className="proj-card" data-reveal="">
      <div className="img"><img src="/img/ground.jpg" alt="Epe farmhouse ground mount solar" /></div>
      <div className="body">
        <div className="meta"><span>CASE 02 — EPE</span><i>2025</i></div>
        <h3>The off-grid farmhouse</h3>
        <p>12 kW east–west ground mount sized for full independence, well-water pump included.</p>
        <div className="stats"><span><b>16,900</b>kWh / YR</span><span><b>100%</b>OFF-GRID</span><span><b>3.8</b>YR PAYBACK</span></div>
      </div>
    </article>
    <article className="proj-card" data-reveal="">
      <div className="img"><img src="/img/commercial.jpg" alt="Victoria Island logistics hub commercial solar" /></div>
      <div className="body">
        <div className="meta"><span>CASE 03 — VICTORIA ISLAND</span><i>2026</i></div>
        <h3>The logistics hub</h3>
        <p>84 kW across two warehouses. Diesel runtime down 87%, fuel budget redirected to growth.</p>
        <div className="stats"><span><b>118</b>MWh / YR</span><span><b>-87%</b>DIESEL</span><span><b>2.9</b>YR PAYBACK</span></div>
      </div>
    </article>
    <article className="proj-card" data-reveal="">
      <div className="img"><img src="/img/battery.jpg" alt="Lekki townhouse battery retrofit" /></div>
      <div className="body">
        <div className="meta"><span>CASE 04 — LEKKI</span><i>2025</i></div>
        <h3>The storage retrofit</h3>
        <p>Existing panels, new brains: hybrid inverter swap plus 15 kWh of LFP. Night-time grid imports near zero.</p>
        <div className="stats"><span><b>15</b>kWh LFP</span><span><b>92%</b>IMPORT CUT</span><span><b>2</b>DAYS ON SITE</span></div>
      </div>
    </article>
    <article className="proj-card" data-reveal="">
      <div className="img"><img src="/img/roof-aerial.jpg" alt="Abuja villa solar array" /></div>
      <div className="body">
        <div className="meta"><span>CASE 05 — ABUJA</span><i>2024</i></div>
        <h3>The harmattan villa</h3>
        <p>9.6 kW roof-integrated array tuned for dust season with a monthly rinse plan and remote monitoring.</p>
        <div className="stats"><span><b>13,100</b>kWh / YR</span><span><b>94%</b>BILL CUT</span><span><b>4.3</b>YR PAYBACK</span></div>
      </div>
    </article>
    <article className="proj-card" data-reveal="">
      <div className="img"><img src="/img/commercial.jpg" alt="Yaba clinic commercial solar" /></div>
      <div className="body">
        <div className="meta"><span>CASE 06 — YABA</span><i>2024</i></div>
        <h3>The 24/7 clinic</h3>
        <p>32 kW with vaccine-cold-chain priority circuits. Zero interruption since switch-on — including two grid collapses.</p>
        <div className="stats"><span><b>45</b>MWh / YR</span><span><b>0</b>OUTAGES</span><span><b>3.1</b>YR PAYBACK</span></div>
      </div>
    </article>
  </section>

  <section className="numbers">
    <h2 data-reveal="">The numbers <em>don't lie.</em></h2>
    <div className="stat-grid">
      <div className="stat" data-reveal=""><b><span data-count="4800">0</span></b><span>SYSTEMS INSTALLED</span></div>
      <div className="stat" data-reveal=""><b><span data-count="12.4" data-dec="1">0</span><i> GWh</i></b><span>GENERATED EVERY YEAR</span></div>
      <div className="stat" data-reveal=""><b><span data-count="96">0</span><i>%</i></b><span>AVERAGE BILL REDUCTION</span></div>
      <div className="stat" data-reveal=""><b><span data-count="10">0</span><i> YR</i></b><span>WORKMANSHIP WARRANTY</span></div>
    </div>
  </section>

  <section className="cta">
    <h2 data-reveal="">Your roof<br />could be next.</h2>
    <a className="pill magnet" href="/contact#quote" data-reveal="">Book A Survey</a>
    <p className="fine" data-reveal="">SURVEYS ARE FREE — INSTALL SLOTS THIS MONTH: 7 — RESPONSE WITHIN 24H</p>
  </section>

</main>
    </FullPage>
  );
}

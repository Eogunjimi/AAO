import { FullPage } from "@/components/FullPage";

export const metadata = {
  "title": "Service Areas — ACCESS ENERGY | Solar & Inverter Installation Across Lagos & Nigeria",
  "description": "Access Solar Energy installs residential and commercial solar, inverter and battery systems across Lagos and nationwide — find your location below."
};

export default function ServiceAreasPage() {
  return (
    <FullPage grid={false}>
      <main>

  <section className="page-hero">
    <span className="crumb">( HOME <i>/</i> LOCATIONS )</span>
    <h1>Service Areas — Solar Power, <em>Right Where You Are</em></h1>
    <p className="intro">Access Solar Energy installs and supports residential and commercial solar, inverter and battery systems across Lagos and nationwide. Pick your location below for a page tailored to your area.</p>
    <div className="ph-row">
      <span>200+ INSTALLATIONS</span>
      <span><b>21</b> SERVICE AREAS</span>
      <span><b>7</b> STATES</span>
    </div>
  </section>

  <section className="sp-included" style={{borderTop: "0", paddingBottom: "30px"}}>
    <div className="sp-heading" style={{borderTop: "0", paddingTop: "0"}}>
      <span className="eyebrow">LAGOS — HQ &amp; SURROUNDING AREAS</span>
      <h2>Lagos <em>service areas</em></h2>
    </div>
    <div className="loc-grid">
      <a className="loc-card" href="/festac-amuwo-solar-installation"><span>HQ</span>Festac &amp; Amuwo</a>
      <a className="loc-card" href="/satellite-town-solar-installation"><span>LAGOS</span>Satellite Town</a>
      <a className="loc-card" href="/ikeja-gra-solar-installation"><span>LAGOS</span>Ikeja GRA</a>
      <a className="loc-card" href="/lekki-phase-1-solar-installation"><span>LAGOS</span>Lekki Phase 1</a>
      <a className="loc-card" href="/lekki-phase-2-solar-installation"><span>LAGOS</span>Lekki Phase 2</a>
      <a className="loc-card" href="/ikoyi-solar-installation"><span>LAGOS</span>Ikoyi</a>
      <a className="loc-card" href="/victoria-island-solar-installation"><span>LAGOS</span>Victoria Island</a>
      <a className="loc-card" href="/surulere-solar-installation"><span>LAGOS</span>Surulere</a>
      <a className="loc-card" href="/ajah-solar-installation"><span>LAGOS</span>Ajah</a>
      <a className="loc-card" href="/sangotedo-solar-installation"><span>LAGOS</span>Sangotedo</a>
      <a className="loc-card" href="/magodo-solar-installation"><span>LAGOS</span>Magodo</a>
      <a className="loc-card" href="/yaba-solar-installation"><span>LAGOS</span>Yaba</a>
      <a className="loc-card" href="/gbagada-solar-installation"><span>LAGOS</span>Gbagada</a>
      <a className="loc-card" href="/epe-solar-installation"><span>LAGOS</span>Epe</a>
    </div>
  </section>

  <section className="sp-included" style={{borderTop: "1px solid var(--hair)", paddingTop: "30px"}}>
    <div className="sp-heading" style={{borderTop: "0", paddingTop: "0"}}>
      <span className="eyebrow">BEYOND LAGOS</span>
      <h2>Nationwide <em>service areas</em></h2>
    </div>
    <div className="loc-grid">
      <a className="loc-card" href="/abuja-solar-installation"><span>FCT</span>Abuja</a>
      <a className="loc-card" href="/port-harcourt-solar-installation"><span>RIVERS</span>Port Harcourt</a>
      <a className="loc-card" href="/ibadan-solar-installation"><span>OYO</span>Ibadan</a>
      <a className="loc-card" href="/kano-solar-installation"><span>KANO</span>Kano</a>
      <a className="loc-card" href="/enugu-solar-installation"><span>ENUGU</span>Enugu</a>
      <a className="loc-card" href="/uyo-solar-installation"><span>AKWA IBOM</span>Uyo</a>
      <a className="loc-card" href="/asaba-solar-installation"><span>DELTA</span>Asaba</a>
    </div>
  </section>

  <section className="quote-sec on-dark" id="quote">
    <div><span className="eyebrow">DON'T SEE YOUR AREA?</span><h2>We may still be able to <em>help</em></h2><p>We regularly take on projects outside our core service areas. Tell us where you're based and what you need, and we'll let you know honestly if we can help.</p><a href="tel:+2349056977454">CALL +234 905 697 7454</a></div>
    <div className="form-card">
      <form id="areaQuoteForm" noValidate><h3>Request a free quote</h3>
        <div className="f-grid">
          <div className="f-field"><label htmlFor="aqName">FULL NAME *</label><input id="aqName" name="name" type="text" required autoComplete="name" /><span className="err">REQUIRED</span></div>
          <div className="f-field"><label htmlFor="aqPhone">PHONE *</label><input id="aqPhone" name="phone" type="tel" required autoComplete="tel" /><span className="err">REQUIRED</span></div>
          <div className="f-field"><label htmlFor="aqEmail">EMAIL *</label><input id="aqEmail" name="email" type="email" required autoComplete="email" /><span className="err">VALID EMAIL REQUIRED</span></div>
          <div className="f-field"><label htmlFor="aqCity">YOUR LOCATION</label><input id="aqCity" name="city" type="text" placeholder="e.g. Badagry, Owerri..." /><span className="err" /></div>
          <div className="f-field full"><label htmlFor="aqMsg">WHAT DO YOU NEED?</label><textarea id="aqMsg" name="message" rows="3" /><span className="err" /></div>
        </div>
        <button className="pill magnet" type="submit">Request My Quote</button>
      </form>
      <div className="form-success" id="areaFormSuccess"><div className="ok">✓</div><h4>Request received.</h4><p>Our team will call you within 24 hours with your free recommendation.</p></div>
    </div>
  </section>

</main>
    </FullPage>
  );
}

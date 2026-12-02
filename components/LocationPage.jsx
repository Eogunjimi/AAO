import { ServiceChrome } from "@/components/ServiceChrome";
import { JsonLd } from "@/components/JsonLd";
import { PreventDefaultForm } from "@/components/PreventDefaultForm";

export function LocationPage({ location, jsonLd }) {
  return (
    <ServiceChrome location>
      <JsonLd data={jsonLd} />
      <main>
<section className="sp-hero" style={{'--hero': location.heroCss}}><div className="sp-hero-shade" /><div className="sp-hero-copy"><span className="eyebrow">ACCESS SOLAR ENERGY · {location.nameUpper}, {location.regionLabel}</span><h1>Solar &amp; Inverter Installation in {location.name}</h1><p>One Home or Business at a Time, Powering {location.name} with Clean, Reliable Energy</p><div className="sp-hero-actions"><a className="pill" href="#service-form">Get A Free Assessment</a><a className="sp-call" href="tel:+2349056977454">Call +234 905 697 7454</a></div><div className="sp-hero-bottom"><div className="hero-badges-dark" data-reveal="">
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
        </div><div className="sp-count"><strong>200+</strong><span>SUCCESSFUL INSTALLATIONS</span></div></div></div></section>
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
<div className="sp-layout"><div className="sp-content">
<section className="sp-intro"><div className="sp-intro-title"><span className="eyebrow">WHY IT MATTERS</span><h2>Reliable solar power for {location.name}</h2></div><img src={location.intro} alt={`Solar installation by Access Solar Energy in ${location.name}`} loading="lazy" /><div className="sp-intro-copy"><p>When you need dependable {location.name} solar installation for your home or business, Access Solar Energy is the local team people call. We design and install complete solar, inverter and battery systems built around Nigeria's real power conditions — frequent outages, voltage fluctuation and real appliance loads — not a one-size-fits-all package.</p><p>Quality to us means more than panels on a roof. It means carefully matched components, clean installation work, and a team that stays reachable long after your system is switched on. That is how we protect {location.name} property owners from grid failures and rising fuel costs for years to come.</p><a className="ghost" href="#service-form">GET YOUR FREE ASSESSMENT →</a><a className="sp-call light" href="tel:+2349056977454">Call +234 905 697 7454</a></div></section>

<section className="sp-reason"><div className="sp-heading"><span className="eyebrow">WHY CHOOSE US</span><h2>Why {location.name} chooses Access Solar Energy</h2></div><div className="sp-reason-copy"><p>Access Solar Energy has built a reputation across {location.name} for solar and inverter installations that balance durability, performance and fair pricing. We don't believe in one-size-fits-all systems — every assessment starts with your property, your appliances and your budget, so the system we design actually matches how you live or work.</p><p className="lead-in">When you work with us you get:</p><ul className="sp-points"><li>Free, no-pressure site assessments</li><li>Local crews experienced with {location.name}'s power conditions</li><li>Transparent quotes with no hidden costs</li><li>Systems engineered for Nigeria's heat, dust and voltage swings</li><li>Full support from planning through installation and beyond</li></ul><a className="sp-call light" href="tel:+2349056977454">Call +234 905 697 7454</a></div></section>

<section className="sp-reason"><div className="sp-heading"><span className="eyebrow">TRUSTED LOCALLY</span><h2>The solar installer {location.name} trusts</h2></div><div className="sp-reason-copy"><p>Trust matters when you're inviting a team onto your roof or into your business. Our {location.name} installers combine technical training with a customer-first attitude — clear communication, punctual scheduling and consistent standards, whether the job is a single inverter swap or a full commercial array.</p><p className="lead-in">We work on all property types including:</p><ul className="sp-points"><li>Single-family homes and bungalows</li><li>Duplexes, terraces and apartment blocks</li><li>Gated estates and residential compounds</li><li>Commercial offices and retail spaces</li><li>Light industrial and warehouse facilities</li></ul><a className="sp-call light" href="tel:+2349056977454">Call +234 905 697 7454</a></div></section>

<section className="sp-reason"><div className="sp-heading"><span className="eyebrow">BUILT TO SPEC</span><h2>Systems built for {location.name}</h2></div><div className="sp-reason-copy"><p>Choosing the right system is about more than panel count. We help {location.name} clients evaluate options based on real performance, maintenance needs and long-term value, then install using dependable, tested components.</p><p className="lead-in">Systems we install include:</p><ul className="sp-points"><li>Hybrid solar + inverter systems</li><li>Roof-mounted solar arrays</li><li>Ground-mount solar arrays</li><li>Lithium (LFP) battery storage</li><li>Pure sine wave inverters</li><li>Commercial &amp; industrial solar systems</li><li>Energy audits &amp; consultation</li></ul><p>We also help with load assessments and backup sizing, so your system is built around what you actually need to power — not guesswork.</p><a className="sp-call light" href="tel:+2349056977454">Call +234 905 697 7454</a></div></section>

<section className="sp-process-home"><div className="sp-heading"><span className="eyebrow">HOW WE WORK</span><h2>Our {location.name} solar installation <em>process</em></h2></div><div className="proc"><div className="proc-step" data-reveal=""><span className="sq">1</span><h3>Assess</h3><p>We discuss your power challenges in {location.name} and record every essential appliance.</p></div><div className="proc-step" data-reveal=""><span className="sq">2</span><h3>Design</h3><p>We size a practical system around your load, roof, budget and backup goal.</p></div><div className="proc-step" data-reveal=""><span className="sq">3</span><h3>Install</h3><p>Our team installs each component carefully and tests the complete system.</p></div><div className="proc-step" data-reveal=""><span className="sq">4</span><h3>Support</h3><p>We explain operation, warranties and remain available after handover.</p></div></div></section>

<section className="quote-sec on-dark sp-contact" id="contact"><div><span className="eyebrow">START YOUR PROJECT</span><h2>Get your {location.name} system sized <em>right</em></h2><p>Tell us about your {location.name} property and get a clear recommendation based on your usage and budget.</p><a href="tel:+2349056977454">CALL +234 905 697 7454</a></div><div className="form-card"><form id="quoteForm" noValidate><h3>Request a free quote</h3><div className="f-grid"><div className="f-field"><label htmlFor="qName">FULL NAME *</label><input id="qName" name="name" type="text" required autoComplete="name" /><span className="err">REQUIRED</span></div><div className="f-field"><label htmlFor="qPhone">PHONE *</label><input id="qPhone" name="phone" type="tel" required autoComplete="tel" /><span className="err">REQUIRED</span></div><div className="f-field"><label htmlFor="qEmail">EMAIL *</label><input id="qEmail" name="email" type="email" required autoComplete="email" /><span className="err">VALID EMAIL REQUIRED</span></div><div className="f-field"><label htmlFor="qCity">LOCATION</label><select id="qCity" name="city"><optgroup label="Lagos"><option>Lagos</option><option>Lekki Phase 1</option><option>Ajah</option><option>Ikeja GRA</option><option>Sangotedo</option><option>Lekki Phase 2</option><option>Ikoyi</option><option>Victoria Island</option><option>Magodo</option><option>Yaba</option><option>Gbagada</option></optgroup><option>Abuja</option><option>Port Harcourt</option><option>Ibadan</option><option>Other</option></select><span className="err" /></div><div className="f-field full"><label htmlFor="qInterest">I'M INTERESTED IN</label><select id="qInterest" name="interest"><option>Hybrid Solar + Storage</option><option>Roof-Integrated</option><option>Ground-Mount</option><option>Commercial &amp; Industrial</option><option>Not sure yet</option></select><span className="err" /></div><div className="f-field full"><label htmlFor="qMsg">ANYTHING ELSE?</label><textarea id="qMsg" name="message" rows="3" /><span className="err" /></div></div><button className="pill magnet" type="submit">Request My Quote</button></form><div className="form-success" id="formSuccess"><div className="ok">✓</div><h4>Request received.</h4><p>Our team will call you within 24 hours with your free recommendation.</p></div></div></section>

<section className="faq on-dark sp-faq"><div className="sp-heading"><span className="eyebrow">QUESTIONS, ANSWERED</span><h2>{location.name} solar installation <em>FAQs</em></h2></div><details><summary>Do you install solar and inverter systems in {location.name}?<span>+</span></summary><p>Yes. Access Solar Energy designs and installs residential and commercial solar, inverter and battery systems across {location.name} and the wider {location.regionTitle} area.</p></details><details><summary>How much does a solar and battery system cost in {location.name}?<span>+</span></summary><p>Cost depends on your appliance load, backup hours and whether you need a grid-tied or hybrid system. We provide a free assessment and an itemised quote before any work begins.</p></details><details><summary>How long does installation take in {location.name}?<span>+</span></summary><p>Most {location.name} residential installations are completed within a few days once your design and materials are confirmed. Commercial projects are scheduled around your operating hours.</p></details><details><summary>Do you offer after-sales support in {location.name}?<span>+</span></summary><p>Yes. Every {location.name} installation includes warranty registration, usage guidance and ongoing after-sales support from our team.</p></details><details><summary>Can you install solar for both homes and businesses in {location.name}?<span>+</span></summary><p>Yes. We design systems for homes as well as scalable commercial systems for offices, retail spaces and light industrial facilities throughout {location.name}.</p></details></section>
</div><aside className="sp-sidebar" id="service-form"><div className="sp-form"><span>FREE ENERGY ASSESSMENT</span><h2>Get a solution built for you</h2><p>Share a few details and our team will contact you.</p><PreventDefaultForm><input required placeholder="Full name" /><input required type="tel" placeholder="Phone number" /><select><option>{location.name} Solar Installation</option></select><textarea rows="3" placeholder="What do you need to power?" /><button className="pill" type="submit">Get My Free Quote</button></PreventDefaultForm><small>NO PRESSURE. CLEAR ADVICE. PRACTICAL OPTIONS.</small></div></aside></div></main>
    </ServiceChrome>
  );
}

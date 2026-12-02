import { FullPage } from "@/components/FullPage";

export const metadata = {
  "title": "CONTACT — ACCESS ENERGY | Book a free solar survey, FAQs & service areas",
  "description": "Book a free drone survey, get a fixed quote in 24 hours. FAQs and service areas across Nigeria — Access Energy, Lekki, Lagos."
};

export default function ContactPage() {
  return (
    <FullPage>
      <main>

  <section className="page-hero">
    <span className="crumb">( HOME <i>/</i> CONTACT )</span>
    <h1>Get a quote<span className="dot">.</span></h1>
    <p className="intro">A tailored solar solution designed around your energy needs, budget, and backup requirements.</p>
    <div className="ph-row">
      <span>RESPONSE <b>&lt; 24H</b></span>
      <span>SURVEYS <b>FREE</b></span>
    </div>
  </section>

  
  <section className="quote-sec on-dark" id="quote" style={{paddingTop: "10vh"}}>
    <div className="left">
      <span className="eyebrow" data-reveal="">TALK TO US</span>
      <h2 data-reveal="">Ready when <em>you are</em>.</h2>
      <p data-reveal="">Take the first step toward quiet, uninterrupted power for your home or business. We're here to make switching to solar simple and stress-free.</p>
      <a className="q-phone" href="tel:+2349056977454" data-reveal="">+234 905 697 7454</a>
      <div className="q-lines" data-reveal="">
        <span>ACCESSSOLARENERGY@GMAIL.COM</span>
        <span>MON–SAT 08:00–18:00 WAT</span>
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
      <svg viewBox="0 0 400 400" width="100%" role="img" aria-label="Helios service coverage across Nigeria">
        <circle cx="200" cy="210" r="60" fill="none" stroke="rgba(14,14,12,.18)" />
        <circle cx="200" cy="210" r="115" fill="none" stroke="rgba(14,14,12,.14)" />
        <circle cx="200" cy="210" r="170" fill="none" stroke="rgba(14,14,12,.1)" />
        <line x1="200" y1="20" x2="200" y2="400" stroke="rgba(14,14,12,.08)" />
        <line x1="10" y1="210" x2="390" y2="210" stroke="rgba(14,14,12,.08)" />
        <line x1="200" y1="210" x2="190" y2="80" stroke="rgba(14,14,12,.2)" />
        <line x1="200" y1="210" x2="210" y2="150" stroke="rgba(14,14,12,.2)" />
        <line x1="200" y1="210" x2="150" y2="250" stroke="rgba(14,14,12,.2)" />
        <line x1="200" y1="210" x2="262" y2="298" stroke="rgba(14,14,12,.2)" />
        <line x1="200" y1="210" x2="262" y2="222" stroke="rgba(14,14,12,.2)" />
        <circle cx="190" cy="80" r="4" fill="#4F6154" /><text x="200" y="78">KANO</text>
        <circle cx="210" cy="150" r="4" fill="#4F6154" /><text x="220" y="148">ABUJA</text>
        <circle cx="150" cy="250" r="4" fill="#4F6154" /><text x="96" y="266">IBADAN</text>
        <circle cx="262" cy="298" r="4" fill="#4F6154" /><text x="272" y="302">PORT HARCOURT</text>
        <circle cx="262" cy="222" r="4" fill="#4F6154" /><text x="272" y="220">ENUGU</text>
        <rect x="195" y="282" width="10" height="10" fill="#A6E060" stroke="#13251A" strokeWidth="1.5" /><text x="212" y="292" style={{fill: "#13251A"}}>LAGOS — HQ</text>
      </svg>
    </div>
    <div className="txt">
      <span className="eyebrow" data-reveal="">COVERAGE</span>
      <h2 data-reveal="">Local crews, nationwide reach.</h2>
      <p data-reveal="">Headquartered in Lekki with regional crews in five more cities. If your roof is anywhere on this map, we're already nearby — and if it isn't, ask anyway.</p>
      <div className="cities" data-reveal="">
        <span className="hq">LAGOS — HQ</span><span>LEKKI PHASE 1</span><span>LEKKI PHASE 2</span><span>IKOYI</span><span>VICTORIA ISLAND</span><span>IKEJA GRA</span><span>SANGOTEDO</span><span>MAGODO</span><span>YABA</span><span>GBAGADA</span><span>AJAH</span><span>EPE</span><span>ABUJA</span><span>PORT HARCOURT</span><span>IBADAN</span><span>KANO</span><span>ENUGU</span><span>UYO</span><span>ASABA</span>
      </div>
    </div>
  </section>

  <section className="cta">
    <h2 data-reveal="">Sun's out.<br />Save on.</h2>
    <a className="pill magnet" href="#quote" data-reveal="">Book A Survey</a>
    <p className="fine" data-reveal="">SURVEYS ARE FREE — INSTALL SLOTS THIS MONTH: 7 — RESPONSE WITHIN 24H</p>
  </section>

</main>
    </FullPage>
  );
}

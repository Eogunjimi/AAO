import { ServiceChrome } from "@/components/ServiceChrome";
import { JsonLd } from "@/components/JsonLd";
import { PreventDefaultForm } from "@/components/PreventDefaultForm";

export const metadata = {
  "title": "Inverter Installation in Lagos, Nigeria | Access Solar Energy",
  "description": "Professional inverter installation in Lagos with correctly sized lithium battery backup for homes and businesses. Get quiet, reliable power during grid outages.",
  "keywords": "inverter installation Lagos, inverter systems Nigeria, home inverter Lagos, lithium battery inverter system, backup power Lagos",
  "robots": "index, follow, max-image-preview:large",
  "openGraph": {
    "type": "website",
    "siteName": "Access Solar Energy",
    "locale": "en_NG",
    "title": "Inverter Installation in Lagos, Nigeria | Access Solar Energy",
    "description": "Professional inverter installation in Lagos with correctly sized lithium battery backup for homes and businesses. Get quiet, reliable power during grid outages."
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Inverter Installation in Lagos, Nigeria | Access Solar Energy",
    "description": "Professional inverter installation in Lagos with correctly sized lithium battery backup for homes and businesses. Get quiet, reliable power during grid outages."
  }
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Inverter Installation",
    "description": "Professional inverter installation in Lagos with correctly sized lithium battery backup for homes and businesses. Get quiet, reliable power during grid outages.",
    "serviceType": "Inverter Installation",
    "areaServed": [
      {
        "@type": "City",
        "name": "Lagos"
      },
      {
        "@type": "Country",
        "name": "Nigeria"
      }
    ],
    "provider": {
      "@type": "LocalBusiness",
      "name": "Access Solar Energy",
      "email": "accesssolarenergy@gmail.com",
      "telephone": "+234 905 697 7454",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "56 Casco Street, Agboju, Amuwo",
        "addressLocality": "Festac",
        "addressRegion": "Lagos",
        "postalCode": "102314",
        "addressCountry": "NG"
      }
    },
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "areaServed": "Lagos, Nigeria"
    }
  }
];

export default function InverterSystemsPage() {
  return (
    <ServiceChrome>
      {jsonLd.map((data, i) => <JsonLd key={i} data={data} />)}
      <main><section className="sp-hero" style={{"--hero": "url('/img/tech.jpg')"}}><div className="sp-hero-shade" /><div className="sp-hero-copy"><span className="eyebrow">ACCESS SOLAR ENERGY · LAGOS</span><h1>Inverter System Installation in Lagos — Backup Power You <em>Never Notice</em></h1><p>A properly sized inverter and battery solution that keeps essential appliances running when the grid goes down.</p><div className="sp-hero-actions"><a className="pill" href="#service-form">Get A Free Assessment</a><a className="sp-call" href="tel:+2349056977454">Call +234 905 697 7454</a></div><div className="sp-hero-bottom"><div className="hero-badges-dark" data-reveal="">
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
        </div><div className="sp-count"><strong>50+</strong><span>SUCCESSFUL INSTALLATIONS</span></div></div></div></section><div className="sp-layout"><div className="sp-content"><section className="sp-intro"><div className="sp-intro-title"><span className="eyebrow">WHY IT MATTERS</span><h2>Professional inverter systems for people ready to leave noisy generators behind</h2></div><img src="/img/tech.jpg" alt="Inverter Systems by Access Solar Energy" loading="lazy" /><div className="sp-intro-copy"><p>An inverter system only performs well when the inverter, battery bank, protection and connected loads are designed to work together. Poor sizing leads to short backup, overloads and disappointing battery life.</p><p>We assess what you need to power and for how long, then recommend a balanced inverter and lithium battery solution. Every system is installed professionally, tested under load and explained clearly so you can use it with confidence.</p><a className="ghost" href="#service-form">GET YOUR FREE ASSESSMENT →</a></div></section><section className="sp-included"><div className="sp-heading"><span className="eyebrow">COMPLETE SERVICE</span><h2>What’s <em>included</em> in every project</h2></div><div className="sp-cards"><article><span>A</span><h3>Correct inverter sizing</h3><p>Capacity is selected from your real appliance load, not a generic package label.</p></article><article><span>B</span><h3>Matched battery storage</h3><p>Battery capacity is calculated around your desired backup time and usage habits.</p></article><article><span>C</span><h3>Safe system integration</h3><p>Professional cabling, protection, installation and testing for dependable operation.</p></article><article><span>D</span><h3>Clear handover and care</h3><p>Simple operating guidance, available warranties and helpful after-sales support.</p></article></div></section><section className="sp-process-home"><div className="sp-heading"><span className="eyebrow">HOW WE WORK</span><h2>Our proven <em>process</em></h2></div><div className="proc"><div className="proc-step" data-reveal=""><span className="sq">1</span><h3>List loads</h3><p>We identify the appliances you want backed up and their starting demand.</p></div><div className="proc-step" data-reveal=""><span className="sq">2</span><h3>Calculate</h3><p>We match inverter power and battery capacity to your required runtime.</p></div><div className="proc-step" data-reveal=""><span className="sq">3</span><h3>Integrate</h3><p>We install, protect and connect the system cleanly to your selected circuits.</p></div><div className="proc-step" data-reveal=""><span className="sq">4</span><h3>Test</h3><p>We test under load, explain operation and stay available for support.</p></div></div></section><section className="sp-work"><div className="sp-heading"><span className="eyebrow">RECENT INSTALLATIONS</span><h2>Power systems <em>built to last</em></h2><p>Explore the quality, care and attention to detail behind our inverter and backup power installations in Lagos.</p></div><div className="sp-marquee"><div><img src="/img/roof-aerial.jpg" alt="Access Solar Energy project" loading="lazy" /><img src="/img/commercial.jpg" alt="Access Solar Energy project" loading="lazy" /><img src="/img/ground.jpg" alt="Access Solar Energy project" loading="lazy" /><img src="/img/hero-house.jpg" alt="Access Solar Energy project" loading="lazy" /><img src="/img/roof-aerial.jpg" alt="Access Solar Energy project" loading="lazy" /><img src="/img/commercial.jpg" alt="Access Solar Energy project" loading="lazy" /><img src="/img/ground.jpg" alt="Access Solar Energy project" loading="lazy" /><img src="/img/hero-house.jpg" alt="Access Solar Energy project" loading="lazy" /></div></div><a className="pill" href="/projects">See Our Projects</a></section>  <section className="reviews on-dark sp-home-reviews">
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
  </section><section className="quote-sec on-dark sp-contact" id="contact"><div><span className="eyebrow">START YOUR PROJECT</span><h2>Get a system sized <em>right the first time</em></h2><p>Stop guessing about inverter size, battery runtime and solar capacity. Tell us what you need to power and get a clear recommendation based on your property, usage and budget.</p><a href="tel:+2349056977454">CALL +234 905 697 7454</a></div><div className="form-card"><form id="quoteForm" noValidate><h3>Request a free quote</h3><div className="f-grid"><div className="f-field"><label htmlFor="qName">FULL NAME *</label><input id="qName" name="name" type="text" required autoComplete="name" /><span className="err">REQUIRED</span></div><div className="f-field"><label htmlFor="qPhone">PHONE *</label><input id="qPhone" name="phone" type="tel" required autoComplete="tel" /><span className="err">REQUIRED</span></div><div className="f-field"><label htmlFor="qEmail">EMAIL *</label><input id="qEmail" name="email" type="email" required autoComplete="email" /><span className="err">VALID EMAIL REQUIRED</span></div><div className="f-field"><label htmlFor="qCity">LOCATION</label><select id="qCity" name="city"><optgroup label="Lagos"><option>Lagos</option><option>Lekki Phase 1</option><option>Ajah</option><option>Ikeja GRA</option><option>Sangotedo</option><option>Lekki Phase 2</option><option>Ikoyi</option><option>Victoria Island</option><option>Magodo</option><option>Yaba</option><option>Gbagada</option></optgroup><option>Abuja</option><option>Port Harcourt</option><option>Ibadan</option><option>Other</option></select><span className="err" /></div><div className="f-field full"><label htmlFor="qInterest">I'M INTERESTED IN</label><select id="qInterest" name="interest"><option>Hybrid Solar + Storage</option><option>Roof-Integrated</option><option>Ground-Mount</option><option>Commercial &amp; Industrial</option><option>Not sure yet</option></select><span className="err" /></div><div className="f-field full"><label htmlFor="qMsg">ANYTHING ELSE?</label><textarea id="qMsg" name="message" rows="3" /><span className="err" /></div></div><button className="pill magnet" type="submit">Request My Quote</button></form><div className="form-success" id="formSuccess"><div className="ok">✓</div><h4>Request received.</h4><p>Our team will call you within 24 hours with your free recommendation.</p></div></div></section><section className="faq on-dark sp-faq"><div className="sp-heading"><span className="eyebrow">QUESTIONS, ANSWERED</span><h2>Inverter systems <em>FAQs</em></h2></div><details><summary>What can an inverter power?<span>+</span></summary><p>That depends on its rating and the connected battery capacity. We size the system around the exact appliances you want to run.</p></details><details><summary>How long will the battery last?<span>+</span></summary><p>Runtime depends on battery capacity and total load. We calculate expected backup from your appliances and target hours.</p></details><details><summary>Can I add solar panels later?<span>+</span></summary><p>Yes, if the system is designed with expansion in mind. Tell us your future plans during assessment.</p></details><details><summary>Is lithium better for inverter backup?<span>+</span></summary><p>Lithium batteries generally offer useful cycle life, efficient charging and deeper usable capacity, but the right choice depends on your needs and budget.</p></details><details><summary>Will you explain how to use the system?<span>+</span></summary><p>Yes. Testing and a straightforward customer handover are part of our installation process.</p></details></section></div><aside className="sp-sidebar" id="service-form"><div className="sp-form"><span>FREE ENERGY ASSESSMENT</span><h2>Get a solution built for you</h2><p>Share a few details and our team will contact you.</p><PreventDefaultForm><input required placeholder="Full name" /><input required type="tel" placeholder="Phone number" /><select><option>Inverter Systems</option></select><textarea rows="3" placeholder="What do you need to power?" /><button className="pill" type="submit">Get My Free Quote</button></PreventDefaultForm><small>NO PRESSURE. CLEAR ADVICE. PRACTICAL OPTIONS.</small></div></aside></div></main>
    </ServiceChrome>
  );
}

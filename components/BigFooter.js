export function BigFooter() {
  return (
    <footer>
      <div className="foot-glow" aria-hidden="true" />
      <div className="giant" aria-hidden="true">ACCESS</div>
      <div className="foot-cols">
        <div className="foot-brand">
          <a className="foot-logo" href="/">
            <img src="/img/logo-dark.png" alt="Access Solar Energy" width="116" height="84" />
          </a>
          <p className="blurb">Powering Today, Sustaining Tomorrow</p>
          <div className="foot-clock">LAGOS <span id="lagosTime">--:--:--</span> WAT</div>
        </div>
        <div>
          <h5>Menu</h5>
          <a href="/">Home</a><a href="/systems">Services</a><a href="/projects">Projects</a><a href="/service-areas">Locations</a><a href="/about">About</a><a href="/advice">Advice</a><a href="/blog">Blog</a><a href="/contact">Contact</a>
        </div>
        <div>
          <h5>Services</h5>
          <a href="/residential-solar-installation">Residential Solar Installation</a><a href="/commercial-solar-installation">Commercial Solar Installation</a><a href="/inverter-systems">Inverter Systems</a><a href="/lithium-battery-storage">Lithium Battery Storage</a><a href="/energy-consultation">Energy Consultations</a>
        </div>
        <div>
          <h5>Social</h5>
          <a href="#">LinkedIn</a><a href="#">Instagram</a><a href="#">Facebook</a><a href="#">YouTube</a><a href="#">X</a>
        </div>
        <div>
          <h5>Contact</h5>
          <a href="mailto:accesssolarenergy@gmail.com">accesssolarenergy@gmail.com</a>
          <a href="tel:+2349056977454">+234 905 697 7454</a>
          <a href="/contact">56 Casco Street, Agboju, Amuwo, Festac, Lagos, 102314</a>
          <p className="foot-line">Mon&ndash;Sat, 08:00&ndash;18:00</p>
          <div className="foot-connect">
            <h5>Connect with us now</h5>
            <a className="pill orange foot-quote magnet" href="/contact#quote">Get A Free Quote</a>
          </div>
        </div>
      </div>
      <div className="foot-base">
        <div className="fb-legal">
          <span className="foot-c" aria-hidden="true">C</span>
          <div>
            <p className="foot-legal">Unauthorized reproduction or use of our original content is prohibited. ACCESS ENERGY is a registered trading name of Access Energy Limited, Lagos, Nigeria. All system designs, yield models and survey data remain our intellectual property.</p>
            <div className="foot-policy">
              <a href="#">Privacy Policy</a><a href="#">Terms of Service</a><a href="#">Cookie Policy</a><a href="#">Warranty Terms</a>
            </div>
          </div>
        </div>
        <div className="fb-right">
          <div className="foot-meta">
            <span>&copy; 2026 ACCESS ENERGY LTD</span>
            <a href="#top">BACK TO TOP &uarr;</a>
          </div>
          <div className="foot-year" aria-hidden="true">2026</div>
        </div>
      </div>
    </footer>
  );
}
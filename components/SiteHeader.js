"use client";

import { usePathname } from "next/navigation";
import { locations } from "@/lib/locations";
import { posts } from "@/lib/posts";

const services = [
  { slug: "residential-solar-installation", label: "Residential Solar Installation" },
  { slug: "commercial-solar-installation", label: "Commercial Solar Installation" },
  { slug: "inverter-systems", label: "Inverter Systems" },
  { slug: "lithium-battery-storage", label: "Lithium Battery Storage" },
  { slug: "energy-consultation", label: "Energy Consultations" },
];

const lagos = locations.slice(0, 7);
const lagosMore = locations.slice(7, 14);
const nationwide = locations.slice(14);

const whatsapp = "https://wa.me/2349056977454?text=Hi%20Helios%20%E2%80%94%20I%27d%20like%20a%20quote%20for%20solar%20%2B%20storage.";

function normalize(pathname) {
  let path = (pathname || "/").replace(/\.html$/, "");
  if (path === "/index") path = "/";
  return path || "/";
}

function navClass(active, base) {
  return active ? `${base} active` : base;
}

export function SiteHeader() {
  const path = normalize(usePathname());

  const location = locations.find((l) => `/${l.slug}-solar-installation` === path);
  const isLocation = Boolean(location);
  const isService = services.some((s) => `/${s.slug}` === path);
  const isPost = posts.some((p) => `/${p.slug}` === path);
  const isBlog = path === "/blog" || isPost;

  const homeActive = path === "/";
  const aboutTopActive = path === "/about" || path === "/advice";
  const adviceOn = path === "/advice";
  const blogOn = isBlog;
  const servicesTopActive = path === "/systems" || isService;
  const projectsActive = path === "/projects";
  const areasTopActive = path === "/service-areas" || isLocation;
  const contactActive = path === "/contact";

  const aboutMobileActive = aboutTopActive;
  const aboutMobileOpen = aboutTopActive;
  const servicesMobileOpen = path === "/systems";
  const quoteHref = path === "/contact" ? "#quote" : "/contact#quote";

  const areaLink = (l) => {
    const href = `/${l.slug}-solar-installation`;
    const on = path === href;
    return (
      <a key={l.slug} href={href} className={on ? "on" : undefined}>
        {l.name}
      </a>
    );
  };

  return (
    <>
      <svg className="svg-sprite" aria-hidden="true" focusable="false">
        <symbol id="ico-google" viewBox="0 0 48 48">
          <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
          <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
          <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
          <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
        </symbol>
      </svg>

      <div className="utility" id="top">
        <span>MON–SAT 08:00–18:00 <span className="u-dot">●</span> FESTAC, LAGOS</span>
        <span className="u-right"><a href="tel:+2349056977454">+234 905 697 7454</a> &nbsp;·&nbsp; <a href="mailto:accesssolarenergy@gmail.com">accesssolarenergy@gmail.com</a></span>
      </div>

      <header className="nav">
        <a className="wordmark" href="/">
          <img className="brand-mark" src="/img/logo-mark.png" alt="" width="86" height="38" decoding="async" />
          <span>ACCESS ENERGY<i>.</i></span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a href="/" className={homeActive ? "active" : undefined}>Home</a>
          <div className="nav-item">
            <a href="/about" className={navClass(aboutTopActive, "nav-top")} aria-haspopup="true" aria-expanded="false">
              About<span className="caret" aria-hidden="true" />
            </a>
            <div className="nav-sub">
              <a href="/advice" className={adviceOn ? "on" : undefined}>Advice</a>
              <a href="/systems">Systems</a>
              <a href="/blog" className={blogOn ? "on" : undefined}>Blog</a>
            </div>
          </div>
          <div className="nav-item">
            <a href="/systems" className={navClass(servicesTopActive, "nav-top")} aria-haspopup="true" aria-expanded="false">
              Services<span className="caret" aria-hidden="true" />
            </a>
            <div className="nav-sub">
              {services.map((s) => (
                <a key={s.slug} href={`/${s.slug}`} className={path === `/${s.slug}` ? "on" : undefined}>
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          <a href="/projects" className={projectsActive ? "active" : undefined}>Projects</a>
          <div className="nav-item">
            <a href="/service-areas" className={navClass(areasTopActive, "nav-top")} aria-haspopup="true" aria-expanded="false">
              Service Areas<span className="caret" aria-hidden="true" />
            </a>
            <div className="nav-sub mega">
              <div className="nav-sub-col">
                <span className="nav-sub-label">Lagos</span>
                {lagos.map(areaLink)}
              </div>
              <div className="nav-sub-col">
                <span className="nav-sub-label">Lagos, cont&rsquo;d</span>
                {lagosMore.map(areaLink)}
              </div>
              <div className="nav-sub-col">
                <span className="nav-sub-label">Nationwide</span>
                {nationwide.map(areaLink)}
                <a href="/service-areas" className="nav-sub-all">View All Service Areas &rarr;</a>
              </div>
            </div>
          </div>
          <a href="/contact" className={contactActive ? "active" : undefined}>Contact Us</a>
        </nav>
        <div className="nav-cta">
          <a className="nav-wa" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with Helios on WhatsApp">
            <svg className="wa-ico" viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
          </a>
          <a className="pill magnet" href={quoteHref}>Get A Quote</a>
          <button className="nav-burger" id="navBurger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu">
            <span className="burger-box" aria-hidden="true"><span /><span /><span /></span>
          </button>
        </div>
        <div className="nav-drawer" id="mobileMenu">
          <nav className="md-list" aria-label="Mobile">
            <a className={navClass(homeActive, "md-link")} href="/">Home</a>
            <div className="md-group">
              <div className="md-row">
                <a className={navClass(aboutMobileActive, "md-link")} href="/about">About</a>
                <button className="md-toggle" type="button" aria-expanded={aboutMobileOpen ? "true" : "false"} aria-controls="mdAbout" aria-label="Show About submenu">
                  <span className="caret" aria-hidden="true" />
                </button>
              </div>
              <div className="md-sub" id="mdAbout" hidden={!aboutMobileOpen}>
                <a href="/advice" className={adviceOn ? "on" : undefined}>Advice</a>
                <a href="/systems">Systems</a>
                <a href="/blog" className={blogOn ? "on" : undefined} aria-current={blogOn ? "page" : undefined}>Blog</a>
              </div>
            </div>
            <div className="md-group">
              <div className="md-row">
                <a className={navClass(servicesTopActive, "md-link")} href="/systems">Services</a>
                <button className="md-toggle" type="button" aria-expanded={servicesMobileOpen ? "true" : "false"} aria-controls="mdServices" aria-label="Show Services submenu">
                  <span className="caret" aria-hidden="true" />
                </button>
              </div>
              <div className="md-sub" id="mdServices" hidden={!servicesMobileOpen}>
                {services.map((s) => {
                  const on = path === `/${s.slug}`;
                  return (
                    <a key={s.slug} href={`/${s.slug}`} className={on ? "on" : undefined} aria-current={on ? "page" : undefined}>
                      {s.label}
                    </a>
                  );
                })}
              </div>
            </div>
            <a className={navClass(projectsActive, "md-link")} href="/projects">Projects</a>
            <div className="md-group">
              <div className="md-row">
                <a className={navClass(areasTopActive, "md-link")} href="/service-areas">Service Areas</a>
                <button className="md-toggle" type="button" aria-expanded="false" aria-controls="mdAreas" aria-label="Show Service Areas submenu">
                  <span className="caret" aria-hidden="true" />
                </button>
              </div>
              <div className="md-sub" id="mdAreas" hidden>
                {locations.map((l) => {
                  const href = `/${l.slug}-solar-installation`;
                  const on = path === href;
                  return (
                    <a key={l.slug} href={href} className={on ? "on" : undefined} aria-current={on ? "page" : undefined}>
                      {l.name}
                    </a>
                  );
                })}
                <a href="/service-areas">View All Service Areas &rarr;</a>
              </div>
            </div>
            <a className={navClass(contactActive, "md-link")} href="/contact">Contact Us</a>
          </nav>
          <div className="md-foot">
            <a className="pill md-quote" href={quoteHref}>Get A Quote</a>
            <a className="md-wa" href={whatsapp} target="_blank" rel="noopener">Chat on WhatsApp</a>
            <div className="md-contact">
              <a href="tel:+2349056977454">+234 905 697 7454</a>
              <a href="mailto:accesssolarenergy@gmail.com">accesssolarenergy@gmail.com</a>
            </div>
          </div>
        </div>
      </header>
      <div className="nav-scrim" id="navScrim" />
      <a className="wa-float" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with Helios on WhatsApp">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </>
  );
}
import { SimpleFooter } from "@/components/SimpleFooter";
import { SiteHeader } from "@/components/SiteHeader";

export function ServiceChrome({ children, location = false }) {
  return (
    <div className={`page-shell service-page${location ? " location-page" : ""}`}>
      <SiteHeader />
      {children}
      <SimpleFooter />
    </div>
  );
}
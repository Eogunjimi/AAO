import { BigFooter } from "@/components/BigFooter";
import { PageEffects, GridOverlay } from "@/components/PageEffects";
import { SiteHeader } from "@/components/SiteHeader";

export function FullPage({ children, grid = true }) {
  return (
    <div className="page-shell">
      <PageEffects />
      <SiteHeader />
      {grid ? <GridOverlay /> : null}
      {children}
      <BigFooter />
    </div>
  );
}
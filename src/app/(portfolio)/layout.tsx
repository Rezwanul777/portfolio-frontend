import { SiteNav } from "@/components/site-nav";

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="portfolio-theme">
      <SiteNav />
      {children}
    </div>
  );
}

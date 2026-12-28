import { Link } from 'react-router-dom';

export default function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 font-mono text-[11px] text-accent leading-relaxed">
          <div>
            <div className="text-foreground mb-2">serverize</div>
            <div>version 0.1.0-alpha</div>
            <div>because every lifecycle eventually deserves an upgrade.</div>
            <Link to="/sitemap" className="inline-block mt-2 hover:text-foreground transition-colors underline underline-offset-2">sitemap</Link>
          </div>
          <div className="md:text-center">
            <div>serverization</div>
            <div>become one with your one true love.</div>
          </div>
          <div className="md:text-right">
            <div>no consciousness would be uploaded.</div>
            <div>no souls would be containerized.</div>
            <div>no grandmothers would be deployed to production.</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
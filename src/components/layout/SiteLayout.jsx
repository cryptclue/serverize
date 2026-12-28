import { Outlet } from 'react-router-dom';
import SiteNav from './SiteNav';
import SiteFooter from './SiteFooter';
import PeripheralMeta from '@/components/ui/PeripheralMeta';
import TextHighlighter from '@/components/TextHighlighter';

export default function SiteLayout() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <PeripheralMeta />
      <main className="pt-14">
        <Outlet />
      </main>
      <SiteFooter />
      <TextHighlighter />
    </div>
  );
}
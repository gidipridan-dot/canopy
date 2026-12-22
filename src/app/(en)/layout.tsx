import '@fontsource-variable/inter';
import '@fontsource-variable/heebo';
import '../globals.css';
import { Analytics } from '@vercel/analytics/next';
import { siteMetadata, siteViewport } from '@/lib/siteMeta';
import { SiteNav } from '@/components/landing/SiteNav';

export const viewport = siteViewport;
export const metadata = siteMetadata('en');

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body className="font-sans">
        {/* The header lives here, not in each page, so it stays still when moving between couples and pros */}
        <SiteNav locale="en" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}

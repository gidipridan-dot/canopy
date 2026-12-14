import '@fontsource-variable/inter';
import '@fontsource-variable/heebo';
import '../globals.css';
import { Analytics } from '@vercel/analytics/next';
import { siteMetadata, siteViewport } from '@/lib/siteMeta';

export const viewport = siteViewport;
export const metadata = siteMetadata('he');

// Hebrew site: right-to-left from the root, so every layout mirrors.
export default function HebrewLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body className="font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

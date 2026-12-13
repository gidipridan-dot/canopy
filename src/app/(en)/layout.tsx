import '@fontsource-variable/inter';
import '@fontsource-variable/heebo';
import '../globals.css';
import { Analytics } from '@vercel/analytics/next';
import { siteMetadata } from '@/lib/siteMeta';

export const metadata = siteMetadata('en');

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body className="font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

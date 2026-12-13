import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://itscanopy.com'),
  title: 'Canopy — couples, venues and creatives under one canopy',
  description: 'One place to find, book and run the whole crew of a wedding. Launching in Tel Aviv.',
  openGraph: { title: 'Canopy', description: 'Couples, venues and creatives under one canopy.', url: '/', siteName: 'Canopy' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}

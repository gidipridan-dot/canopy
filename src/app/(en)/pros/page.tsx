import { ProsLanding } from '@/components/landing/ProsLanding';
import { siteMetadata } from '@/lib/siteMeta';

export const metadata = siteMetadata('en', 'pros');

export default function ProsPage() {
  return <ProsLanding locale="en" />;
}

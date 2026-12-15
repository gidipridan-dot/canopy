import { ProsLanding } from '@/components/landing/ProsLanding';
import { siteMetadata } from '@/lib/siteMeta';

export const metadata = siteMetadata('he', 'pros');

export default function ProsPageHe() {
  return <ProsLanding locale="he" />;
}

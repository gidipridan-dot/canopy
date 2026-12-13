import 'server-only';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

// Returns /photos/<name> if that file is in public/photos, else null (the spot shows its colour).
// Names used: hero-left.jpg, hero-right.jpg, wedding-1.jpg … wedding-5.jpg, closing.jpg
export function photoUrl(name: string): string | null {
  return existsSync(join(process.cwd(), 'public', 'photos', name)) ? `/photos/${name}` : null;
}

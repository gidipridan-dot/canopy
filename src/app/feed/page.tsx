import type { Metadata } from 'next';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { FeedComposer } from './FeedComposer';

export const metadata: Metadata = { title: 'Feed preview — Canopy' };

export default function FeedPage() {
  return (
    <main className="mx-auto min-h-screen max-w-[640px] bg-white px-4 pb-24 pt-8">
      <Link href="/" className="inline-block pb-6"><Logo /></Link>
      <h1 className="text-[32px] font-medium tracking-[-0.03em]">What are you looking for?</h1>
      <p className="mb-6 mt-2 text-[17px] text-muted">Write it the way you would say it. Canopy reads the role, place and dates.</p>
      <FeedComposer />
    </main>
  );
}

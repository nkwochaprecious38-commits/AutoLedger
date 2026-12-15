import { notFound } from 'next/navigation';
import { PAGES } from '@/lib/pages';
import { InfoPage } from '@/components/InfoPage';
export function generateStaticParams() { return Object.keys(PAGES).map((k) => ({ slug: k.split('/') })); }
export function generateMetadata({ params }: { params: { slug: string[] } }) { const d = PAGES[params.slug.join('/')]; return { title: d?.eyebrow ?? 'Not found' }; }
export default function Page({ params }: { params: { slug: string[] } }) {
  const d = PAGES[params.slug.join('/')];
  if (!d) notFound();
  return <InfoPage d={d} />;
}

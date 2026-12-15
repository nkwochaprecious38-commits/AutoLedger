import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Link href="/pricing" className="block bg-violet-soft/50 px-4 py-2.5 text-center text-[13px] font-medium text-ink md:text-sm">
        Introducing AutoLedger 2.0 — AI accounting software with services on demand. <span className="font-semibold">See plans →</span>
      </Link>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

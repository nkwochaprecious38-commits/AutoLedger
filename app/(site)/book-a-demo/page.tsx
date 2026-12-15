import { LeadForm } from '@/components/LeadForm';
export const metadata = { title: 'Book a demo' };
export default function Page() {
  return (<section className="bg-gradient-to-b from-violet-mist to-white py-16 md:py-24"><div className="wrap grid gap-12 lg:grid-cols-2"><div><p className="eyebrow">Book a demo</p><h1 className="h1 mt-3 !text-[40px] md:!text-[56px]">See AutoLedger in action</h1><p className="lead mt-5 max-w-md">Tell us about your business and we&apos;ll show you how AutoLedger and our accounting services fit. Expect a reply within one business day.</p></div><LeadForm kind="demo" /></div></section>);
}

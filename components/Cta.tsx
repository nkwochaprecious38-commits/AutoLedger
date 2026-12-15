import Link from 'next/link';
export function Cta({ title = 'Accurate books. AI speed. Starting now.', sub = 'Join the companies keeping their books accurate, current and quick to close.' }: { title?: string; sub?: string }) {
  return (
    <section className="px-3 pb-3 md:px-6 md:pb-6">
      <div className="relative overflow-hidden rounded-[32px] bg-violet-deep px-6 py-20 text-center text-white md:py-28">
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-violet/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-16 h-96 w-96 rounded-full bg-mint/20 blur-3xl" />
        <h2 className="h2 relative mx-auto max-w-3xl">{title}</h2>
        <p className="relative mx-auto mt-5 max-w-xl text-lg text-white/70">{sub}</p>
        <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/signup" className="btn btn-mint">Try for free</Link>
          <Link href="/book-a-demo" className="btn border border-white/30 text-white hover:bg-white/10">Book a demo</Link>
          <Link href="/contact" className="btn text-white/80 hover:text-white">Chat with an expert →</Link>
        </div>
      </div>
    </section>
  );
}

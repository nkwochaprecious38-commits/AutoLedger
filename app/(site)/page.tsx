import Link from 'next/link';
import { ArrowRight, Check, MessageSquare, Sparkles, Plug, ShieldCheck, FileText, Repeat, Clock } from 'lucide-react';
import { DashboardMock } from '@/components/Mock';
import { Faq } from '@/components/Faq';
import { Cta } from '@/components/Cta';
import { STATS, INTEGRATIONS, STORIES, HOME_FAQ } from '@/lib/content';

const Ticks = ({ items, light }: { items: string[]; light?: boolean }) => (
  <ul className="space-y-3">{items.map((i) => <li key={i} className="flex gap-3 text-[16px]"><Check size={19} className={`mt-0.5 shrink-0 ${light ? 'text-mint' : 'text-violet'}`} />{i}</li>)}</ul>
);

export default function Home() {
  return (
    <>
      {/* 1 Hero */}
      <section className="bg-paper pb-16 pt-12 md:pt-20">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <span className="fade-up inline-flex items-center gap-2 rounded-full border border-mint bg-mint/20 px-4 py-1.5 font-mono text-[11px] uppercase tracking-wide md:text-xs"><span className="h-2 w-2 rounded-full bg-emerald-500" />Introducing AutoLedger 2.0: AI-native accounting software + services</span>
            <h1 className="fade-up mt-6 text-[40px] font-normal leading-[1.1] tracking-[-0.03em] md:text-[60px]">Accounting platform or accounting services?</h1>
            <p className="lead mt-6 max-w-lg">You can now get both: AutoLedger&apos;s AI-native accounting software, plus expert accounting services layered on whenever you need them.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/book-a-demo" className="btn btn-dark !rounded-md">Book a demo</Link>
              <Link href="/signup" className="btn btn-ghost !rounded-md !border-ink">See AutoLedger in action</Link>
            </div>
            <Link href="/contact" className="mt-6 inline-flex items-center gap-2 font-medium">Chat with an expert <ArrowRight size={18} /></Link>
            <p className="mt-5 text-sm text-ink/60">14-day free trial · Add accounting services · Trusted by growing teams</p>
          </div>
          <div className="relative flex aspect-[5/3] flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-violet-soft via-[#b79cf0] to-violet text-center text-white">
            <p className="font-mono text-[11px] uppercase tracking-wide text-white/80">Now offering accounting software + bookkeeping services</p>
            <h2 className="mt-4 text-3xl font-medium leading-tight md:text-4xl">Expert Reviewed<br />or Full Service</h2>
            <p className="mt-3 text-white/85">Expert reviewed starting at $99</p>
            <Link href="/book-a-demo" className="absolute bottom-4 right-4 flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-xs text-ink">See the full walkthrough <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white">▶</span></Link>
          </div>
        </div>
      </section>
      <section className="wrap pb-6"><div className="-mt-2 max-w-5xl mx-auto"><DashboardMock /></div></section>

      {/* 2 Stats */}
      <section className="wrap py-14">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 lg:grid-cols-4">
          {STATS.map(([n, l]) => <div key={n} className="bg-white p-6 md:p-8"><div className="text-[34px] font-semibold tracking-tight text-violet-deep md:text-[44px]">{n}</div><div className="mt-2 text-[14px] leading-snug text-ink/65">{l}</div></div>)}
        </div>
      </section>

      {/* 3 Two ways */}
      <section className="wrap py-16 md:py-24">
        <p className="eyebrow">Two ways to run your books</p>
        <h2 className="h2 mt-3 max-w-3xl">One platform underneath. Pick how much you do yourself.</h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <div className="card flex flex-col p-8 md:p-10">
            <span className="chip self-start">Software</span>
            <h3 className="h3 mt-5">You close the books. AI does the work.</h3>
            <p className="mt-3 text-ink/70">AutoLedger&apos;s AI suite categorizes, reconciles and drafts your financials. You review, approve and ask questions in plain English.</p>
            <div className="mt-6"><Ticks items={['AI Chat, Cowork and Close included', 'Real-time cash, burn and runway', 'Cash and accrual books, investor-ready reports']} /></div>
            <div className="mt-auto flex items-center justify-between pt-10"><div><span className="text-xs text-ink/50">Plans from</span><div className="text-3xl font-semibold">$47<span className="text-base text-ink/50">/mo</span></div></div><Link href="/signup" className="btn btn-primary">Try for free</Link></div>
          </div>
          <div className="flex flex-col rounded-3xl bg-violet-deep p-8 text-white md:p-10">
            <span className="chip self-start !bg-mint !text-ink">Software + Services · New</span>
            <h3 className="h3 mt-5">An expert closes the books for you.</h3>
            <p className="mt-3 text-white/70">Add an AutoLedger accountant or a vetted partner firm on top of the platform, from a monthly expert review to a fully managed close, without switching tools.</p>
            <div className="mt-6"><Ticks light items={['Expert Reviewed or Full Service bookkeeping', 'Named bookkeeper and month-end summary', 'Migration, catch-up, R&D study and tax filing']} /></div>
            <div className="mt-auto flex items-center justify-between pt-10"><div><span className="text-xs text-white/50">Services from</span><div className="text-3xl font-semibold">$99<span className="text-base text-white/50">/mo per entity</span></div></div><Link href="/services" className="btn btn-mint">Explore services</Link></div>
          </div>
        </div>
      </section>

      {/* 4 Trust marquee */}
      <section className="border-y border-ink/10 bg-paper py-10">
        <p className="mb-6 text-center text-sm font-medium text-ink/55">Trusted by thousands of founders and finance teams.</p>
        <div className="overflow-hidden"><div className="marquee flex w-max gap-14 text-2xl font-semibold tracking-tight text-ink/35">{[...INTEGRATIONS, ...INTEGRATIONS, ...INTEGRATIONS, ...INTEGRATIONS].map((n, i) => <span key={i}>{n}</span>)}</div></div>
      </section>

      {/* 5 AI suite */}
      <section className="wrap py-16 md:py-24">
        <p className="eyebrow">The AutoLedger AI suite</p>
        <h2 className="h2 mt-3 max-w-3xl">Ask anything. AutoLedger prepares the work. You approve it.</h2>
        <p className="lead mt-5 max-w-2xl">The AI suite works directly inside your ledger, giving you instant answers about your business and agents that prepare the accounting work that normally eats your day.</p>
        <Link href="/ai-suite" className="btn btn-dark mt-7">Explore the AI suite <ArrowRight size={16} /></Link>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <div className="card overflow-hidden p-6 md:p-8">
            <div className="flex items-center gap-2 text-violet"><MessageSquare size={18} /><span className="font-semibold">AI Chat</span><span className="chip ml-auto">Ask</span></div>
            <p className="mt-3 text-ink/65">Ask a question, get an answer from your actual books in plain English. No reports to build, no spreadsheets to export.</p>
            <div className="mt-6 space-y-3 rounded-2xl bg-paper p-4 text-[14px]">
              <div className="ml-auto w-fit max-w-[85%] rounded-2xl bg-violet px-4 py-2.5 text-white">How&apos;s my cash trending, and how long is our runway?</div>
              <div className="max-w-[92%] rounded-2xl bg-white px-4 py-3 shadow-sm">Cash is $1,842,500, down 6% from last month. At your 3-month average burn of $118,000, runway is about 15.6 months.
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">{[['Cash', '$1.84M'], ['Burn', '$118K/mo'], ['Runway', '15.6 mo']].map(([a, b]) => <div key={a} className="rounded-xl bg-violet-mist p-2"><div className="text-[11px] text-ink/55">{a}</div><div className="font-semibold">{b}</div></div>)}</div></div>
              <div className="w-fit rounded-full border border-ink/15 bg-white px-4 py-2 text-ink/60">Am I ready to raise?</div>
            </div>
          </div>
          <div className="card overflow-hidden p-6 md:p-8">
            <div className="flex items-center gap-2 text-violet"><Sparkles size={18} /><span className="font-semibold">AI Cowork</span><span className="chip ml-auto">Do</span></div>
            <p className="mt-3 text-ink/65">Describe a task once and an agent prepares the work: matching invoices to payments, finding subscriptions, chasing missing receipts. You review before anything is final.</p>
            <div className="mt-6 rounded-2xl bg-paper p-4 text-[14px]">
              <div className="rounded-xl bg-white px-4 py-2.5 font-medium shadow-sm">Find every software subscription we&apos;re still paying for.</div>
              <div className="mt-3 flex items-center justify-between text-ink/60"><span>14 active subscriptions · $9,840/mo</span><span className="chip">Ready for review</span></div>
              <div className="mt-2 divide-y divide-ink/10 rounded-xl bg-white shadow-sm">{[['Figma', 'Renews Nov 12', '$1,200/mo'], ['Notion', 'Monthly', '$480/mo'], ['Zoom', 'No usage in 60 days', '$310/mo'], ['Loom', 'Duplicate seats', '$225/mo']].map(([a, b, c]) => <div key={a} className="flex justify-between px-4 py-2.5"><span className="font-medium">{a}</span><span className="text-ink/50">{b}</span><span>{c}</span></div>)}</div>
              <div className="mt-3 flex gap-2"><span className="btn btn-primary !px-4 !py-2 !text-[13px]">Review and approve</span><span className="btn btn-ghost !px-4 !py-2 !text-[13px]">Send to my accountant</span></div>
              <p className="mt-3 text-xs text-ink/50">Nothing changes in your books until you approve it.</p>
            </div>
          </div>
        </div>
        <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-3xl bg-violet-mist p-7 md:flex-row md:items-center">
          <div><div className="font-semibold">Prefer your own AI?</div><div className="text-ink/65">Connect Claude or ChatGPT to your books with AutoLedger MCP.</div></div>
          <div className="flex gap-3"><Link href="/api-mcp" className="btn btn-ghost">Learn about MCP</Link><Link href="/signup" className="btn btn-primary">Try the AI suite free for 14 days</Link></div>
        </div>
      </section>

      {/* 6 Services */}
      <section className="bg-paper py-16 md:py-24">
        <div className="wrap">
          <p className="eyebrow">New · AutoLedger Services</p>
          <h2 className="h2 mt-3 max-w-3xl">Your books. Your way. With an expert when you need one.</h2>
          <p className="lead mt-5 max-w-2xl">From a second set of eyes to a fully managed close. Every service runs on AutoLedger, so your bookkeeper works from the same live numbers you do.</p>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {[{ k: 'Light-touch support', t: 'Expert Reviewed', d: 'The AI suite does the work. A bookkeeper reviews it, corrects anything that needs attention and closes your books every month.', l: ['Books closed every month', 'Transactions reviewed and corrected', 'Bank and card reconciliations checked', 'Up to three bookkeeping questions a month'], n: 'For eligible businesses with up to $10K in monthly expenses.' },
              { k: 'Fully managed', t: 'Full Service', d: 'Hand the monthly close to an accounting professional. Your bookkeeper handles the ongoing work while AutoLedger keeps everything connected and current.', l: ['Full monthly close, accruals and prepaids', 'Categorization, reconciliations and statements', 'Named bookkeeper', 'Unlimited questions by email and a month-end summary'], n: '' }].map((c) => (
              <div key={c.t} className="card p-8 md:p-10"><p className="eyebrow">{c.k}</p><h3 className="h3 mt-2">{c.t}</h3><p className="mt-3 text-ink/70">{c.d}</p><div className="mt-6"><Ticks items={c.l} /></div>{c.n && <p className="mt-5 text-sm text-ink/50">{c.n}</p>}</div>
            ))}
          </div>
          <h3 className="h3 mt-16">Help for the work that doesn&apos;t happen every month</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[['Migration', 'Move your books without the baggage.', 'From QuickBooks, Xero or your current system. Your history comes with you and balances match.'], ['Catch-up bookkeeping', 'Behind on the books? We\'ll catch you up.', 'We review, clean up and close the months you never finished.'], ['R&D study', 'Turn qualifying R&D into potential tax savings.', 'A vetted partner firm prepares the study your accountant needs to claim eligible credits.'], ['Tax filing', 'From clean books to filed taxes.', 'A vetted partner firm prepares and files your return from the financials already in AutoLedger.']].map(([k, t, d]) => (
              <Link href="/services" key={k} className="card group p-6 transition hover:-translate-y-1"><span className="chip">{k}</span><div className="mt-4 text-[18px] font-semibold leading-snug">{t}</div><p className="mt-2 text-[14px] text-ink/65">{d}</p><span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-violet">Explore services <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span></Link>
            ))}
          </div>
          <div className="mt-8 flex gap-3"><Link href="/services" className="btn btn-primary">Explore services</Link><Link href="/contact" className="btn btn-ghost">Chat with an expert</Link></div>
        </div>
      </section>

      {/* 7 Help picker */}
      <section className="wrap py-16 md:py-24">
        <p className="eyebrow">A simple place to start</p>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end"><h2 className="h2 max-w-2xl">How much help do you want?</h2><Link href="/pricing" className="btn btn-ghost self-start">Compare plans and pricing</Link></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[['01', '“I mostly want to do it myself.”', 'AutoLedger software + AI suite'], ['02', '“I want someone to check my work.”', 'Expert Reviewed'], ['03', '“I want someone else to handle the books.”', 'Full Service'], ['04', '“I have a specific accounting project.”', 'Migration, catch-up, R&D or tax']].map(([n, q, r]) => (
            <div key={n} className="card flex min-h-[260px] flex-col p-6"><span className="font-mono text-sm text-violet">{n}</span><p className="mt-4 text-[21px] font-semibold leading-snug tracking-tight">{q}</p><div className="mt-auto border-t border-ink/10 pt-4 text-sm"><span className="text-ink/50">Recommended:</span><div className="font-semibold">{r}</div></div></div>
          ))}
        </div>
      </section>

      {/* 8 Platform */}
      <section className="bg-ink py-16 text-white md:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div><p className="eyebrow !text-mint">The platform underneath</p><h2 className="h2 mt-3">Know your numbers today. Not three weeks from now.</h2><p className="mt-5 text-lg text-white/65">Cash, burn, runway and revenue recognition on a real-time general ledger, with cash and accrual views from the same books.</p><Link href="/accuracy-ai" className="btn btn-mint mt-8">See the platform</Link></div>
          <div className="grid grid-cols-2 gap-4">{[[Repeat, 'Real-time ledger', 'Every transaction posts as it happens.'], [FileText, 'Auto-drafted statements', 'P&L, balance sheet and cash flow, always current.'], [Clock, 'Daily close', 'Reconcile continuously, not once a month.'], [ShieldCheck, 'Audit trail', 'Every AI action logged and reversible.']].map(([I, t, d]: any) => <div key={t} className="rounded-3xl border border-white/10 bg-white/5 p-6"><I className="text-mint" size={22} /><div className="mt-4 font-semibold">{t}</div><p className="mt-1 text-sm text-white/55">{d}</p></div>)}</div>
        </div>
      </section>

      {/* 9 Integrations */}
      <section className="wrap py-16 md:py-24">
        <p className="eyebrow">Integrations</p>
        <h2 className="h2 mt-3 max-w-3xl">Built for the modern financial stack.</h2>
        <p className="lead mt-4 max-w-xl">Direct integrations sync your data automatically every day. No exports, no CSVs.</p>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">{INTEGRATIONS.slice(0, 7).map((n) => <div key={n} className="card flex h-24 items-center justify-center text-lg font-semibold text-ink/70">{n}</div>)}<div className="card flex h-24 items-center justify-center text-center text-sm font-medium text-ink/60">+12,000 banks via Plaid</div></div>
        <div className="mt-8 flex gap-3"><Link href="/integrations" className="btn btn-dark"><Plug size={16} />Explore AutoLedger integrations</Link><Link href="/integrations" className="btn btn-ghost">See all integrations</Link></div>
      </section>

      {/* 10 Visibility */}
      <section className="bg-violet-mist py-16 md:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <h2 className="h2">Accountants do your books every month, and you see every step.</h2>
          <div><p className="lead">Every categorization, reconciliation and adjustment shows who made it, when, and why, so your accountant&apos;s work is never a black box.</p><Link href="/book-a-demo" className="btn btn-primary mt-7">Book a demo</Link></div>
        </div>
      </section>

      {/* 11 Stories */}
      <section className="py-16 md:py-24">
        <div className="wrap"><p className="eyebrow">What would you do with more time?</p><h2 className="h2 mt-3 max-w-3xl">Companies that made the move to AutoLedger.</h2></div>
        <div className="no-scrollbar mt-10 flex gap-4 overflow-x-auto px-5 pb-4 md:px-[max(2rem,calc((100vw-1240px)/2+2rem))]">
          {STORIES.map(([c, t]) => <Link key={c} href="/customer-stories" className="card w-[300px] shrink-0 p-6 transition hover:-translate-y-1"><span className="chip">Startup</span><div className="mt-14 text-[20px] font-semibold leading-snug tracking-tight">{t}</div><div className="mt-5 text-sm font-semibold text-violet">{c} →</div></Link>)}
        </div>
        <div className="wrap mt-6"><Link href="/customer-stories" className="btn btn-ghost">See all customer stories</Link></div>
      </section>

      {/* 12 Move over */}
      <section className="wrap pb-16 md:pb-24">
        <div className="rounded-[32px] bg-ink p-8 text-white md:p-14">
          <h2 className="h2 max-w-3xl">Leave legacy accounting &amp; manual processes behind. <span className="text-mint">Keep everything that matters.</span></h2>
          <p className="mt-5 max-w-xl text-white/65">Import your history in minutes. Your books carry forward and keep running at AI speed.</p>
          <div className="mt-8 flex gap-3"><Link href="/book-a-demo" className="btn btn-mint">Book a demo →</Link><Link href="/contact" className="btn border border-white/25 text-white hover:bg-white/10">Chat with an expert</Link></div>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {[['Right now', 'Get started', ['Guided onboarding', 'Connect your integrations in one click', 'Bring your accountant or find one in our network', 'Import from QuickBooks (optional)']], ['In 5 min', 'See instant results', ['AI agents categorize from day one', '85–90% automated, no rules to write', 'Real-time financials immediately']], ['1st of month', 'Get results faster', ['Up to 50% faster month-end close', 'Agents prepare reconciliations for your review', 'Always accurate, always current']]].map(([w, t, l]: any) => (
              <div key={w} className="rounded-3xl border border-white/10 bg-white/5 p-7"><span className="chip !bg-mint !text-ink">{w}</span><div className="mt-4 text-xl font-semibold">{t}</div><div className="mt-5"><Ticks light items={l} /></div></div>
            ))}
          </div>
        </div>
      </section>

      {/* 13 Firms */}
      <section className="wrap pb-16 md:pb-24">
        <div className="grid items-center gap-8 rounded-[32px] border border-ink/10 bg-paper p-8 md:p-14 lg:grid-cols-[1.3fr_1fr]">
          <div><p className="eyebrow">For accounting firms</p><h2 className="h2 mt-3">AI Close for firms that close the books for clients.</h2><p className="lead mt-4">Agents reconcile and prepare the month-end close across every client, so accountants review exceptions instead of rebuilding the books.</p><Link href="/accounting-partners" className="btn btn-dark mt-7">Explore AutoLedger for accountants</Link></div>
          <div className="card p-6 text-sm">{['Northwind Co. · 3 exceptions', 'Brightside Labs · Ready to close', 'Orbit Foods · 1 exception', 'Kestrel Studio · Ready to close'].map((r) => <div key={r} className="flex items-center justify-between border-b border-ink/10 py-3 last:border-0"><span>{r.split(' · ')[0]}</span><span className={`chip ${r.includes('Ready') ? '!bg-mint/40' : ''}`}>{r.split(' · ')[1]}</span></div>)}</div>
        </div>
      </section>

      <Cta />

      {/* 15 FAQ */}
      <section className="wrap py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]"><div><p className="eyebrow">FAQs</p><h2 className="h2 mt-3">Questions, answered.</h2></div><Faq items={HOME_FAQ} /></div>
      </section>
    </>
  );
}

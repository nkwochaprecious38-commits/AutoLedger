import Link from 'next/link';
import { PageHead } from '@/components/app/ui';
const ITEMS: [string, string, 'live' | 'soon'][] = [['CSV import', 'Upload bank or card exports from Transactions.', 'live'], ['Supabase Storage', 'Receipts and statements in Documents.', 'live'], ['Gemini AI', 'Categorization, chat and Cowork notes (needs GEMINI_API_KEY on the server).', 'live'], ['Plaid bank feeds', 'Automatic bank and card sync. Requires Plaid credentials.', 'soon'], ['Stripe revenue sync', 'Payout and subscription import.', 'soon'], ['Mercury / Brex / Ramp', 'Direct spend feeds.', 'soon'], ['Gusto / Rippling / Deel', 'Payroll journals.', 'soon'], ['QuickBooks import', 'Bring your history across.', 'soon']];
export const metadata = { title: 'Integrations' };
export default function Page() {
  return (<><PageHead title="Integrations" sub="What is connected today, and what is on the roadmap." />
    <div className="grid gap-4 sm:grid-cols-2">{ITEMS.map(([n, d, s]) => <div key={n} className="card p-6"><div className="flex items-center justify-between"><div className="font-semibold">{n}</div><span className={`chip ${s === 'live' ? '!bg-mint/40 !text-ink' : ''}`}>{s === 'live' ? 'Available' : 'Not yet connected'}</span></div><p className="mt-2 text-sm text-ink/60">{d}</p></div>)}</div>
    <p className="mt-6 text-sm text-ink/55">Live bank feeds need third-party credentials we have not been given, so they are not enabled. <Link className="font-semibold text-violet" href="/app/transactions">Import a CSV</Link> in the meantime.</p></>);
}

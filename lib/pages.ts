export type Section = { h: string; p: string; bullets?: string[] };
export type PageDef = { title: string; eyebrow: string; lede: string; sections: Section[]; cta?: string };
const P = (title: string, eyebrow: string, lede: string, sections: Section[]): PageDef => ({ title, eyebrow, lede, sections });
export const PAGES: Record<string, PageDef> = {
  'ai-suite': P('AI chat, cowork and close, inside your ledger', 'AI Suite', 'Three AI tools that read your real books, prepare the work and wait for your approval.', [
    { h: 'AI Chat', p: 'Ask about cash, burn, runway, margins or any vendor in plain English. Answers are computed from your transactions, never guessed.', bullets: ['Grounded in your live data', 'Deterministic math for every figure', 'Read-only by design'] },
    { h: 'AI Cowork', p: 'Describe a recurring task once. Cowork finds subscriptions, flags duplicate charges and proposes categorizations for your review.', bullets: ['Subscription detection', 'Categorization suggestions with confidence', 'Nothing changes until you approve'] },
    { h: 'AI Close', p: 'A structured month-end checklist: uncategorized items, unreconciled accounts and accrual candidates surface as exceptions.', bullets: ['Exception-first review', 'Audit trail on every change', 'Built for accountants and founders'] }]),
  'api-mcp': P('Build on an agent-native ledger', 'API / MCP', 'Connect Claude, ChatGPT, Cursor or your own agents to your books through the Model Context Protocol.', [
    { h: 'Read-only first', p: 'Connections start read-only. You choose which companies to share and can revoke access at any time.' },
    { h: 'Confirmed writes', p: 'When you enable read-write access, proposed transaction updates still require your confirmation before they are applied.', bullets: ['Scoped tokens', 'Per-company sharing', 'Full activity log'] },
    { h: 'Ask anything', p: 'Cash, burn, runway, statements, transactions, invoices and bills are all available to your assistant.' }]),
  integrations: P('Connect your whole financial stack', 'Integrations', 'Direct integrations sync every day. No exports, no CSVs.', [
    { h: 'Banks and cards', p: 'Connect thousands of institutions through Plaid, with continuous transaction sync.' },
    { h: 'Payments and spend', p: 'Stripe, Mercury, Brex and Ramp feed richly described transactions straight into the ledger.', bullets: ['Stripe payouts matched to invoices', 'Card spend with merchant detail', 'Receipts attached automatically'] },
    { h: 'Payroll and people', p: 'Gusto, Rippling and Deel post payroll journals so labor costs are always in the books.' }]),
  'accrual-automation': P('Accruals without the spreadsheet', 'Accrual Automation', 'Prepaids, fixed assets and deferrals are scheduled and posted for you.', [
    { h: 'Prepaid expenses', p: 'Annual software and insurance payments are amortized across the periods they cover.' },
    { h: 'Fixed assets', p: 'Capitalize purchases and depreciate them on a schedule you control.' },
    { h: 'Review before posting', p: 'Every proposed entry shows its source transaction, schedule and impact.' }]),
  'revenue-recognition': P('Cash and accrual revenue, automated', 'Revenue Recognition', 'Recognize subscription and project revenue as it is earned.', [
    { h: 'Subscription revenue', p: 'Stripe subscriptions create deferred revenue and release it monthly.' },
    { h: 'Both views, one ledger', p: 'Switch between cash and accrual reporting without rebuilding anything.', bullets: ['Deferred revenue schedules', 'MRR and ARR reporting', 'Audit-ready support'] }]),
  'accuracy-ai': P('Accuracy you can audit', 'Accuracy AI', 'Every AI decision comes with a confidence score, a reason and a reversible audit trail.', [
    { h: 'Confidence on every call', p: 'Low-confidence categorizations are routed to you instead of being posted silently.' },
    { h: 'Explain and undo', p: 'Open any entry to see why it was categorized that way, then correct it in one click.' },
    { h: 'Learns your books', p: 'Corrections improve future suggestions for the same vendors.' }]),
  invoicing: P('Send, track and reconcile invoices', 'Invoicing', 'Create invoices, follow their status and match payments automatically.', [
    { h: 'Create and track', p: 'Draft, send and mark invoices paid, with overdue detection by due date.' },
    { h: 'Reconcile payments', p: 'Incoming deposits are matched to open invoices for your review.' }]),
  services: P('Accounting services on top of your platform', 'Accounting Services', 'Expert Reviewed, Full Service and project work, all running on your live books.', [
    { h: 'Expert Reviewed', p: 'A bookkeeper reviews the AI’s work and closes your books monthly. For straightforward businesses up to $10K in monthly expenses.' },
    { h: 'Full Service', p: 'A named bookkeeper runs your full close with accruals, prepaids and financial statements.' },
    { h: 'Projects', p: 'Migration, catch-up bookkeeping, R&D studies and tax filing.', bullets: ['Migration from $149 per system', 'Catch-up from $300 per month of books', 'Tax filing from $1,250 per year'] }]),
  startups: P('Know your numbers every day', 'AutoLedger for Startups', 'Investor-ready books from pre-seed to Series B.', [
    { h: 'Runway, always current', p: 'Cash, burn and runway update as transactions arrive.' },
    { h: 'Board and diligence ready', p: 'Share clean statements with investors any time.' }]),
  'small-business': P('Real-time, accurate books', 'AutoLedger for SMBs', 'Replace spreadsheets and month-end scrambles.', [
    { h: 'Less admin, more business', p: 'Automatic categorization and reconciliation cut bookkeeping to minutes.' },
    { h: 'Bring your accountant', p: 'Invite them in or find one through our network.' }]),
  'accounting-partners': P('AI Close for accounting firms', 'Accounting Partners', 'Close across every client with an exception-first workflow.', [
    { h: 'Multi-client close', p: 'See every client’s close status in one view.' },
    { h: 'Partner program', p: 'Earn rewards for the clients you bring onto AutoLedger.' }]),
  'quickbooks-alternative': P('The QuickBooks alternative built for AI', 'QuickBooks Alternative', 'Do the same accounting with a fraction of the manual work.', [
    { h: 'Why teams switch', p: 'Automatic categorization, real-time insights and an AI suite included in every plan.' },
    { h: 'Easy to move', p: 'Import your history and keep balances intact.' }]),
  'quickbooks-migration': P('Move from QuickBooks without the baggage', 'QuickBooks Migration', 'Self-guided import or a done-for-you migration.', [
    { h: 'Self-guided', p: 'Upload your exports and map accounts in minutes.' },
    { h: 'Done for you', p: 'We migrate your history and confirm balances match, from $149 per system.' }]),
  about: P('Accounting that keeps up with your business', 'About AutoLedger', 'We build AI-native accounting so founders spend time on the business, not the books.', [
    { h: 'Our mission', p: 'Make accurate, current financials the default for every growing company.' },
    { h: 'How we work', p: 'AI prepares, people approve. Every automated action is explainable and reversible.' }]),
  security: P('Your financial data, protected', 'Security', 'Data is isolated per account with row-level security and encrypted in transit and at rest.', [
    { h: 'Access controls', p: 'Every record is scoped to its owner with database-enforced policies.' },
    { h: 'AI safeguards', p: 'AI never edits your books without approval, and credentials never reach the browser.' }]),
  help: P('Help center', 'Support', 'Guides for setup, imports, AI credits and billing.', [
    { h: 'Getting started', p: 'Sign up, add an account, import a CSV and let AI categorize it.' },
    { h: 'Importing transactions', p: 'Upload a CSV with date, description and amount columns from Transactions.' },
    { h: 'AI credits', p: 'Each AI action uses credits. View usage and limits under Billing.' }]),
  'customer-stories': P('Customer stories', 'Customers', 'How growing companies run their finance on AutoLedger.', [{ h: 'Real results', p: 'Teams report faster closes, cleaner books and clearer cash visibility.' }]),
  blog: P('Blog & news', 'Resources', 'Guides for founders on accounting, taxes and finance.', [
    { h: 'Accounting essentials for founders', p: 'Cash vs accrual, chart of accounts and what investors expect to see.' },
    { h: 'Fundraising readiness', p: 'Build a data room and financial story that survives diligence.' },
    { h: 'Tax season guide', p: 'Plan estimated taxes, R&D credits and filings with clean books.' }]),
  'legal/privacy': P('Privacy policy', 'Legal', 'How AutoLedger handles personal and financial data.', [{ h: 'Data we collect', p: 'Account details and the financial data you import. We do not sell personal data.' }, { h: 'Your rights', p: 'You can export or delete your data at any time by contacting support.' }]),
  'legal/terms': P('Platform terms and conditions', 'Legal', 'Terms governing use of the AutoLedger platform.', [{ h: 'Use of the service', p: 'You are responsible for the accuracy of data you import and for reviewing AI suggestions.' }]),
  'legal/services-terms': P('Services terms and conditions', 'Legal', 'Terms governing accounting services.', [{ h: 'Scope', p: 'Services are scoped per engagement and run on an active subscription.' }]),
};

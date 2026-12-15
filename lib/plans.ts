export type PlanKey = 'starter' | 'core' | 'complete';
export const PLANS: { key: PlanKey; name: string; tag: string; price: number; credits: string; creditLimit: number; seats: string; popular?: boolean; link: string; includes: string[]; lead: string }[] = [
  { key: 'starter', name: 'Starter', tag: 'Your first books', price: 47, credits: '25 lifetime AI credits', creditLimit: 25, seats: '1', link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || '', lead: 'Starter includes:',
    includes: ['85–90% of transactions auto-categorized', 'Auto-drafted financial statements', 'Cash & accrual books', 'Connect Claude, ChatGPT & more via MCP', 'Unlimited bank connections', '1-click tax report', 'CPA-approved chart of accounts templates'] },
  { key: 'core', name: 'Core', tag: 'Your spreadsheet replacement', price: 57, credits: '25 lifetime AI credits', creditLimit: 25, seats: '5', link: process.env.NEXT_PUBLIC_STRIPE_LINK_CORE || '', lead: 'Everything in Starter, plus',
    includes: ['Insights: cash, burn, runway & margin', 'Spend tracking and insights', 'Revenue tracking and insights', 'Variance analysis', 'Multi-entity (via integration)', 'Advanced reporting', 'Custom chart of accounts'] },
  { key: 'complete', name: 'Complete', tag: 'Your business upgrade', price: 97, credits: '100 AI credits / month', creditLimit: 100, seats: 'Unlimited', popular: true, link: process.env.NEXT_PUBLIC_STRIPE_LINK_COMPLETE || '', lead: 'Everything in Core, plus',
    includes: ['AI accuracy review', 'AI reconciliations', 'AI insights and analysis', 'Enhanced categorization', 'Categorize from your inbox', 'Classes, departments and projects', 'Revenue recognition', 'Priority support'] },
];
export const TRIAL_CREDITS = 25;
export const creditLimitFor = (plan: string) => PLANS.find((p) => p.key === plan)?.creditLimit ?? TRIAL_CREDITS;

export const NAV = [
  { label: 'Product', cols: [
    { title: 'Product', items: [
      { href: '/services', t: 'Accounting Services', d: 'Expert Reviewed, Full Service and tax' },
      { href: '/ai-suite', t: 'AI Suite', d: 'AI chat, AI cowork and AI close' },
      { href: '/api-mcp', t: 'API / MCP', d: 'Build on our agent-native architecture' },
      { href: '/integrations', t: 'Integrations', d: 'Stripe, Mercury, Ramp, Brex, Gusto & more' },
      { href: '/accrual-automation', t: 'Accrual Automation', d: 'Prepaids, fixed assets and more' },
      { href: '/revenue-recognition', t: 'Revenue Recognition', d: 'Cash and accrual revenue, automated' },
      { href: '/accuracy-ai', t: 'Accuracy AI', d: 'Accuracy you can audit' },
    ] },
  ] },
  { label: 'Companies', cols: [{ title: 'Companies', items: [
    { href: '/startups', t: 'AutoLedger for Startups', d: 'Know your numbers every day' },
    { href: '/small-business', t: 'AutoLedger for SMBs', d: 'Real-time, accurate books' },
    { href: '/accounting-partners', t: 'Accounting Partners', d: 'AI Close for firms' },
  ] }] },
  { label: 'QuickBooks Alternative', href: '/quickbooks-alternative' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Resources', cols: [{ title: 'Resources', items: [
    { href: '/blog', t: 'Blog & news', d: 'Guides and product updates' },
    { href: '/customer-stories', t: 'Customer stories', d: 'How teams run on AutoLedger' },
    { href: '/time-savings-calculator', t: 'Time saving calculator', d: 'Estimate hours you get back' },
    { href: '/help', t: 'Help center', d: 'Answers and setup guides' },
    { href: '/contact', t: 'Contact support', d: 'Talk with our team' },
    { href: '/security', t: 'Security', d: 'How we protect your data' },
  ] }] },
] as const;
export const FOOTER = [
  { title: 'Product', links: [['Accounting Services', '/services'], ['AI Suite', '/ai-suite'], ['API / MCP', '/api-mcp'], ['Accrual Automation', '/accrual-automation'], ['Invoicing', '/invoicing'], ['Integrations', '/integrations'], ['Revenue Recognition', '/revenue-recognition'], ['Accuracy AI', '/accuracy-ai']] },
  { title: 'Companies', links: [['For Startups', '/startups'], ['For SMBs', '/small-business'], ['Accounting Partners', '/accounting-partners']] },
  { title: 'Resources', links: [['QuickBooks alternative', '/quickbooks-alternative'], ['QuickBooks migration', '/quickbooks-migration'], ['Blog & news', '/blog'], ['Customer stories', '/customer-stories'], ['Time saving calculator', '/time-savings-calculator']] },
  { title: 'Support', links: [['Find accounting services', '/services'], ['Help center', '/help'], ['Contact support', '/contact'], ['FAQs', '/pricing#faq']] },
  { title: 'Company', links: [['Pricing', '/pricing'], ['About AutoLedger', '/about'], ['Partner with us', '/contact'], ['Security', '/security']] },
] as const;

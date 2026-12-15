'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ArrowLeftRight, FileText, BarChart3, MessageSquare, Sparkles, FolderOpen, Plug, CreditCard, Settings } from 'lucide-react';
const ITEMS = [['/app', 'Overview', LayoutDashboard], ['/app/transactions', 'Transactions', ArrowLeftRight], ['/app/invoices', 'Invoices', FileText], ['/app/reports', 'Reports', BarChart3], ['/app/chat', 'AI Chat', MessageSquare], ['/app/cowork', 'AI Cowork', Sparkles], ['/app/documents', 'Documents', FolderOpen], ['/app/integrations', 'Integrations', Plug], ['/app/billing', 'Billing', CreditCard], ['/app/settings', 'Settings', Settings]] as const;
export function Nav() {
  const path = usePathname();
  return (
    <nav className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-3 md:block md:space-y-1 md:overflow-visible">
      {ITEMS.map(([h, l, I]) => { const on = h === '/app' ? path === h : path.startsWith(h); return (
        <Link key={h} href={h} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium transition ${on ? 'bg-violet-mist text-violet-deep' : 'text-ink/65 hover:bg-ink/5'}`}><I size={17} />{l}</Link>); })}
    </nav>
  );
}

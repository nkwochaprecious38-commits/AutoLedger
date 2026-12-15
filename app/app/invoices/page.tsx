import { PageHead } from '@/components/app/ui';
import { Invoices } from '@/components/app/Invoices';
export const metadata = { title: 'Invoices' };
export default function Page() { return (<><PageHead title="Invoices" sub="Create invoices and track their status." /><Invoices /></>); }

import { PageHead } from '@/components/app/ui';
import { Transactions } from '@/components/app/Transactions';
export const metadata = { title: 'Transactions' };
export default function Page() { return (<><PageHead title="Transactions" sub="Import, categorize and approve." /><Transactions /></>); }

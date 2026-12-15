import { PageHead } from '@/components/app/ui';
import { Documents } from '@/components/app/Documents';
export const metadata = { title: 'Documents' };
export default function Page() { return (<><PageHead title="Documents" sub="Receipts and statements." /><Documents /></>); }

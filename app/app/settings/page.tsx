import { PageHead } from '@/components/app/ui';
import { Settings } from '@/components/app/Settings';
export const metadata = { title: 'Settings' };
export default function Page() { return (<><PageHead title="Settings" sub="Profile, accounts and notifications." /><Settings /></>); }

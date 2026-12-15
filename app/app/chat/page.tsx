import { PageHead } from '@/components/app/ui';
import { Chat } from '@/components/app/Chat';
export const metadata = { title: 'AI Chat' };
export default function Page() { return (<><PageHead title="AI Chat" sub="Answers computed from your own books." /><Chat /></>); }

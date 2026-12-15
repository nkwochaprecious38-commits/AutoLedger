import Link from 'next/link';
import { Logo } from '@/components/Logo';
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (<div className="grid min-h-screen lg:grid-cols-2">
    <div className="flex flex-col px-6 py-8 md:px-14"><Link href="/"><Logo /></Link><div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-10">{children}</div></div>
    <div className="relative hidden overflow-hidden bg-violet-deep p-14 text-white lg:flex lg:flex-col lg:justify-end"><div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-violet/50 blur-3xl" /><div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-mint/20 blur-3xl" /><h2 className="h2 relative max-w-md">Accurate books. At AI speed.</h2><p className="relative mt-4 max-w-md text-white/70">Real-time cash, burn and runway with an AI suite that prepares the work and waits for your approval.</p></div>
  </div>);
}

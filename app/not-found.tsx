import Link from 'next/link';
export default function NotFound() { return <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-center"><h1 className="h1">404</h1><p className="lead">We couldn&apos;t find that page.</p><Link href="/" className="btn btn-primary">Back home</Link></div>; }

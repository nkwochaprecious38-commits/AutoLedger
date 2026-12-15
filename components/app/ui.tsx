export const PageHead = ({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) => (
  <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-[28px] font-semibold tracking-tight">{title}</h1>{sub && <p className="mt-1 text-ink/60">{sub}</p>}</div><div className="flex gap-2">{children}</div></div>
);
export const Stat = ({ label, value, note }: { label: string; value: string; note?: string }) => (
  <div className="card p-5"><div className="text-[13px] text-ink/55">{label}</div><div className="mt-1 text-[28px] font-semibold tracking-tight">{value}</div>{note && <div className="mt-1 text-xs text-ink/50">{note}</div>}</div>
);
export const Empty = ({ children }: { children: React.ReactNode }) => <div className="rounded-2xl border border-dashed border-ink/20 p-10 text-center text-ink/55">{children}</div>;

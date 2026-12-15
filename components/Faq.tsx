'use client';
import { useState } from 'react';
import { Plus } from 'lucide-react';
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [o, setO] = useState<number | null>(0);
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((f, i) => (
        <div key={f.q}>
          <button onClick={() => setO(o === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-5 text-left text-[18px] font-medium">
            {f.q}<Plus size={20} className={`shrink-0 text-violet transition ${o === i ? 'rotate-45' : ''}`} />
          </button>
          <div className={`grid transition-all duration-300 ${o === i ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'}`}>
            <p className="overflow-hidden text-[16px] leading-relaxed text-ink/70">{f.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

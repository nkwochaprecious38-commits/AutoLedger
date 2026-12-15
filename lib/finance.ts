// Deterministic finance calculations. No AI is used for arithmetic.
export type Tx = { id: string; date: string; description: string; amount: number; category: string | null; status: string };
export function summarize(txs: Tx[], cash: number) {
  const months = new Map<string, { revenue: number; expense: number }>();
  for (const t of txs) {
    const k = t.date.slice(0, 7);
    const m = months.get(k) ?? { revenue: 0, expense: 0 };
    if (t.amount >= 0) m.revenue += t.amount; else m.expense += -t.amount;
    months.set(k, m);
  }
  const keys = [...months.keys()].sort();
  const series = keys.map((k) => ({ month: k, ...months.get(k)!, net: months.get(k)!.revenue - months.get(k)!.expense }));
  const last3 = series.slice(-3);
  const burn = last3.length ? last3.reduce((s, m) => s + Math.max(0, m.expense - m.revenue), 0) / last3.length : 0;
  const runway = burn > 0 ? cash / burn : null;
  const totals = series.reduce((a, m) => ({ revenue: a.revenue + m.revenue, expense: a.expense + m.expense }), { revenue: 0, expense: 0 });
  const margin = totals.revenue > 0 ? (totals.revenue - totals.expense) / totals.revenue : null;
  return { series, burn, runway, totals, margin };
}
export function byCategory(txs: Tx[]) {
  const m = new Map<string, number>();
  for (const t of txs) { const k = t.category || 'Uncategorized'; m.set(k, (m.get(k) || 0) + t.amount); }
  return [...m.entries()].map(([name, total]) => ({ name, total })).sort((a, b) => a.total - b.total);
}
// Recurring-charge detection: same normalized merchant, >=2 months, similar amount.
export function detectSubscriptions(txs: Tx[]) {
  const norm = (d: string) => d.toLowerCase().replace(/[0-9#*]+/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
  const g = new Map<string, Tx[]>();
  for (const t of txs.filter((t) => t.amount < 0)) { const k = norm(t.description); g.set(k, [...(g.get(k) || []), t]); }
  const out: { merchant: string; monthly: number; months: number; lastDate: string }[] = [];
  for (const [k, list] of g) {
    const months = new Set(list.map((t) => t.date.slice(0, 7)));
    if (months.size < 2) continue;
    const amts = list.map((t) => -t.amount); const avg = amts.reduce((a, b) => a + b, 0) / amts.length;
    if (amts.every((a) => Math.abs(a - avg) / avg < 0.15)) out.push({ merchant: list[0].description, monthly: avg, months: months.size, lastDate: list.map((t) => t.date).sort().pop()! });
  }
  return out.sort((a, b) => b.monthly - a.monthly);
}
export function parseCsv(text: string) {
  const rows: string[][] = []; let cur = ''; let row: string[] = []; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); cur = ''; if (row.some((x) => x.trim())) rows.push(row); row = []; }
    else cur += c;
  }
  row.push(cur); if (row.some((x) => x.trim())) rows.push(row);
  if (rows.length < 2) return [];
  const h = rows[0].map((x) => x.trim().toLowerCase());
  const di = h.findIndex((x) => x.includes('date')), ni = h.findIndex((x) => /desc|memo|name|payee/.test(x));
  let ai = h.findIndex((x) => /^amount/.test(x)); const debit = h.findIndex((x) => /debit|withdraw/.test(x)), credit = h.findIndex((x) => /credit|deposit/.test(x));
  const out: { date: string; description: string; amount: number }[] = [];
  for (const r of rows.slice(1)) {
    const d = new Date(r[di]); if (isNaN(+d)) continue;
    const num = (s?: string) => parseFloat((s || '').replace(/[$,()\s]/g, '')) * (/\(.*\)/.test(s || '') ? -1 : 1);
    let amount = ai >= 0 ? num(r[ai]) : (credit >= 0 ? num(r[credit]) || 0 : 0) - (debit >= 0 ? Math.abs(num(r[debit]) || 0) : 0);
    if (!isFinite(amount) || amount === 0) continue;
    out.push({ date: d.toISOString().slice(0, 10), description: (r[ni >= 0 ? ni : 1] || '').trim().slice(0, 200), amount });
  }
  return out;
}

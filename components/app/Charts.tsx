'use client';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
export function CashChart({ data }: { data: { month: string; revenue: number; expense: number }[] }) {
  return (<div className="h-72"><ResponsiveContainer><BarChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#0a0b0b14" /><XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} /><YAxis tickLine={false} axisLine={false} fontSize={12} tickFormatter={(v) => '$' + (v / 1000) + 'k'} /><Tooltip formatter={(v) => '$' + Number(v).toLocaleString()} /><Legend /><Bar dataKey="revenue" name="Money in" fill="#8a4ef4" radius={[6, 6, 0, 0]} /><Bar dataKey="expense" name="Money out" fill="#51faaa" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div>);
}

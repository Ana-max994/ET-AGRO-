"use client";
import { useEffect, useState } from 'react';

export type Listing = {
  id: string;
  name: string;
  price: string;
  phone: string;
};

export default function MarketPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [form, setForm] = useState({ name: '', price: '', phone: '' });
  const [loading, setLoading] = useState(false);

  const load = async () => {
    const res = await fetch('/api/market');
    const data = await res.json();
    setListings(data.items ?? []);
  };

  useEffect(() => { load(); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/market', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setForm({ name: '', price: '', phone: '' });
    await load();
    setLoading(false);
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <h2 className="mb-2 text-xl font-semibold">ዕቃ ይጨምሩ</h2>
        <form onSubmit={submit} className="grid gap-3">
          <input required className="rounded border border-emerald-800/50 bg-transparent p-2" placeholder="ምርት (ለምሳሌ፦ ስንዴ)" value={form.name} onChange={(e)=>setForm({ ...form, name: e.target.value })} />
          <input required className="rounded border border-emerald-800/50 bg-transparent p-2" placeholder="ዋጋ (ETB)" value={form.price} onChange={(e)=>setForm({ ...form, price: e.target.value })} />
          <input required className="rounded border border-emerald-800/50 bg-transparent p-2" placeholder="ስልክ ቁጥር" value={form.phone} onChange={(e)=>setForm({ ...form, phone: e.target.value })} />
          <button disabled={loading} className="rounded bg-primary px-4 py-2 text-primary-fg disabled:opacity-50">{loading ? 'በመስራት ላይ...' : 'መለጠፍ'}</button>
        </form>
      </div>
      <div>
        <h2 className="mb-2 text-xl font-semibold">ገበያ</h2>
        <div className="grid gap-3">
          {listings.map((l) => (
            <div key={l.id} className="rounded border border-emerald-800/50 p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{l.name}</p>
                  <p className="text-sm opacity-75">ETB {l.price}</p>
                </div>
                <a className="text-emerald-300 underline" href={`tel:${l.phone}`}>{l.phone}</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

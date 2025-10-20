"use client";
import { useState } from 'react';

export default function DetectPage() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    setResult("");
    const form = new FormData();
    form.append('image', file);
    const res = await fetch('/api/detect', { method: 'POST', body: form });
    const data = await res.json();
    setResult(data.message ?? '');
    setLoading(false);
  };

  return (
    <div className="max-w-xl">
      <h1 className="mb-4 text-2xl font-bold">የበሽታ መለያያ</h1>
      <form onSubmit={onSubmit} className="grid gap-3">
        <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        <button disabled={!file || loading} className="rounded bg-primary px-4 py-2 text-primary-fg disabled:opacity-50">
          {loading ? 'በመስራት ላይ...' : 'መለያያ ጀምር'}
        </button>
      </form>
      {result && (
        <div className="mt-4 rounded border border-emerald-800/50 p-4">
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}

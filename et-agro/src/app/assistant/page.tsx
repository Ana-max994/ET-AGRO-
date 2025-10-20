"use client";
import { useEffect, useRef, useState } from 'react';

export default function AssistantPage() {
  const [answer, setAnswer] = useState<string>("");
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (!SpeechRecognition) return;
    const rec = new SpeechRecognition();
    rec.lang = 'am-ET';
    rec.continuous = false;
    rec.interimResults = false;
    rec.onresult = async (e: any) => {
      const transcript = e.results[0][0].transcript;
      const res = await fetch('/api/assistant', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: transcript }) });
      const data = await res.json();
      setAnswer(data.answer ?? '');
      const utter = new SpeechSynthesisUtterance(data.answer ?? '');
      utter.lang = 'am-ET';
      window.speechSynthesis.speak(utter);
      setListening(false);
    };
    rec.onend = () => setListening(false);
    recognitionRef.current = rec as any;
  }, []);

  const start = () => {
    recognitionRef.current?.start();
    setListening(true);
    setAnswer("");
  };

  return (
    <div className="max-w-xl">
      <h1 className="mb-4 text-2xl font-bold">አጋዥ ኤ.አይ.</h1>
      <button onClick={start} disabled={!recognitionRef.current || listening} className="rounded bg-primary px-4 py-2 text-primary-fg disabled:opacity-50">
        {listening ? 'በመስማት ላይ...' : 'ጥያቄ በድምፅ ይጠይቁ'}
      </button>
      {answer && (
        <div className="mt-4 rounded border border-emerald-800/50 p-4 whitespace-pre-wrap">
          {answer}
        </div>
      )}
    </div>
  );
}

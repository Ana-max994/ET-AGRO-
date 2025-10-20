import Image from 'next/image'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="grid gap-10">
      <section className="relative overflow-hidden rounded-2xl border border-emerald-800/50 bg-emerald-900/10">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1543255006-0c4a0dac6ef6?q=80&w=2070&auto=format&fit=crop"
            alt="Ethiopian highlands"
            fill
            className="object-cover opacity-40"
            priority
          />
        </div>
        <div className="relative p-10 md:p-16">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight md:text-5xl">ET-AGRO</h1>
          <p className="mb-6 max-w-2xl text-emerald-100">
            የኢትዮጵያ ገበሬዎችን በኤ.አይ. መርዳት — የእርሻ በሽታ መለያያ፣ አፈር ምክር፣ አየር ንብረት፣ ገበያ እና የግል አጋዥ አገልግሎት።
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/detect" className="rounded bg-primary px-4 py-2 font-semibold text-primary-fg">የበሽታ መለያያ</Link>
            <Link href="/soil" className="rounded border border-primary px-4 py-2">አፈር ምክር</Link>
            <Link href="/market" className="rounded border border-primary px-4 py-2">ገበያ</Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { href: '/detect', title: 'የበሽታ መለያያ', desc: 'የተክል ምስል ይክሉ እና ችግኝ ይወቁ' },
          { href: '/soil', title: 'አፈር ምክር', desc: 'አፈር አይነት ይለዩ እና ምርጥ ተክል ይመክሩ' },
          { href: '/weather', title: 'አየር ንብረት', desc: 'ዛሬ እና ሳምንታዊ አየር ሁኔታ' },
          { href: '/assistant', title: 'አጋዥ ኤ.አይ.', desc: 'በድምጽ ጠይቁ እና መልስ ያግኙ' },
        ].map((c) => (
          <Link key={c.href} href={c.href} className="rounded-xl border border-emerald-800/50 p-4 hover:border-emerald-500/60">
            <h3 className="mb-1 font-semibold">{c.title}</h3>
            <p className="text-sm opacity-80">{c.desc}</p>
          </Link>
        ))}
      </section>
    </div>
  )
}

import Link from "next/link";
import { tours } from "@/lib/data";

export default function SafarisPage() {
  return (
    <main className="pt-20">
      <section className="bg-[#F3EBDD] px-5 py-16 lg:px-8"><div className="mx-auto max-w-7xl"><p className="text-xs font-bold tracking-[0.2em] text-[#1F4D36]">CURATED JOURNEYS</p><h1 className="mt-3 font-serif text-5xl font-bold">Safari & Tour Packages</h1></div></section>
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <p className="mb-6 text-xs font-bold uppercase tracking-wider text-[#777]">Sample package data</p>
        <div className="mb-8 flex flex-wrap gap-3 text-sm"><span className="rounded-full bg-[#1F4D36] px-4 py-2 text-white">All</span><span className="rounded-full border px-4 py-2">Wildlife safari</span><span className="rounded-full border px-4 py-2">Kilimanjaro</span><span className="rounded-full border px-4 py-2">Zanzibar</span><span className="rounded-full border px-4 py-2">Day trips</span></div>
        <div className="grid gap-6 md:grid-cols-2">{tours.map(t => (
          <Link key={t.slug} href={`/safaris/${t.slug}`} className="group overflow-hidden rounded-sm border border-black/10"><div className="h-72 bg-cover bg-center" style={{backgroundImage:`url('${t.image}')`}}/><div className="p-6"><p className="text-xs font-bold text-[#1F4D36]">{t.category} · {t.duration}</p><h2 className="mt-2 font-serif text-3xl font-bold">{t.title}</h2><p className="mt-3 text-sm leading-6 text-[#666]">{t.summary}</p><div className="mt-5 flex justify-between text-sm"><span className="font-bold">{t.price}</span><span className="font-bold text-[#1F4D36]">View package →</span></div></div></Link>
        ))}</div>
      </section>
    </main>
  );
}

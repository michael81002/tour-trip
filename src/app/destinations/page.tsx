import Link from "next/link";
import { destinations } from "@/lib/data";

export default function DestinationsPage() {
  return (
    <main className="pt-20">
      <section className="bg-[#F3EBDD] px-5 py-16 lg:px-8"><div className="mx-auto max-w-7xl"><p className="text-xs font-bold tracking-[0.2em] text-[#1F4D36]">DESTINATION GUIDE</p><h1 className="mt-3 font-serif text-5xl font-bold">Explore Tanzania</h1></div></section>
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <p className="mb-6 text-xs font-bold uppercase tracking-wider text-[#777]">Sample destination data and imagery</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{destinations.map(d => (
          <Link href={`/destinations/${d.slug}`} key={d.slug} className="group overflow-hidden rounded-sm border border-black/10">
            <div className="h-64 bg-cover bg-center transition duration-500 group-hover:scale-[1.02]" style={{backgroundImage:`url('${d.image}')`}} />
            <div className="p-6"><p className="text-xs font-bold text-[#1F4D36]">{d.region}</p><h2 className="mt-2 font-serif text-3xl font-bold">{d.name}</h2><p className="mt-3 text-sm leading-6 text-[#666]">{d.summary}</p></div>
          </Link>
        ))}</div>
      </section>
    </main>
  );
}

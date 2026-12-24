import Link from "next/link";
import { tours } from "@/lib/data";

export default function KilimanjaroPage() {
  const climb = tours.find(t => t.slug === "kilimanjaro-machame")!;
  return (
    <main className="pt-20">
      <section className="relative min-h-[560px] bg-cover bg-center text-white" style={{backgroundImage:"linear-gradient(90deg, rgba(20,43,31,.82), rgba(20,43,31,.1)), url('https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=1800&q=88)"}}><div className="absolute bottom-0 left-1/2 w-full max-w-7xl -translate-x-1/2 px-5 pb-12 lg:px-8"><p className="text-xs font-bold tracking-[0.2em] text-[#E5C878]">KILIMANJARO, TANZANIA</p><h1 className="mt-3 font-serif text-6xl font-bold">Climb Africa&apos;s highest mountain</h1></div></section>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-3 lg:px-8"><div><h2 className="font-serif text-3xl font-bold">Route</h2><p className="mt-3 text-[#666]">Machame — 7 days</p></div><div><h2 className="font-serif text-3xl font-bold">Difficulty</h2><p className="mt-3 text-[#666]">Challenging; prior hiking experience recommended</p></div><div><h2 className="font-serif text-3xl font-bold">Acclimatisation</h2><p className="mt-3 text-[#666]">The itinerary follows a gradual ascent with summit preparation.</p></div></section>
      <section className="bg-[#F3EBDD] py-16"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="rounded-sm bg-white p-8"><p className="text-xs font-bold text-[#C99A3B]">FEATURED CLIMB</p><h2 className="mt-3 font-serif text-4xl font-bold">{climb.title}</h2><p className="mt-4 max-w-2xl text-[#666]">{climb.summary}</p><Link href={`/safaris/${climb.slug}`} className="mt-6 inline-block rounded-sm bg-[#1F4D36] px-6 py-4 text-xs font-bold text-white">VIEW CLIMB</Link></div></div></section>
    </main>
  );
}

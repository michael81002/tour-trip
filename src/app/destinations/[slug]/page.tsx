import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations } from "@/lib/data";

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);
  return { title: destination?.name ?? "Destination", description: destination?.summary };
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);
  if (!destination) notFound();
  return (
    <main className="pt-20">
      <section className="relative min-h-[520px] bg-cover bg-center text-white" style={{backgroundImage:`linear-gradient(90deg, rgba(20,43,31,.75), rgba(20,43,31,.05)), url('${destination.image}')`}}>
        <div className="absolute bottom-0 left-1/2 w-full max-w-7xl -translate-x-1/2 px-5 pb-12 lg:px-8"><p className="text-xs font-bold tracking-[0.2em] text-[#E5C878]">{destination.region}</p><h1 className="mt-3 font-serif text-6xl font-bold">{destination.name}</h1></div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_340px] lg:px-8">
        <div><h2 className="font-serif text-4xl font-bold">Discover {destination.name}</h2><p className="mt-6 text-lg leading-8 text-[#555]">{destination.description}</p>
          <h3 className="mt-10 text-xl font-bold">Activities</h3><div className="mt-4 flex flex-wrap gap-3">{destination.activities.map(a => <span key={a} className="rounded-full bg-[#F3EBDD] px-4 py-2 text-sm">{a}</span>)}</div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3"><div className="rounded-sm bg-[#F7F7F4] p-5"><p className="text-xs font-bold text-[#777]">BEST TIME</p><p className="mt-2 font-bold">{destination.bestTime}</p></div><div className="rounded-sm bg-[#F7F7F4] p-5"><p className="text-xs font-bold text-[#777]">DURATION</p><p className="mt-2 font-bold">{destination.duration}</p></div><div className="rounded-sm bg-[#F7F7F4] p-5"><p className="text-xs font-bold text-[#777]">PRICING</p><p className="mt-2 font-bold">{destination.price}</p></div></div>
        </div>
        <aside className="h-fit rounded-sm bg-[#1F4D36] p-7 text-white"><h2 className="font-serif text-3xl font-bold">Plan a visit</h2><p className="mt-4 text-sm leading-6 text-white/75">Tell us your dates, travellers and interests for a personalised proposal.</p><Link href="/booking" className="mt-7 block rounded-sm bg-[#C99A3B] px-5 py-4 text-center text-xs font-bold text-[#222]">REQUEST A TRIP</Link></aside>
      </section>
    </main>
  );
}

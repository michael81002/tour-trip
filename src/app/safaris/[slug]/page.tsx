import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tours } from "@/lib/data";

export function generateStaticParams() {
  return tours.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tour = tours.find((item) => item.slug === slug);
  return { title: tour?.title ?? "Tour package", description: tour?.summary };
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = tours.find((item) => item.slug === slug);
  if (!tour) notFound();
  return (
    <main className="pt-20">
      <section className="relative min-h-[520px] bg-cover bg-center text-white" style={{backgroundImage:`linear-gradient(90deg, rgba(20,43,31,.82), rgba(20,43,31,.08)), url('${tour.image}')`}}>
        <div className="absolute bottom-0 left-1/2 w-full max-w-7xl -translate-x-1/2 px-5 pb-12 lg:px-8"><p className="text-xs font-bold tracking-[0.2em] text-[#E5C878]">{tour.category} · {tour.duration}</p><h1 className="mt-3 max-w-4xl font-serif text-6xl font-bold">{tour.title}</h1></div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_340px] lg:px-8">
        <div><p className="text-lg leading-8 text-[#555]">{tour.summary}</p><h2 className="mt-10 font-serif text-4xl font-bold">Day-by-day itinerary</h2><div className="mt-6">{tour.itinerary.map((item, index) => <div key={item.day} className="grid gap-4 border-t border-black/10 py-6 sm:grid-cols-[110px_1fr]"><p className="text-sm font-bold text-[#1F4D36]">{item.day}</p><div><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-[#666]">{item.description}</p></div></div>)}</div></div>
        <aside className="h-fit rounded-sm bg-[#F3EBDD] p-7"><p className="text-xs font-bold text-[#777]">FROM / PERSON</p><p className="mt-2 font-serif text-3xl font-bold">{tour.price}</p><hr className="my-6 border-black/10"/><p className="text-sm"><strong>Destinations:</strong> {tour.destinations.join(", ")}</p><p className="mt-3 text-sm"><strong>Duration:</strong> {tour.duration}</p><Link href={`/booking?tour=${tour.slug}`} className="mt-7 block rounded-sm bg-[#1F4D36] px-5 py-4 text-center text-xs font-bold text-white">REQUEST THIS TOUR</Link></aside>
      </section>
    </main>
  );
}

import Link from "next/link";
import { destinations, tours } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <section className="relative flex min-h-[680px] items-end overflow-hidden bg-[#173726] text-white">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "linear-gradient(90deg, rgba(20,43,31,.82), rgba(20,43,31,.15)), url('https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=90')" }} />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-32 lg:px-8 lg:pb-20">
          <p className="mb-5 text-xs font-bold tracking-[0.28em] text-[#E5C878]">TANZANIA, EAST AFRICA</p>
          <h1 className="font-serif max-w-3xl text-5xl leading-[1.05] font-bold sm:text-6xl lg:text-7xl">DISCOVER THE MAGIC OF TANZANIA</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">From unforgettable African safaris to breathtaking mountain adventures and tropical island escapes, experience Tanzania with a trusted local tour company.</p>
          <form action="/safaris" className="mt-9 grid max-w-5xl gap-3 rounded-sm bg-white p-3 text-[#222] sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_.8fr_1fr_auto]">
            <label className="px-3 py-2 text-xs font-bold text-[#5c5c5c]">DESTINATION
              <select name="destination" className="mt-1 block w-full border-0 bg-transparent text-sm text-[#222] outline-none"><option value="">All destinations</option>{destinations.map(d => <option key={d.slug}>{d.name}</option>)}</select>
            </label>
            <label className="px-3 py-2 text-xs font-bold text-[#5c5c5c]">TRAVEL DATE
              <input name="date" type="date" className="mt-1 block w-full border-0 bg-transparent text-sm outline-none" />
            </label>
            <label className="px-3 py-2 text-xs font-bold text-[#5c5c5c]">TRAVELLERS
              <select name="travellers" className="mt-1 block w-full border-0 bg-transparent text-sm outline-none"><option>2 travellers</option><option>1 traveller</option><option>3–6 travellers</option><option>7+ travellers</option></select>
            </label>
            <label className="px-3 py-2 text-xs font-bold text-[#5c5c5c]">CATEGORY
              <select name="category" className="mt-1 block w-full border-0 bg-transparent text-sm outline-none"><option value="">All tours</option><option>Safari</option><option>Kilimanjaro</option><option>Zanzibar</option></select>
            </label>
            <button className="rounded-sm bg-[#C99A3B] px-6 py-4 text-xs font-bold text-[#222]">EXPLORE TOURS</button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <p className="mb-6 text-xs font-bold uppercase tracking-wider text-[#777]">Sample destination data and imagery</p>
        <div className="flex items-end justify-between">
          <div><p className="text-xs font-bold tracking-[0.2em] text-[#1F4D36]">EXPLORE TANZANIA</p><h2 className="mt-3 font-serif text-4xl font-bold">Popular destinations</h2></div>
          <Link href="/destinations" className="hidden text-sm font-bold text-[#1F4D36] sm:block">View all destinations →</Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.slice(0, 6).map((d) => (
            <Link key={d.slug} href={`/destinations/${d.slug}`} className="group relative min-h-[360px] overflow-hidden rounded-sm">
              <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url('${d.image}')` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white"><p className="text-xs tracking-wider text-[#E5C878]">{d.region}</p><h3 className="mt-2 font-serif text-3xl font-bold">{d.name}</h3><p className="mt-2 text-sm text-white/80">{d.summary}</p></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#F3EBDD] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-xs font-bold tracking-[0.2em] text-[#1F4D36]">TRAVEL YOUR WAY</p>
          <h2 className="mt-3 font-serif text-4xl font-bold">Featured experiences</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {tours.map((tour) => (
              <Link key={tour.slug} href={`/safaris/${tour.slug}`} className="group overflow-hidden rounded-sm bg-white shadow-sm">
                <div className="h-56 bg-cover bg-center transition duration-500 group-hover:scale-[1.02]" style={{ backgroundImage: `url('${tour.image}')` }} />
                <div className="p-5"><p className="text-xs font-bold text-[#1F4D36]">{tour.category} · {tour.duration}</p><h3 className="mt-3 font-serif text-2xl font-bold">{tour.title}</h3><p className="mt-3 text-sm leading-6 text-[#666]">{tour.summary}</p><span className="mt-5 block text-sm font-bold text-[#1F4D36]">View experience →</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-2 lg:px-8">
        <div className="min-h-[460px] rounded-sm bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=1400&q=85')" }} />
        <div className="flex flex-col justify-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#C99A3B]">MOUNTAIN ADVENTURES</p>
          <h2 className="mt-3 font-serif text-5xl font-bold">Conquer Kilimanjaro</h2>
          <p className="mt-6 leading-7 text-[#555]">Choose a route matched to your experience, schedule and acclimatisation needs. Every ascent requires careful planning, fitness preparation and experienced mountain guidance.</p>
          <Link href="/kilimanjaro" className="mt-8 w-fit rounded-sm bg-[#1F4D36] px-6 py-4 text-xs font-bold text-white">EXPLORE CLIMBS</Link>
        </div>
      </section>

      <section className="bg-[#1F4D36] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-[1fr_auto] lg:px-8">
          <div><p className="text-xs font-bold tracking-[0.2em] text-[#E5C878]">READY WHEN YOU ARE</p><h2 className="mt-3 font-serif text-4xl font-bold">Let us create your Tanzania journey</h2></div>
          <Link href="/booking" className="rounded-sm bg-[#C99A3B] px-7 py-4 text-center text-xs font-bold text-[#222]">PLAN MY TRIP</Link>
        </div>
      </section>
    </main>
  );
}

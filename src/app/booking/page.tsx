import Link from "next/link";

export default function BookingPage() {
  return (
    <main className="pt-20">
      <section className="bg-[#F3EBDD] px-5 py-14 lg:px-8"><div className="mx-auto max-w-3xl"><p className="text-xs font-bold tracking-[0.2em] text-[#1F4D36]">BOOKING REQUEST</p><h1 className="mt-3 font-serif text-5xl font-bold">Plan your journey</h1><p className="mt-4 text-[#666]">Submitting this form is a request only. It does not confirm a reservation.</p></div></section>
      <form className="mx-auto grid max-w-3xl gap-6 px-5 py-12 lg:px-0">
        <fieldset className="grid gap-5 sm:grid-cols-2"><legend className="mb-4 text-lg font-bold">1. Tour and date</legend><label className="text-sm font-bold">Tour or destination<select name="tour" className="mt-2 h-12 w-full rounded-sm border px-3"><option>Select a tour or destination</option><option>Classic Northern Safari</option><option>Machame Route Climb</option><option>Zanzibar Beach Escape</option><option>Materuni Day Experience</option></select></label><label className="text-sm font-bold">Preferred date<input name="date" type="date" className="mt-2 h-12 w-full rounded-sm border px-3"/></label></fieldset>
        <fieldset className="grid gap-5 sm:grid-cols-3"><legend className="mb-4 text-lg font-bold">2. Travellers</legend><label className="text-sm font-bold">Adults<input name="adults" type="number" min="1" defaultValue="2" className="mt-2 h-12 w-full rounded-sm border px-3"/></label><label className="text-sm font-bold">Children<input name="children" type="number" min="0" defaultValue="0" className="mt-2 h-12 w-full rounded-sm border px-3"/></label><label className="text-sm font-bold">Accommodation<select name="accommodation" className="mt-2 h-12 w-full rounded-sm border px-3"><option>Comfort</option><option>Mid-range</option><option>Luxury</option><option>Budget</option></select></label></fieldset>
        <fieldset className="grid gap-5 sm:grid-cols-2"><legend className="mb-4 text-lg font-bold">3. Contact details</legend><label className="text-sm font-bold">Full name<input name="name" required className="mt-2 h-12 w-full rounded-sm border px-3"/></label><label className="text-sm font-bold">Email<input name="email" type="email" required className="mt-2 h-12 w-full rounded-sm border px-3"/></label><label className="text-sm font-bold">WhatsApp / phone<input name="phone" required className="mt-2 h-12 w-full rounded-sm border px-3"/></label><label className="text-sm font-bold">Country<input name="country" required className="mt-2 h-12 w-full rounded-sm border px-3"/></label></fieldset>
        <label className="text-sm font-bold">Special requests<textarea name="requests" rows={4} className="mt-2 w-full rounded-sm border px-3 py-3"/></label>
        <label className="flex gap-3 text-sm"><input type="checkbox" required className="mt-1"/><span>I agree to the <Link href="/privacy" className="underline">privacy policy</Link> and understand this is not a confirmed reservation.</span></label>
        <button type="button" className="rounded-sm bg-[#1F4D36] px-6 py-4 text-sm font-bold text-white">SEND BOOKING REQUEST</button>
      </form>
    </main>
  );
}

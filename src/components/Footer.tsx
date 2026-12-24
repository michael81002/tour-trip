import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#173726] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="font-serif text-2xl font-bold">TANZANIA TOURISM</div>
          <p className="mt-4 max-w-xs text-sm leading-7 text-white/70">Discover Tanzania. Experience the Extraordinary.</p>
        </div>
        <div>
          <h2 className="text-sm font-bold tracking-wider">EXPLORE</h2>
          <div className="mt-4 grid gap-3 text-sm text-white/70">
            <Link href="/destinations">Destinations</Link>
            <Link href="/safaris">Safari packages</Link>
            <Link href="/kilimanjaro">Kilimanjaro</Link>
            <Link href="/zanzibar">Zanzibar</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold tracking-wider">CONTACT</h2>
          <div className="mt-4 grid gap-3 text-sm text-white/70">
            <span>[PLACEHOLDER] email</span>
            <span>[PLACEHOLDER] telephone</span>
            <span>[PLACEHOLDER] office address</span>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold tracking-wider">PLAN YOUR JOURNEY</h2>
          <Link href="/booking" className="mt-5 inline-block rounded-sm border border-[#C99A3B] px-5 py-3 text-xs font-bold text-[#C99A3B]">REQUEST A TRIP</Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-white/50 sm:flex-row sm:justify-between lg:px-8">
          <span>© 2026 Tanzania Tourism</span>
          <div className="flex gap-5"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
        </div>
      </div>
    </footer>
  );
}

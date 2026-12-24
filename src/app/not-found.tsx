import Link from "next/link";
export default function NotFound() {
  return <main className="grid min-h-[70vh] place-items-center bg-[#F3EBDD] px-5 pt-20 text-center"><div><p className="text-xs font-bold tracking-[0.2em] text-[#1F4D36]">404</p><h1 className="mt-3 font-serif text-5xl font-bold">This trail leads nowhere</h1><p className="mt-4 text-[#666]">The page may have moved, or the address may be incorrect.</p><Link href="/" className="mt-8 inline-block rounded-sm bg-[#1F4D36] px-6 py-4 text-xs font-bold text-white">RETURN HOME</Link></div></main>;
}

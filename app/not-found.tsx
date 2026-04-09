import Link from "next/link";

export const metadata = {
  title: "404 | BRAND",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#171717] flex flex-col font-sans uppercase antialiased">
      <header className="px-6 py-4 border-b border-[#8F928B]">
        <Link href="/" className="font-black text-2xl tracking-tighter mono">
          BRAND
        </Link>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <p className="mono text-[10px] font-bold tracking-[0.3em] text-[#45403B] mb-4">
          ERROR / 404
        </p>
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
          NOT FOUND
        </h1>
        <p className="text-xs normal-case text-[#171717]/60 max-w-xs mb-10">
          The page or product you are looking for does not exist or has been
          moved.
        </p>
        <Link
          href="/"
          className="bg-black text-white px-8 py-3 text-[11px] font-bold tracking-[0.2em] hover:bg-transparent hover:text-black border border-black transition-all"
        >
          RETURN HOME
        </Link>
      </main>
    </div>
  );
}

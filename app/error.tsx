"use client";

import Link from "next/link";
import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log to an error reporting service in production
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#171717] flex flex-col font-sans uppercase antialiased">
      <header className="px-6 py-4 border-b border-[#8F928B]">
        <Link href="/" className="font-black text-2xl tracking-tighter mono">
          BRAND
        </Link>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <p className="mono text-[10px] font-bold tracking-[0.3em] text-[#45403B] mb-4">
          SYSTEM / ERROR
        </p>
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
          SOMETHING
          <br />
          WENT WRONG
        </h1>
        <p className="text-xs normal-case text-[#171717]/60 max-w-xs mb-10">
          An unexpected error occurred. Try again or return to the homepage.
        </p>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={reset}
            className="bg-black text-white px-8 py-3 text-[11px] font-bold tracking-[0.2em] hover:bg-transparent hover:text-black border border-black transition-all"
          >
            TRY AGAIN
          </button>
          <Link
            href="/"
            className="px-8 py-3 text-[11px] font-bold tracking-[0.2em] border border-[#8F928B] hover:border-black transition-all"
          >
            RETURN HOME
          </Link>
        </div>
      </main>
    </div>
  );
}

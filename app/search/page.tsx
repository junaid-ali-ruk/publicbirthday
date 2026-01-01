'use client';

import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function SearchContent() {
  const searchParams = useSearchParams();
  const searchedName = searchParams.get('q') || 'Unknown';

  return (
    <div className="bg-white dark:bg-[#1e293b] rounded-2xl shadow-sm border border-[#e7f4f4] dark:border-[#2a3c3c] overflow-hidden p-8 flex flex-col items-center text-center">
      <div className="w-full max-w-[280px] aspect-square rounded-full bg-[#e7f4f4] dark:bg-[#253838] mb-8 relative overflow-hidden flex items-center justify-center group">
        <div className="absolute inset-0 z-0">
          <Image
            alt="Abstract colorful gradient"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCz1Y8D0IbTHDr5wiamnMSmpqUkqP8GjlOvOFmpiKB9hj7mGjpJfmkVCxguhn0z2eCRttAUnWXO-_CgE_cRQnGR2PVZGyADaYrxJgHeZOHHZTOB-W1SefFJplzCVjswIlAFc9tMsg2jawFDXvKgYucq96TCByt3mhg3JTuHz3L1H8aGsYKlIleDHYUUzAoo7KFbhIqUDpKBRlv1x4hooIWTZYeMBj-Ya-0xEIoKix11EjRWFEdq6fezalOrSfaYDaCJ23ZzQ821axNv"
            fill
            className="object-cover opacity-80"
          />
        </div>
        <div className="relative z-10 bg-white dark:bg-[#1e293b] p-6 rounded-2xl shadow-lg transform group-hover:scale-105 transition-transform duration-300">
          <span className="material-symbols-outlined text-primary text-6xl">person_search</span>
        </div>
      </div>
      <div className="space-y-3 mb-8 max-w-sm">
        <h1 className="text-2xl font-bold text-[#0d1c1c] dark:text-white tracking-tight">Whoops! No matches found.</h1>
        <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed">
          It looks like <span className="font-semibold text-[#0d1c1c] dark:text-white">&quot;{searchedName}&quot;</span> hasn&apos;t been added to our public registry yet. Why not start the timer for them?
        </p>
      </div>
      <div className="flex flex-col w-full gap-3 sm:max-w-xs">
        <Link href="/add" className="flex w-full items-center justify-center gap-2 rounded-lg h-12 px-6 bg-primary hover:bg-[#0be0e0] text-[#0d1c1c] text-sm font-bold transition-all transform active:scale-95 shadow-md shadow-primary/20 cursor-pointer">
          <span className="material-symbols-outlined text-lg">add_circle</span>
          <span>Register Birthday</span>
        </Link>
        <Link href="/" className="flex w-full items-center justify-center gap-2 rounded-lg h-12 px-6 bg-transparent hover:bg-slate-100 dark:hover:bg-[#253838] text-slate-600 dark:text-slate-300 text-sm font-bold transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-lg">refresh</span>
          <span>Search Again</span>
        </Link>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white min-h-screen flex flex-col overflow-x-hidden transition-colors duration-200">
      <Header />

      <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-lg mx-auto">
          <Suspense fallback={
            <div className="bg-white dark:bg-[#1e293b] rounded-2xl p-8 flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl animate-spin text-primary">progress_activity</span>
            </div>
          }>
            <SearchContent />
          </Suspense>
          <div className="mt-8 text-center px-4">
            <p className="text-xs text-slate-400 dark:text-slate-400 uppercase tracking-wider font-semibold mb-2">Did you know?</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              Usernames are case-insensitive, so you can search &quot;john&quot; or &quot;John&quot; to find the same person.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

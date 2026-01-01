'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { searchUser } from '../actions';

export function SearchForm() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleSearch = () => {
    if (searchTerm.trim()) {
      startTransition(async () => {
        const result = await searchUser(searchTerm.trim());
        if (result.success && result.data) {
          router.push(`/profile/${encodeURIComponent(result.data.username)}`);
        } else {
          router.push(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
        }
      });
    }
  };

  return (
    <div className="relative z-10 w-full max-w-lg mt-4">
      <label className="flex flex-col w-full">
        <div className="flex w-full items-center rounded-xl bg-white dark:bg-slate-800 shadow-lg p-1.5 focus-within:ring-2 focus-within:ring-primary transition-shadow">
          <div className="pl-4 pr-2 pt-2 text-slate-400 dark:text-slate-500">
            {isPending ? (
              <span className="material-symbols-outlined animate-spin">progress_activity</span>
            ) : (
              <span className="material-symbols-outlined">search</span>
            )}
          </div>
          <input
            className="flex-1 h-12 bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base outline-none"
            placeholder="Enter username"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            disabled={isPending}
          />
          <button
            onClick={handleSearch}
            disabled={isPending}
            className="h-10 px-6 rounded-lg bg-primary hover:bg-[#00dada] text-slate-900 font-bold text-sm transition-colors shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? 'Searching...' : 'Find Birthday'}
          </button>
        </div>
      </label>

    </div>
  );
}

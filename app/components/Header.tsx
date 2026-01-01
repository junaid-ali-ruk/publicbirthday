import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e7f4f4] dark:border-slate-800 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md">
      <div className="layout-container flex justify-center w-full">
        <div className="flex w-full max-w-[960px] items-center justify-between px-4 py-3 md:px-10">
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <span className="material-symbols-outlined text-primary text-3xl">cake</span>
            <h2 className="text-slate-900 dark:text-white text-lg font-bold tracking-tight">Public Birthday Finder</h2>
          </Link>
          <Link href="/add" className="flex items-center justify-center rounded-lg h-9 px-4 bg-primary/10 hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30 text-slate-900 dark:text-primary transition-colors text-sm font-bold cursor-pointer">
            <span className="truncate">Register My Birthday</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

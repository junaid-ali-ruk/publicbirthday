import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full border-t border-[#e7f4f4] dark:border-slate-800 bg-background-light dark:bg-background-dark py-10 px-4">
      <div className="layout-container flex justify-center w-full">
        <div className="flex flex-col items-center gap-6 max-w-[960px] w-full text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Link className="text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary text-sm font-medium transition-colors" href="#">Privacy Policy</Link>
            <Link className="text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary text-sm font-medium transition-colors" href="#">Terms of Service</Link>
            <Link className="text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary text-sm font-medium transition-colors" href="#">About Us</Link>
          </div>
          <p className="text-slate-400 dark:text-slate-600 text-sm">© 2026 Public Birthday Finder. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

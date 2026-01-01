import { getStats } from '../actions';

export async function Stats() {
  const { count } = await getStats();

  return (
    <div className="w-full px-4 md:px-10 flex justify-center -mt-8 mb-12 relative z-20">
      <div className="max-w-[960px] w-full">
        <div className="flex flex-wrap justify-center gap-4">
          <div className="flex flex-col items-center justify-center rounded-xl bg-white dark:bg-slate-800 p-6 shadow-md border border-slate-100 dark:border-slate-700 w-full sm:w-auto min-w-[200px]">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider">Birthdays Tracked</p>
            <p className="text-slate-900 dark:text-white text-3xl font-black mt-1">{count.toLocaleString()}</p>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl bg-white dark:bg-slate-800 p-6 shadow-md border border-slate-100 dark:border-slate-700 w-full sm:w-auto min-w-[200px]">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider">Live Searches</p>
            <p className="text-slate-900 dark:text-white text-3xl font-black mt-1">∞</p>
          </div>
        </div>
      </div>
    </div>
  );
}

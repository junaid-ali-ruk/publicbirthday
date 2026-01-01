'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { addBirthday } from '../actions';

export default function AddBirthday() {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = (formData: FormData) => {
        setError(null);
        startTransition(async () => {
            const result = await addBirthday(formData);
            if (result.success && result.data) {
                setSuccess(true);
                setTimeout(() => {
                    router.push(`/profile/${encodeURIComponent(result.data!.username)}`);
                }, 1000);
            } else {
                setError(result.error || 'Something went wrong');
            }
        });
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white min-h-screen flex flex-col overflow-x-hidden transition-colors duration-200">
            <Header />
            <main className="flex-grow flex items-center justify-center p-4 sm:p-6 lg:p-8 relative">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>
                </div>
                <div className="w-full max-w-lg">
                    <div className="bg-white dark:bg-[#1e293b] rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden transition-colors duration-200">
                        <div className="p-8 pb-4">
                            <div className="flex flex-col gap-3 text-center sm:text-left">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-slate-900 dark:text-white tracking-tight text-3xl font-bold leading-tight">Add Your Birthday</h2>
                                    <span className="material-symbols-outlined text-4xl text-slate-700 dark:text-slate-600 opacity-20 rotate-12">calendar_month</span>
                                </div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">
                                    Join the Public Birthday Finder database. We calculate your "Time Alive" stats and let friends find you by name.
                                </p>
                            </div>
                        </div>
                        <div className="px-8 pb-8 pt-2">
                            {success ? (
                                <div className="flex flex-col items-center justify-center py-8 gap-4">
                                    <div className="size-16 rounded-full bg-primary/20 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-4xl text-primary">check_circle</span>
                                    </div>
                                    <p className="text-lg font-semibold text-slate-900 dark:text-white">Successfully registered!</p>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Redirecting to your profile...</p>
                                </div>
                            ) : (
                                <form action={handleSubmit} className="flex flex-col gap-6">
                                    {error && (
                                        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-red-500 text-lg">error</span>
                                            <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
                                        </div>
                                    )}
                                    <div className="space-y-2">
                                        <label className="block text-slate-700 dark:text-slate-200 text-sm font-semibold leading-normal" htmlFor="username">
                                            Username
                                        </label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 group-focus-within:text-primary transition-colors">
                                                <span className="material-symbols-outlined text-[20px]">person</span>
                                            </div>
                                            <input
                                                className="block w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-background-dark/50 pl-10 pr-4 py-3.5 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:text-sm transition-all shadow-sm"
                                                id="username"
                                                name="username"
                                                placeholder="e.g. janedoe"
                                                type="text"
                                                required
                                                disabled={isPending}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-slate-700 dark:text-slate-200 text-sm font-semibold leading-normal" htmlFor="birthdate">
                                            Date of Birth
                                        </label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 group-focus-within:text-primary transition-colors">
                                                <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                                            </div>
                                            <input
                                                className="block w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-background-dark/50 pl-10 pr-4 py-3.5 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:text-sm transition-all shadow-sm [color-scheme:light] dark:[color-scheme:dark]"
                                                id="birthdate"
                                                name="birthdate"
                                                type="date"
                                                required
                                                disabled={isPending}
                                            />
                                        </div>
                                        <p className="text-xs text-slate-500 dark:text-slate-500 mt-1 pl-1 flex items-center gap-1.5">
                                            <span className="size-1.5 rounded-full bg-primary/60"></span>
                                            We only share your name and date—nothing else.
                                        </p>
                                    </div>
                                    <div className="pt-4">
                                        <button
                                            className="group relative flex w-full justify-center items-center rounded-lg bg-primary py-3.5 px-4 text-sm font-bold text-slate-900 shadow-lg shadow-primary/20 dark:shadow-glow hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-surface-dark transition-all duration-300 overflow-hidden cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                            type="submit"
                                            disabled={isPending}
                                        >
                                            <span className="relative z-10 flex items-center gap-2">
                                                {isPending ? (
                                                    <>
                                                        <span className="material-symbols-outlined text-lg animate-spin">progress_activity</span>
                                                        Adding...
                                                    </>
                                                ) : (
                                                    <>
                                                        Join the List
                                                        <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">arrow_forward</span>
                                                    </>
                                                )}
                                            </span>
                                            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent z-0"></div>
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                        <div className="px-8 py-4 bg-slate-50 dark:bg-background-dark/30 border-t border-slate-100 dark:border-slate-700 flex justify-center text-center">
                            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-[16px] text-slate-400 dark:text-slate-500">lock</span>
                                <span>Your privacy is important. We do not store location data.</span>
                            </p>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

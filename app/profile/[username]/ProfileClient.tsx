'use client';

import { useState, useEffect, useMemo } from 'react';
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { differenceInYears, differenceInMonths, differenceInWeeks, differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds, format, parseISO } from 'date-fns';
import type { Birthday } from '@/lib/types';

interface Props {
    user: Birthday;
}

export function ProfileClient({ user }: Props) {
    const birthDate = useMemo(() => parseISO(user.birthdate), [user.birthdate]);
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setNow(new Date());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    // Calculate time alive
    const years = differenceInYears(now, birthDate);
    const months = differenceInMonths(now, birthDate) % 12;
    const weeks = Math.floor((differenceInDays(now, birthDate) % 30) / 7);
    const days = differenceInDays(now, birthDate) % 7;
    const hours = differenceInHours(now, birthDate) % 24;
    const minutes = differenceInMinutes(now, birthDate) % 60;
    const seconds = differenceInSeconds(now, birthDate) % 60;

    const formattedDate = format(birthDate, 'MMMM d, yyyy');
    function copytext() {
        navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
    }
    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased min-h-screen flex flex-col overflow-x-hidden selection:bg-primary selection:text-slate-900">
            <Header />

            {/* Main Content */}
            <main className="flex-grow w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12 flex flex-col gap-8 md:gap-12">
                {/* Profile Header Section */}
                <section className="flex flex-col items-center animate-fade-in-up">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 to-primary rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative size-32 md:size-40 rounded-full border-4 border-white dark:border-[#152a2a] shadow-xl overflow-hidden bg-gradient-to-br from-primary/30 to-teal-600/30 flex items-center justify-center">
                            <span className="text-5xl md:text-6xl font-bold text-white uppercase">
                                {user.username.charAt(0)}
                            </span>
                        </div>
                        <div className="absolute bottom-1 right-1 bg-white dark:bg-[#152a2a] p-1.5 rounded-full shadow-md z-10 border border-slate-100 dark:border-slate-700">
                            <div className="bg-primary text-[#102222] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Verified</div>
                        </div>
                    </div>
                    <div className="mt-6 text-center space-y-2">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">{user.username}</h1>
                        <div className="flex items-center justify-center gap-2 text-slate-500 dark:text-slate-400 font-medium">
                            <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                            <span>Born on {formattedDate}</span>
                        </div>
                    </div>
                </section>

                {/* Time Alive Section */}
                <section className="w-full">
                    <div className="flex items-center justify-center mb-8 gap-3">
                        <div className="h-px w-12 bg-slate-200 dark:bg-slate-700"></div>
                        <h3 className="text-xl font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">Time Alive</h3>
                        <div className="h-px w-12 bg-slate-200 dark:bg-slate-700"></div>
                    </div>
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6">
                        {/* Macro Units */}
                        <div className="bg-white dark:bg-[#1e3333] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center gap-1 hover:shadow-md transition-shadow">
                            <span className="text-slate-400 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Years</span>
                            <span className="text-4xl font-bold text-slate-800 dark:text-slate-100">{years}</span>
                        </div>
                        <div className="bg-white dark:bg-[#1e3333] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center gap-1 hover:shadow-md transition-shadow">
                            <span className="text-slate-400 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Months</span>
                            <span className="text-4xl font-bold text-slate-800 dark:text-slate-100">{months}</span>
                        </div>
                        <div className="bg-white dark:bg-[#1e3333] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center gap-1 hover:shadow-md transition-shadow">
                            <span className="text-slate-400 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Weeks</span>
                            <span className="text-4xl font-bold text-slate-800 dark:text-slate-100">{weeks}</span>
                        </div>
                        <div className="bg-white dark:bg-[#1e3333] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center gap-1 hover:shadow-md transition-shadow">
                            <span className="text-slate-400 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Days</span>
                            <span className="text-4xl font-bold text-slate-800 dark:text-slate-100">{days}</span>
                        </div>
                        {/* Micro Units */}
                        <div className="bg-white dark:bg-[#1e3333] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center gap-1 hover:shadow-md transition-shadow md:col-start-1 lg:col-auto">
                            <span className="text-slate-400 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Hours</span>
                            <span className="text-4xl font-bold text-slate-800 dark:text-slate-100">{hours.toString().padStart(2, '0')}</span>
                        </div>
                        {/* Live Counters with Emphasis */}
                        <div className="relative bg-gradient-to-b from-white to-slate-50 dark:from-[#1e3333] dark:to-[#152525] p-6 rounded-2xl shadow-md border-b-4 border-primary/30 flex flex-col items-center justify-center gap-1 overflow-hidden group">
                            <div className="absolute top-2 right-2 size-2 rounded-full bg-primary/50 animate-pulse"></div>
                            <span className="text-teal-600 dark:text-primary/80 text-xs font-bold uppercase tracking-wider z-10">Minutes</span>
                            <span className="text-5xl font-extrabold text-slate-900 dark:text-white tabular-nums z-10 group-hover:scale-110 transition-transform duration-300">
                                {minutes.toString().padStart(2, '0')}
                            </span>
                        </div>
                        <div className="relative bg-gradient-to-b from-white to-slate-50 dark:from-[#1e3333] dark:to-[#152525] p-6 rounded-2xl shadow-md border-b-4 border-primary flex flex-col items-center justify-center gap-1 overflow-hidden md:col-span-2 lg:col-span-1 group">
                            {/* Subtle background pattern */}
                            <div className="absolute inset-0 opacity-5 dark:opacity-10 bg-[radial-gradient(#0df2f2_1px,transparent_1px)] [background-size:8px_8px]"></div>
                            <span className="text-teal-600 dark:text-primary text-xs font-bold uppercase tracking-wider z-10 flex items-center gap-1">
                                <span className="material-symbols-outlined text-[14px] animate-spin">sync</span>
                                Seconds
                            </span>
                            <span className="text-5xl font-extrabold text-slate-900 dark:text-primary tabular-nums z-10 drop-shadow-sm">
                                {seconds.toString().padStart(2, '0')}
                            </span>
                        </div>
                    </div>
                </section>

                {/* Actions */}
                <section className="flex flex-col sm:flex-row justify-center gap-4 mt-4">
                    <button
                        onClick={() => {
                            if (navigator.share) {
                                navigator.share({
                                    title: `${user.username}'s Birthday Profile`,
                                    url: window.location.href,
                                });
                            } else {
                                navigator.clipboard.writeText(window.location.href);
                            }
                        }}
                        className="flex items-center justify-center gap-2 bg-primary hover:bg-[#0bcbcb] text-[#102222] px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                    >
                        <span className="material-symbols-outlined text-[20px]">share</span>
                        <span>Share Profile</span>
                    </button>
                    <button
                        onClick={() =>copytext()}
                        className="flex items-center justify-center gap-2 bg-white dark:bg-[#1e3333] hover:bg-slate-50 dark:hover:bg-[#254040] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 px-8 py-3.5 rounded-xl font-bold transition-all hover:shadow-md cursor-pointer"
                    >
                        <span className="material-symbols-outlined text-[20px]">content_copy</span>
                        <span>Copy Link</span>
                    </button>
                </section>
            </main>
            <Footer />
        </div>
    );
}

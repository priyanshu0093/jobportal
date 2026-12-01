import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search, MapPin, Sparkles, Briefcase, Building2, Zap, CheckCircle2 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';

const TRENDING_SEARCHES = [
    "Software Developer",
    "Frontend",
    "Backend",
    "Mumbai",
    "Remote",
    "FullStack"
];

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const [locationQuery, setLocationQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { allJobs } = useSelector((store) => store.job);

    const uniqueCompaniesCount = new Set(
        (allJobs || []).map((j) => j?.company?._id || j?.company?.name).filter(Boolean)
    ).size;

    const searchJobHandler = (customQuery) => {
        const finalQuery = typeof customQuery === 'string'
            ? customQuery
            : [query.trim(), locationQuery.trim()].filter(Boolean).join(" ");
        dispatch(setSearchedQuery(finalQuery));
        navigate("/browse");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        searchJobHandler();
    };

    return (
        <section className='relative overflow-hidden bg-gradient-to-b from-violet-50/90 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 pt-12 pb-16 px-4 sm:px-6 lg:px-8'>
            {/* Decorative colorful glow blobs */}
            <div className='pointer-events-none absolute -top-24 left-1/4 w-80 h-80 rounded-full bg-violet-400/20 dark:bg-violet-600/20 blur-3xl' />
            <div className='pointer-events-none absolute top-16 right-1/5 w-72 h-72 rounded-full bg-fuchsia-400/20 dark:bg-fuchsia-600/15 blur-3xl' />
            <div className='pointer-events-none absolute -bottom-20 left-1/2 w-80 h-80 rounded-full bg-orange-300/20 dark:bg-orange-500/10 blur-3xl' />

            <div className='relative max-w-5xl mx-auto text-center'>
                <div className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 border border-violet-200 dark:border-violet-800/70 shadow-sm mb-6'>
                    <span className='w-2 h-2 rounded-full bg-emerald-500 animate-pulse' />
                    <Sparkles className='w-4 h-4 text-orange-500' />
                    <span className='text-xs sm:text-sm font-bold bg-gradient-to-r from-violet-600 to-orange-500 bg-clip-text text-transparent'>
                        No. 1 Career & Hiring Platform
                    </span>
                </div>

                <h1 className='text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]'>
                    Search, Apply &amp; <br className='hidden sm:block' />
                    Land Your <span className='gradient-text'>Dream Career</span>
                </h1>

                <p className='mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed'>
                    Explore verified job openings from fast-growing startups and global tech leaders. Save roles, upload your resume, and track every application in real time.
                </p>

                {/* Unified Search Bar */}
                <form
                    onSubmit={handleSubmit}
                    className='mt-8 max-w-3xl mx-auto p-2 rounded-2xl sm:rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 shadow-xl shadow-violet-500/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2'
                >
                    <div className='flex items-center gap-2.5 flex-1 px-3 py-1.5'>
                        <Search className='w-5 h-5 text-violet-500 shrink-0' />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder='Job title, skill, or company...'
                            className='w-full bg-transparent outline-none text-sm sm:text-base text-slate-800 dark:text-slate-100 placeholder:text-slate-400'
                        />
                    </div>

                    <div className='hidden sm:block h-7 w-px bg-slate-200 dark:bg-slate-700' />

                    <div className='flex items-center gap-2 sm:w-48 px-3 py-1.5 border-t sm:border-t-0 border-slate-100 dark:border-slate-800'>
                        <MapPin className='w-4 h-4 text-orange-500 shrink-0' />
                        <input
                            type="text"
                            value={locationQuery}
                            onChange={(e) => setLocationQuery(e.target.value)}
                            placeholder='Location...'
                            className='w-full bg-transparent outline-none text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400'
                        />
                    </div>

                    <Button type="submit" className='rounded-xl sm:rounded-full gradient-btn px-6 py-5 text-sm font-bold shrink-0'>
                        <Search className='w-4 h-4 mr-2' />
                        Find Jobs
                    </Button>
                </form>

                {/* Trending Keywords */}
                <div className='mt-5 flex flex-wrap items-center justify-center gap-2'>
                    <span className='text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1'>Trending:</span>
                    {TRENDING_SEARCHES.map((tag) => (
                        <button
                            key={tag}
                            type="button"
                            onClick={() => searchJobHandler(tag)}
                            className='px-3 py-1 rounded-full text-xs font-semibold bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700 hover:border-violet-400 hover:text-violet-700 dark:hover:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/40 transition cursor-pointer'
                        >
                            {tag}
                        </button>
                    ))}
                </div>

                {/* Quick Highlight Stats */}
                <div className='mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto'>
                    <div className='p-4 rounded-2xl bg-white/90 dark:bg-slate-900/80 border border-violet-100 dark:border-slate-800 shadow-sm text-left'>
                        <div className='w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-2'>
                            <Briefcase className='w-4 h-4' />
                        </div>
                        <p className='text-xl font-extrabold text-slate-900 dark:text-white'>{allJobs?.length || 0}+</p>
                        <p className='text-xs text-slate-500 dark:text-slate-400 font-medium'>Live Job Openings</p>
                    </div>

                    <div className='p-4 rounded-2xl bg-white/90 dark:bg-slate-900/80 border border-fuchsia-100 dark:border-slate-800 shadow-sm text-left'>
                        <div className='w-8 h-8 rounded-lg bg-fuchsia-100 dark:bg-fuchsia-950/60 text-fuchsia-600 dark:text-fuchsia-400 flex items-center justify-center mb-2'>
                            <Building2 className='w-4 h-4' />
                        </div>
                        <p className='text-xl font-extrabold text-slate-900 dark:text-white'>{uniqueCompaniesCount || 1}+</p>
                        <p className='text-xs text-slate-500 dark:text-slate-400 font-medium'>Hiring Companies</p>
                    </div>

                    <div className='p-4 rounded-2xl bg-white/90 dark:bg-slate-900/80 border border-emerald-100 dark:border-slate-800 shadow-sm text-left'>
                        <div className='w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2'>
                            <Zap className='w-4 h-4' />
                        </div>
                        <p className='text-xl font-extrabold text-slate-900 dark:text-white'>1-Click</p>
                        <p className='text-xs text-slate-500 dark:text-slate-400 font-medium'>Resume Apply</p>
                    </div>

                    <div className='p-4 rounded-2xl bg-white/90 dark:bg-slate-900/80 border border-orange-100 dark:border-slate-800 shadow-sm text-left'>
                        <div className='w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 flex items-center justify-center mb-2'>
                            <CheckCircle2 className='w-4 h-4' />
                        </div>
                        <p className='text-xl font-extrabold text-slate-900 dark:text-white'>Real-Time</p>
                        <p className='text-xs text-slate-500 dark:text-slate-400 font-medium'>Status Tracking</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection

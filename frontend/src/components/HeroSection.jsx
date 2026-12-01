import { useState } from 'react'
import { Button } from './ui/button'
import { Search, MapPin, ArrowRight, Briefcase, Building2, Users, Sparkles } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { EASE_PREMIUM } from '@/utils/motion'
import heroShowcaseImg from '@/assets/hero-career-showcase.jpg'
import CompanyAvatar from './shared/CompanyAvatar'
import { formatSalary } from '@/utils/jobHelpers'

const TRENDING_SEARCHES = [
    "Frontend Developer",
    "Backend Developer",
    "Remote",
    "FullStack",
    "Data Science",
    "Mumbai"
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

    const totalOpenPositions = (allJobs || []).reduce(
        (sum, job) => sum + (Number(job?.position) || 1),
        0
    );

    const spotlightJob = allJobs?.[0] || null;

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
        <section className='relative overflow-hidden obsidian-grid-bg text-white pt-12 pb-16 sm:pt-16 sm:pb-24'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center'>

                    {/* Left Editorial Column */}
                    <div className='lg:col-span-7 space-y-6'>
                        <motion.div
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
                            className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-sm'
                        >
                            <span className='w-2 h-2 rounded-full bg-[#11b76b] animate-pulse' />
                            <span className='text-xs font-bold tracking-[0.12em] uppercase text-sky-300'>
                                Modern Career &amp; Hiring Platform
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.08, ease: EASE_PREMIUM }}
                            className='text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.06] text-white'
                        >
                            Where Ambitious Talent Meets{" "}
                            <span className='brand-gradient-text'>High-Growth Teams</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.16, ease: EASE_PREMIUM }}
                            className='text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed'
                        >
                            Search curated roles across engineering, design, and data. Apply with your resume in one click and track every hiring stage in real time.
                        </motion.p>

                        {/* Search Interface */}
                        <motion.form
                            onSubmit={handleSubmit}
                            initial={{ opacity: 0, y: 22 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.24, ease: EASE_PREMIUM }}
                            className='p-2 rounded-2xl bg-white text-slate-900 shadow-2xl shadow-black/40 border border-white/20 flex flex-col sm:flex-row items-stretch sm:items-center gap-2'
                        >
                            <div className='flex items-center gap-2.5 flex-1 px-3 py-2'>
                                <Search className='w-5 h-5 text-[#0068dc] shrink-0' />
                                <input
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder='Role, skill, or company...'
                                    aria-label="Search jobs by role, skill, or company"
                                    className='w-full bg-transparent outline-none text-sm sm:text-base text-slate-900 placeholder:text-slate-400'
                                />
                            </div>

                            <div className='hidden sm:block h-7 w-px bg-slate-200' />

                            <div className='flex items-center gap-2 sm:w-44 px-3 py-2 border-t sm:border-t-0 border-slate-100'>
                                <MapPin className='w-4 h-4 text-[#fa4362] shrink-0' />
                                <input
                                    type="text"
                                    value={locationQuery}
                                    onChange={(e) => setLocationQuery(e.target.value)}
                                    placeholder='City or Remote'
                                    aria-label="Filter by city or remote"
                                    className='w-full bg-transparent outline-none text-sm text-slate-900 placeholder:text-slate-400'
                                />
                            </div>

                            <Button type="submit" className='rounded-xl brand-cta px-6 py-6 text-sm font-bold shrink-0'>
                                Search Jobs
                                <ArrowRight className='w-4 h-4 ml-1.5' />
                            </Button>
                        </motion.form>

                        {/* Trending Keywords */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.32 }}
                            className='flex flex-wrap items-center gap-2 pt-1'
                        >
                            <span className='text-xs font-semibold text-slate-400 mr-1'>Popular:</span>
                            {TRENDING_SEARCHES.map((tag) => (
                                <button
                                    key={tag}
                                    type="button"
                                    onClick={() => searchJobHandler(tag)}
                                    className='px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-slate-200 border border-white/15 hover:border-[#0077fc] hover:bg-[#0068dc]/20 hover:text-white transition cursor-pointer'
                                >
                                    {tag}
                                </button>
                            ))}
                        </motion.div>

                        {/* Real Live Metrics Bar */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.38, ease: EASE_PREMIUM }}
                            className='grid grid-cols-3 gap-3 sm:gap-6 pt-4 border-t border-white/10 max-w-lg'
                        >
                            <div>
                                <div className='flex items-center gap-1.5 text-sky-400 text-xs font-semibold'>
                                    <Briefcase className='w-3.5 h-3.5' /> Active Jobs
                                </div>
                                <p className='text-2xl sm:text-3xl font-extrabold text-white mt-1 font-display'>
                                    {allJobs?.length || 0}
                                </p>
                            </div>
                            <div>
                                <div className='flex items-center gap-1.5 text-emerald-400 text-xs font-semibold'>
                                    <Building2 className='w-3.5 h-3.5' /> Companies
                                </div>
                                <p className='text-2xl sm:text-3xl font-extrabold text-white mt-1 font-display'>
                                    {uniqueCompaniesCount}
                                </p>
                            </div>
                            <div>
                                <div className='flex items-center gap-1.5 text-amber-400 text-xs font-semibold'>
                                    <Users className='w-3.5 h-3.5' /> Openings
                                </div>
                                <p className='text-2xl sm:text-3xl font-extrabold text-white mt-1 font-display'>
                                    {totalOpenPositions}
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Visual Showcase Column */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.65, delay: 0.18, ease: EASE_PREMIUM }}
                        className='lg:col-span-5 relative'
                    >
                        <div className='relative rounded-3xl overflow-hidden border border-white/15 bg-[#0a1220] shadow-2xl shadow-[#0068dc]/20'>
                            <img
                                src={heroShowcaseImg}
                                alt="Candidate skills and verified hiring cards visualization"
                                className='w-full h-auto object-cover aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/11]'
                            />
                            <div className='absolute inset-0 bg-gradient-to-t from-[#080c14] via-transparent to-transparent opacity-80' />

                            {/* Live Spotlight Job Card overlay */}
                            {spotlightJob && (
                                <button
                                    type="button"
                                    onClick={() => navigate(`/description/${spotlightJob._id}`)}
                                    className='w-[calc(100%-2rem)] mx-4 mb-4 p-4 rounded-2xl bg-[#0a1220]/90 backdrop-blur-md border border-white/15 hover:border-[#0077fc] transition text-left flex items-center justify-between gap-3 group cursor-pointer relative'
                                >
                                    <div className='flex items-center gap-3 min-w-0'>
                                        <CompanyAvatar
                                            logo={spotlightJob.company?.logo}
                                            name={spotlightJob.company?.name}
                                            className='w-11 h-11 rounded-xl'
                                        />
                                        <div className='min-w-0'>
                                            <span className='inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-sky-400'>
                                                <Sparkles className='w-3 h-3' /> Featured Role
                                            </span>
                                            <p className='font-bold text-sm text-white capitalize truncate'>
                                                {spotlightJob.title}
                                            </p>
                                            <p className='text-xs text-slate-400 truncate capitalize'>
                                                {spotlightJob.company?.name} • {spotlightJob.location} • {formatSalary(spotlightJob.salary)}
                                            </p>
                                        </div>
                                    </div>
                                    <span className='w-9 h-9 rounded-xl bg-[#0068dc] text-white flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform'>
                                        <ArrowRight className='w-4 h-4' />
                                    </span>
                                </button>
                            )}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}

export default HeroSection

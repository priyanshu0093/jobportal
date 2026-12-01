import { useEffect, useMemo, useState } from 'react'
import Navbar from './shared/Navbar'
import Footer from './shared/Footer'
import FilterCard from './FilterCard'
import Job from './Job'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import useGetAllJobs from '@/hooks/useGetAllJobs'
import { setSearchedQuery } from '@/redux/jobSlice'
import { filterAndSortJobs } from '@/utils/jobHelpers'
import { Search, SlidersHorizontal, X, Briefcase, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './ui/button'
import { EASE_PREMIUM } from '@/utils/motion'

const PAGE_SIZE = 9;

const Jobs = () => {
    useGetAllJobs();
    const dispatch = useDispatch();
    const { allJobs, searchedQuery, jobsLoading } = useSelector(store => store.job);

    const [filters, setFilters] = useState({
        query: searchedQuery || "",
        location: "",
        jobType: "",
        workMode: "",
        salaryRange: "",
        sortBy: "newest",
    });
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);

    const availableLocations = useMemo(
        () => Array.from(new Set((allJobs || []).map((j) => j?.location).filter(Boolean))),
        [allJobs]
    );

    const handleFilterChange = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
        setCurrentPage(1);
        if (key === "query") {
            dispatch(setSearchedQuery(value));
        }
    };

    const handleReset = () => {
        setFilters({
            query: "",
            location: "",
            jobType: "",
            workMode: "",
            salaryRange: "",
            sortBy: "newest",
        });
        setCurrentPage(1);
        dispatch(setSearchedQuery(""));
    };

    const activeTags = [
        filters.query && { key: "query", label: `Search: ${filters.query}` },
        filters.location && { key: "location", label: `Location: ${filters.location}` },
        filters.jobType && { key: "jobType", label: `Type: ${filters.jobType}` },
        filters.workMode && { key: "workMode", label: `Mode: ${filters.workMode}` },
        filters.salaryRange && { key: "salaryRange", label: `Salary: ${filters.salaryRange}` },
    ].filter(Boolean);

    const filteredJobs = useMemo(
        () => filterAndSortJobs(allJobs, filters),
        [allJobs, filters]
    );

    const totalPages = Math.max(1, Math.ceil(filteredJobs.length / PAGE_SIZE));
    const safePage = Math.min(currentPage, totalPages);
    const paginatedJobs = useMemo(
        () => filteredJobs.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
        [filteredJobs, safePage]
    );

    useEffect(() => {
        if (currentPage > totalPages) setCurrentPage(totalPages);
    }, [currentPage, totalPages]);

    return (
        <div className='min-h-screen flex flex-col bg-[#f5f6f7] dark:bg-[#080c14]'>
            <Navbar />

            {/* Obsidian Page Header */}
            <div className='obsidian-grid-bg text-white border-b border-slate-800'>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10'>
                    <div className='flex flex-col md:flex-row md:items-center justify-between gap-5'>
                        <div>
                            <span className='text-xs font-bold uppercase tracking-[0.16em] text-sky-400'>
                                Open Opportunities
                            </span>
                            <h1 className='text-3xl sm:text-4xl font-extrabold text-white mt-1'>
                                Explore Open Positions
                            </h1>
                            <p className='text-sm text-slate-300 mt-1.5'>
                                Showing <span className='font-bold text-white'>{filteredJobs.length}</span> of {allJobs.length} roles
                            </p>
                        </div>

                        <div className='flex flex-wrap items-center gap-2.5'>
                            {/* Search Box */}
                            <div className='flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white text-slate-900 border border-white/20 shadow-md w-full sm:w-64'>
                                <Search className='w-4 h-4 text-[#0068dc] shrink-0' />
                                <input
                                    type="text"
                                    value={filters.query}
                                    onChange={(e) => handleFilterChange("query", e.target.value)}
                                    placeholder='Search role, skill, company...'
                                    aria-label="Search open jobs"
                                    className='w-full bg-transparent outline-none text-sm text-slate-900 placeholder:text-slate-400'
                                />
                                {filters.query && (
                                    <button type="button" onClick={() => handleFilterChange("query", "")} aria-label="Clear search" className='text-slate-400 hover:text-slate-700'>
                                        <X className='w-4 h-4' />
                                    </button>
                                )}
                            </div>

                            {/* Sort Dropdown */}
                            <div className='flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white'>
                                <ArrowUpDown className='w-4 h-4 text-sky-400' />
                                <select
                                    value={filters.sortBy}
                                    onChange={(e) => handleFilterChange("sortBy", e.target.value)}
                                    className='bg-transparent outline-none text-sm font-semibold text-white cursor-pointer'
                                    aria-label="Sort jobs"
                                >
                                    <option value="newest" className='bg-[#080c14] text-white'>Newest First</option>
                                    <option value="salary-high" className='bg-[#080c14] text-white'>Salary: High to Low</option>
                                    <option value="applicants" className='bg-[#080c14] text-white'>Most Popular</option>
                                </select>
                            </div>

                            {/* Mobile Filter Toggle */}
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setShowMobileFilters(!showMobileFilters)}
                                className='lg:hidden rounded-xl border-white/20 bg-white/10 text-white hover:bg-white/20'
                            >
                                <SlidersHorizontal className='w-4 h-4 mr-1.5' />
                                Filters {activeTags.length > 0 && `(${activeTags.length})`}
                            </Button>
                        </div>
                    </div>

                    {activeTags.length > 0 && (
                        <div className='flex flex-wrap items-center gap-2 mt-5'>
                            {activeTags.map((tag) => (
                                <button
                                    key={tag.key}
                                    type="button"
                                    onClick={() => handleFilterChange(tag.key, "")}
                                    className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#0068dc]/30 text-sky-200 border border-[#0077fc]/40 hover:bg-[#0068dc]/50 transition cursor-pointer'
                                >
                                    <span>{tag.label}</span>
                                    <X className='w-3.5 h-3.5' />
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <main className='flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8'>
                <div className='flex flex-col lg:flex-row gap-6 items-start'>
                    <div className={`w-full lg:w-72 shrink-0 lg:sticky lg:top-24 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
                        <FilterCard
                            filters={filters}
                            onFilterChange={handleFilterChange}
                            onReset={handleReset}
                            availableLocations={availableLocations}
                            activeCount={activeTags.length}
                        />
                    </div>

                    <div className='flex-1 w-full space-y-6'>
                        {jobsLoading ? (
                            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'>
                                {[1, 2, 3, 4, 5, 6].map((n) => (
                                    <div key={n} className='h-64 rounded-2xl bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800 p-5 animate-pulse' />
                                ))}
                            </div>
                        ) : paginatedJobs.length <= 0 ? (
                            <div className='rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0f1624] p-12 text-center'>
                                <div className='w-14 h-14 mx-auto rounded-2xl bg-[#e5f3ff] dark:bg-sky-950 text-[#0068dc] dark:text-sky-400 flex items-center justify-center mb-4'>
                                    <Briefcase className='w-7 h-7' />
                                </div>
                                <h2 className='text-lg font-extrabold text-slate-900 dark:text-white'>No matching jobs found</h2>
                                <p className='text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto'>
                                    Try clearing a few filters or searching a broader keyword to discover more openings.
                                </p>
                                {activeTags.length > 0 && (
                                    <Button onClick={handleReset} className='mt-5 rounded-lg brand-cta px-6'>
                                        Clear All Filters
                                    </Button>
                                )}
                            </div>
                        ) : (
                            <>
                                <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'>
                                    {paginatedJobs.map((job, idx) => (
                                        <motion.div
                                            initial={{ opacity: 0, y: 16 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.3, delay: idx * 0.03, ease: EASE_PREMIUM }}
                                            key={job?._id}
                                        >
                                            <Job job={job} />
                                        </motion.div>
                                    ))}
                                </div>

                                {totalPages > 1 && (
                                    <nav aria-label="Pagination" className='flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800'>
                                        <p className='text-xs font-semibold text-slate-500 dark:text-slate-400'>
                                            Page {safePage} of {totalPages}
                                        </p>
                                        <div className='flex items-center gap-2'>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                disabled={safePage <= 1}
                                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                                className="rounded-lg"
                                            >
                                                <ChevronLeft className='w-4 h-4 mr-1' /> Prev
                                            </Button>
                                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                                <Button
                                                    key={page}
                                                    type="button"
                                                    size="sm"
                                                    variant={page === safePage ? "default" : "outline"}
                                                    onClick={() => setCurrentPage(page)}
                                                    className={`rounded-lg w-8 h-8 p-0 ${page === safePage ? 'brand-cta' : ''}`}
                                                >
                                                    {page}
                                                </Button>
                                            ))}
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                disabled={safePage >= totalPages}
                                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                                className="rounded-lg"
                                            >
                                                Next <ChevronRight className='w-4 h-4 ml-1' />
                                            </Button>
                                        </div>
                                    </nav>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}

export default Jobs

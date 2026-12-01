import React, { useMemo, useState } from 'react'
import Navbar from './shared/Navbar'
import Footer from './shared/Footer'
import FilterCard from './FilterCard'
import Job from './Job';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import useGetAllJobs from '@/hooks/useGetAllJobs';
import { setSearchedQuery } from '@/redux/jobSlice';
import { filterAndSortJobs } from '@/utils/jobHelpers';
import { Search, SlidersHorizontal, X, Briefcase, ArrowUpDown } from 'lucide-react';
import { Button } from './ui/button';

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

    const availableLocations = useMemo(
        () => Array.from(new Set((allJobs || []).map((j) => j?.location).filter(Boolean))),
        [allJobs]
    );

    const handleFilterChange = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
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

    return (
        <div className='min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950'>
            <Navbar />

            {/* Colorful Page Header */}
            <div className='bg-gradient-to-r from-violet-600/10 via-fuchsia-500/10 to-orange-500/10 border-b border-slate-200/70 dark:border-slate-800'>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
                    <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
                        <div>
                            <h1 className='text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white'>
                                Explore <span className='gradient-text'>Open Positions</span>
                            </h1>
                            <p className='text-sm text-slate-600 dark:text-slate-400 mt-1'>
                                Showing <span className='font-bold text-violet-600 dark:text-violet-400'>{filteredJobs.length}</span> of {allJobs.length} curated opportunities
                            </p>
                        </div>

                        <div className='flex flex-wrap items-center gap-2.5'>
                            {/* Search Box */}
                            <div className='flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm w-full sm:w-64'>
                                <Search className='w-4 h-4 text-violet-500 shrink-0' />
                                <input
                                    type="text"
                                    value={filters.query}
                                    onChange={(e) => handleFilterChange("query", e.target.value)}
                                    placeholder='Search role, skill, company...'
                                    className='w-full bg-transparent outline-none text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400'
                                />
                                {filters.query && (
                                    <button type="button" onClick={() => handleFilterChange("query", "")} className='text-slate-400 hover:text-slate-600'>
                                        <X className='w-4 h-4' />
                                    </button>
                                )}
                            </div>

                            {/* Sort Dropdown */}
                            <div className='flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm'>
                                <ArrowUpDown className='w-4 h-4 text-orange-500' />
                                <select
                                    value={filters.sortBy}
                                    onChange={(e) => handleFilterChange("sortBy", e.target.value)}
                                    className='bg-transparent outline-none text-sm font-semibold text-slate-700 dark:text-slate-200 cursor-pointer'
                                    aria-label="Sort jobs"
                                >
                                    <option value="newest" className='dark:bg-slate-900'>Newest First</option>
                                    <option value="salary-high" className='dark:bg-slate-900'>Salary: High to Low</option>
                                    <option value="applicants" className='dark:bg-slate-900'>Most Popular</option>
                                </select>
                            </div>

                            {/* Mobile Filter Toggle */}
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setShowMobileFilters(!showMobileFilters)}
                                className='lg:hidden rounded-xl border-violet-200 dark:border-violet-800'
                            >
                                <SlidersHorizontal className='w-4 h-4 mr-1.5' />
                                Filters {activeTags.length > 0 && `(${activeTags.length})`}
                            </Button>
                        </div>
                    </div>

                    {/* Active filter chips */}
                    {activeTags.length > 0 && (
                        <div className='flex flex-wrap items-center gap-2 mt-4'>
                            {activeTags.map((tag) => (
                                <button
                                    key={tag.key}
                                    type="button"
                                    onClick={() => handleFilterChange(tag.key, "")}
                                    className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800 hover:bg-violet-200 transition cursor-pointer'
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
                    {/* Filter Sidebar */}
                    <div className={`w-full lg:w-72 shrink-0 lg:sticky lg:top-24 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
                        <FilterCard
                            filters={filters}
                            onFilterChange={handleFilterChange}
                            onReset={handleReset}
                            availableLocations={availableLocations}
                            activeCount={activeTags.length}
                        />
                    </div>

                    {/* Jobs Grid */}
                    <div className='flex-1 w-full'>
                        {jobsLoading ? (
                            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'>
                                {[1, 2, 3, 4, 5, 6].map((n) => (
                                    <div key={n} className='h-64 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 animate-pulse' />
                                ))}
                            </div>
                        ) : filteredJobs.length <= 0 ? (
                            <div className='rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/60 p-12 text-center'>
                                <div className='w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-violet-100 to-fuchsia-100 dark:from-violet-950 dark:to-fuchsia-950 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-4'>
                                    <Briefcase className='w-7 h-7' />
                                </div>
                                <h3 className='text-lg font-extrabold text-slate-900 dark:text-white'>No matching jobs found</h3>
                                <p className='text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto'>
                                    Try clearing a few filters or searching a broader keyword to discover more openings.
                                </p>
                                {activeTags.length > 0 && (
                                    <Button onClick={handleReset} className='mt-5 rounded-full gradient-btn px-6'>
                                        Clear All Filters
                                    </Button>
                                )}
                            </div>
                        ) : (
                            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'>
                                {filteredJobs.map((job) => (
                                    <motion.div
                                        initial={{ opacity: 0, y: 16 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.25 }}
                                        key={job?._id}
                                    >
                                        <Job job={job} />
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}

export default Jobs

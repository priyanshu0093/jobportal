import React, { useEffect, useMemo, useState } from 'react'
import Navbar from './shared/Navbar'
import Footer from './shared/Footer'
import Job from './Job';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import useGetAllJobs from '@/hooks/useGetAllJobs';
import { filterAndSortJobs } from '@/utils/jobHelpers';
import { Search, X, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

const Browse = () => {
    useGetAllJobs();
    const { allJobs, searchedQuery, jobsLoading } = useSelector(store => store.job);
    const dispatch = useDispatch();
    const [localQuery, setLocalQuery] = useState(searchedQuery || "");

    useEffect(() => {
        setLocalQuery(searchedQuery || "");
    }, [searchedQuery]);

    useEffect(() => {
        return () => {
            dispatch(setSearchedQuery(""));
        }
    }, [dispatch]);

    const filteredJobs = useMemo(
        () => filterAndSortJobs(allJobs, { query: localQuery }),
        [allJobs, localQuery]
    );

    const handleSearchChange = (value) => {
        setLocalQuery(value);
        dispatch(setSearchedQuery(value));
    };

    return (
        <div className='min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950'>
            <Navbar />

            <div className='bg-gradient-to-r from-violet-600/10 via-fuchsia-500/10 to-sky-500/10 border-b border-slate-200/70 dark:border-slate-800'>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
                    <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
                        <div>
                            <span className='inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400'>
                                <Sparkles className='w-3.5 h-3.5 text-orange-500' /> Directory Search
                            </span>
                            <h1 className='font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1'>
                                Search Results <span className='gradient-text'>({filteredJobs.length})</span>
                            </h1>
                        </div>

                        <div className='flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm w-full md:w-96'>
                            <Search className='w-4 h-4 text-violet-500 shrink-0' />
                            <input
                                type="text"
                                value={localQuery}
                                onChange={(e) => handleSearchChange(e.target.value)}
                                placeholder='Filter results by title, skill, location...'
                                className='w-full bg-transparent outline-none text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400'
                            />
                            {localQuery && (
                                <button type="button" onClick={() => handleSearchChange("")} className='text-slate-400 hover:text-slate-600'>
                                    <X className='w-4 h-4' />
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <main className='flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8'>
                {jobsLoading ? (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                        {[1, 2, 3].map((n) => (
                            <div key={n} className='h-60 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse' />
                        ))}
                    </div>
                ) : filteredJobs.length <= 0 ? (
                    <div className='rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/60 p-12 text-center'>
                        <h3 className='text-lg font-extrabold text-slate-900 dark:text-white'>No jobs matched &quot;{localQuery}&quot;</h3>
                        <p className='text-sm text-slate-500 dark:text-slate-400 mt-1'>
                            Try a different keyword or view all available jobs.
                        </p>
                        <Button onClick={() => handleSearchChange("")} className='mt-5 rounded-full gradient-btn px-6'>
                            Show All Jobs
                        </Button>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                        {filteredJobs.map((job) => (
                            <Job key={job._id} job={job} />
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    )
}

export default Browse

import { useEffect, useMemo, useState } from 'react'
import Navbar from './shared/Navbar'
import Footer from './shared/Footer'
import Job from './Job'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'
import useGetAllJobs from '@/hooks/useGetAllJobs'
import { filterAndSortJobs } from '@/utils/jobHelpers'
import { Search, X } from 'lucide-react'
import { Button } from './ui/button'
import { motion } from 'framer-motion'
import { EASE_PREMIUM } from '@/utils/motion'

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
        <div className='min-h-screen flex flex-col bg-[#f5f6f7] dark:bg-[#080c14]'>
            <Navbar />

            <div className='obsidian-grid-bg text-white border-b border-slate-800'>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10'>
                    <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
                        <div>
                            <span className='text-xs font-bold uppercase tracking-[0.16em] text-sky-400'>
                                Search Directory
                            </span>
                            <h1 className='font-extrabold text-3xl sm:text-4xl text-white mt-1'>
                                Search Results <span className='text-sky-400'>({filteredJobs.length})</span>
                            </h1>
                        </div>

                        <div className='flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-900 shadow-lg w-full md:w-96'>
                            <Search className='w-4 h-4 text-[#0068dc] shrink-0' />
                            <input
                                type="text"
                                value={localQuery}
                                onChange={(e) => handleSearchChange(e.target.value)}
                                placeholder='Filter results by title, skill, location...'
                                aria-label="Search job directory"
                                className='w-full bg-transparent outline-none text-sm text-slate-900 placeholder:text-slate-400'
                            />
                            {localQuery && (
                                <button type="button" onClick={() => handleSearchChange("")} aria-label="Clear search" className='text-slate-400 hover:text-slate-700'>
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
                            <div key={n} className='h-60 rounded-2xl bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800 animate-pulse' />
                        ))}
                    </div>
                ) : filteredJobs.length <= 0 ? (
                    <div className='rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0f1624] p-12 text-center'>
                        <h2 className='text-lg font-extrabold text-slate-900 dark:text-white'>No jobs matched &quot;{localQuery}&quot;</h2>
                        <p className='text-sm text-slate-500 dark:text-slate-400 mt-1'>
                            Try a different keyword or view all available positions.
                        </p>
                        <Button onClick={() => handleSearchChange("")} className='mt-5 rounded-lg brand-cta px-6'>
                            Show All Jobs
                        </Button>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                        {filteredJobs.map((job, idx) => (
                            <motion.div
                                key={job._id}
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: idx * 0.03, ease: EASE_PREMIUM }}
                            >
                                <Job job={job} />
                            </motion.div>
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    )
}

export default Browse

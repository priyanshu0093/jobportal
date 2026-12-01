import React from 'react'
import LatestJobCards from './LatestJobCards';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { ArrowRight, Briefcase } from 'lucide-react';

const LatestJobs = () => {
    const { allJobs, jobsLoading } = useSelector(store => store.job);

    return (
        <section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
            <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8'>
                <div>
                    <span className='text-xs font-bold uppercase tracking-widest text-orange-500'>
                        Fresh Opportunities
                    </span>
                    <h2 className='text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1'>
                        <span className='gradient-text'>Latest &amp; Top</span> Job Openings
                    </h2>
                </div>
                <Link to="/jobs">
                    <Button variant="outline" className="rounded-full border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/40 font-semibold">
                        View All Jobs
                        <ArrowRight className='w-4 h-4 ml-1.5' />
                    </Button>
                </Link>
            </div>

            {jobsLoading ? (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                    {[1, 2, 3].map((n) => (
                        <div key={n} className='h-60 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 animate-pulse'>
                            <div className='flex items-center gap-3'>
                                <div className='w-12 h-12 rounded-xl bg-slate-200 dark:bg-slate-800' />
                                <div className='space-y-2 flex-1'>
                                    <div className='h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2' />
                                    <div className='h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/3' />
                                </div>
                            </div>
                            <div className='h-5 bg-slate-200 dark:bg-slate-800 rounded w-3/4 mt-6' />
                            <div className='h-3 bg-slate-200 dark:bg-slate-800 rounded w-full mt-3' />
                            <div className='h-3 bg-slate-200 dark:bg-slate-800 rounded w-5/6 mt-2' />
                        </div>
                    ))}
                </div>
            ) : allJobs.length <= 0 ? (
                <div className='rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-900/50 p-12 text-center'>
                    <div className='w-14 h-14 mx-auto rounded-2xl bg-violet-100 dark:bg-violet-950 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-4'>
                        <Briefcase className='w-7 h-7' />
                    </div>
                    <h3 className='text-lg font-bold text-slate-900 dark:text-white'>No job openings available yet</h3>
                    <p className='text-sm text-slate-500 dark:text-slate-400 mt-1'>
                        Check back soon or sign up as a recruiter to post the first opportunity.
                    </p>
                </div>
            ) : (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                    {allJobs.slice(0, 6).map((job) => (
                        <LatestJobCards key={job._id} job={job} />
                    ))}
                </div>
            )}
        </section>
    )
}

export default LatestJobs

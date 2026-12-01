import React, { useEffect } from 'react'
import Navbar from './shared/Navbar'
import HeroSection from './HeroSection'
import CategoryCarousel from './CategoryCarousel'
import LatestJobs from './LatestJobs'
import Footer from './shared/Footer'
import useGetAllJobs from '@/hooks/useGetAllJobs'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { UserCheck, FileText, Rocket, ArrowRight, Building2 } from 'lucide-react'
import { Button } from './ui/button'

const Home = () => {
  useGetAllJobs();
  const { user } = useSelector(store => store.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === 'recruiter') {
      navigate("/admin/companies");
    }
  }, [user, navigate]);

  return (
    <div className='min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950'>
      <Navbar />
      <main className='flex-1'>
        <HeroSection />
        <CategoryCarousel />
        <LatestJobs />

        {/* Real-Life How It Works + CTA Banner */}
        <section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
          <div className='text-center mb-10'>
            <span className='text-xs font-bold uppercase tracking-widest text-fuchsia-600 dark:text-fuchsia-400'>
              Built For Real-World Hiring
            </span>
            <h2 className='text-3xl font-extrabold text-slate-900 dark:text-white mt-1'>
              Land Your Next Role in <span className='gradient-text'>3 Simple Steps</span>
            </h2>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            <div className='p-6 rounded-2xl bg-gradient-to-br from-violet-50 to-indigo-50/60 dark:from-violet-950/40 dark:to-slate-900 border border-violet-200/70 dark:border-violet-800/50'>
              <div className='w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-violet-500/20 mb-4'>
                <UserCheck className='w-6 h-6' />
              </div>
              <h3 className='text-lg font-extrabold text-slate-900 dark:text-white'>1. Create Your Profile</h3>
              <p className='text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed'>
                Showcase your skills, bio, and upload your PDF resume once so recruiters can evaluate your fit immediately.
              </p>
            </div>

            <div className='p-6 rounded-2xl bg-gradient-to-br from-fuchsia-50 to-pink-50/60 dark:from-fuchsia-950/40 dark:to-slate-900 border border-fuchsia-200/70 dark:border-fuchsia-800/50'>
              <div className='w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-600 to-pink-600 text-white flex items-center justify-center shadow-md shadow-fuchsia-500/20 mb-4'>
                <FileText className='w-6 h-6' />
              </div>
              <h3 className='text-lg font-extrabold text-slate-900 dark:text-white'>2. Filter &amp; Apply Smart</h3>
              <p className='text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed'>
                Filter openings by location, salary range, work mode, and role type. Bookmark favorites and apply in one click.
              </p>
            </div>

            <div className='p-6 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50/60 dark:from-orange-950/40 dark:to-slate-900 border border-orange-200/70 dark:border-orange-800/50'>
              <div className='w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shadow-md shadow-orange-500/20 mb-4'>
                <Rocket className='w-6 h-6' />
              </div>
              <h3 className='text-lg font-extrabold text-slate-900 dark:text-white'>3. Track Every Application</h3>
              <p className='text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed'>
                Monitor live status updates (Pending, Accepted, Rejected) directly from your candidate dashboard.
              </p>
            </div>
          </div>

          {/* Colorful Recruiter / Candidate CTA Card */}
          <div className='mt-10 rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-violet-600 via-purple-600 to-orange-500 text-white shadow-2xl shadow-violet-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6'>
            <div className='max-w-xl'>
              <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider mb-3'>
                <Building2 className='w-3.5 h-3.5' />
                For Candidates &amp; Hiring Teams
              </div>
              <h3 className='text-2xl sm:text-3xl font-extrabold'>
                Ready to hire top talent or find your next breakthrough role?
              </h3>
              <p className='text-white/85 text-sm sm:text-base mt-2'>
                Join JobPortal today — register your company in seconds or apply to curated tech openings.
              </p>
            </div>
            <div className='flex flex-wrap gap-3 shrink-0'>
              <Link to="/jobs">
                <Button className="bg-white text-violet-700 hover:bg-slate-100 font-bold rounded-full px-6">
                  Explore Jobs <ArrowRight className='w-4 h-4 ml-1.5' />
                </Button>
              </Link>
              {!user && (
                <Link to="/signup">
                  <Button variant="outline" className="border-white/50 text-white bg-white/10 hover:bg-white/20 font-bold rounded-full px-6">
                    Get Started Free
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Home

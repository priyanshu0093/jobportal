import { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import Footer from '../shared/Footer'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import AdminJobsTable from './AdminJobsTable'
import useGetAllAdminJobs from '@/hooks/useGetAllAdminJobs'
import { setSearchJobByText } from '@/redux/jobSlice'
import { Briefcase, Plus, Search, Users } from 'lucide-react'
import { motion } from 'framer-motion'
import { EASE_PREMIUM } from '@/utils/motion'

const AdminJobs = () => {
  useGetAllAdminJobs();
  const [input, setInput] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { allAdminJobs } = useSelector((store) => store.job);

  useEffect(() => {
    dispatch(setSearchJobByText(input));
  }, [input, dispatch]);

  const totalApplicants = (allAdminJobs || []).reduce(
    (sum, job) => sum + (job?.applications?.length || 0),
    0
  );

  return (
    <div className='min-h-screen flex flex-col bg-[#f5f6f7] dark:bg-[#080c14]'>
      <Navbar />
      <main className='flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6'>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_PREMIUM }}
          className='rounded-3xl obsidian-grid-bg border border-slate-800 p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4'
        >
          <div>
            <h1 className='text-2xl sm:text-3xl font-extrabold'>Manage Job Listings</h1>
            <div className='flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-300'>
              <span className='inline-flex items-center gap-1.5 font-semibold'>
                <Briefcase className='w-4 h-4 text-sky-400' /> {allAdminJobs?.length || 0} Active Jobs
              </span>
              <span className='inline-flex items-center gap-1.5 font-semibold'>
                <Users className='w-4 h-4 text-emerald-400' /> {totalApplicants} Total Applications
              </span>
            </div>
          </div>
          <Button
            onClick={() => navigate("/admin/jobs/create")}
            className="brand-cta font-bold rounded-lg px-5 w-full sm:w-auto"
          >
            <Plus className='w-4 h-4 mr-1.5' /> Post New Job
          </Button>
        </motion.div>

        <div className='editorial-card p-5 sm:p-6'>
          <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5'>
            <div className='relative w-full sm:w-80'>
              <Search className='w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2' />
              <Input
                className="pl-9 rounded-lg"
                placeholder="Filter by role or company..."
                aria-label="Filter posted jobs by role or company"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            </div>
            <Button variant="outline" onClick={() => navigate("/admin/companies")} className="rounded-lg brand-cta-outline w-full sm:w-auto">
              View Companies
            </Button>
          </div>
          <AdminJobsTable />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default AdminJobs

import React, { useEffect, useState } from 'react'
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
    <div className='min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950'>
      <Navbar />
      <main className='flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6'>
        <div className='rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-orange-500 p-6 sm:p-8 text-white shadow-xl shadow-violet-500/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
          <div>
            <h1 className='text-2xl sm:text-3xl font-extrabold'>Manage Job Listings</h1>
            <div className='flex flex-wrap items-center gap-4 mt-2 text-sm text-white/90'>
              <span className='inline-flex items-center gap-1.5 font-semibold'>
                <Briefcase className='w-4 h-4' /> {allAdminJobs?.length || 0} Active Jobs
              </span>
              <span className='inline-flex items-center gap-1.5 font-semibold'>
                <Users className='w-4 h-4' /> {totalApplicants} Total Applications
              </span>
            </div>
          </div>
          <Button
            onClick={() => navigate("/admin/jobs/create")}
            className="bg-white text-violet-700 hover:bg-slate-100 font-bold rounded-xl px-5 w-full sm:w-auto"
          >
            <Plus className='w-4 h-4 mr-1.5' /> Post New Job
          </Button>
        </div>

        <div className='rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-sm'>
          <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5'>
            <div className='relative w-full sm:w-80'>
              <Search className='w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2' />
              <Input
                className="pl-9 rounded-xl"
                placeholder="Filter by role or company..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            </div>
            <Button variant="outline" onClick={() => navigate("/admin/companies")} className="rounded-xl w-full sm:w-auto">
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

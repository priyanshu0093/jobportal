import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import Footer from '../shared/Footer'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import CompaniesTable from './CompaniesTable'
import { useNavigate } from 'react-router-dom'
import useGetAllCompanies from '@/hooks/useGetAllCompanies'
import useGetAllAdminJobs from '@/hooks/useGetAllAdminJobs'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchCompanyByText } from '@/redux/companySlice'
import { Building2, Briefcase, Plus, Search, Users, Sparkles } from 'lucide-react'

const Companies = () => {
    useGetAllCompanies();
    useGetAllAdminJobs();
    const [input, setInput] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { companies } = useSelector((store) => store.company);
    const { allAdminJobs } = useSelector((store) => store.job);

    useEffect(() => {
        dispatch(setSearchCompanyByText(input));
    }, [input, dispatch]);

    const totalApplicants = (allAdminJobs || []).reduce(
        (sum, job) => sum + (job?.applications?.length || 0),
        0
    );

    return (
        <div className='min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950'>
            <Navbar />

            <main className='flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6'>
                {/* Header & Stats */}
                <div className='rounded-3xl bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 p-6 sm:p-8 text-white shadow-xl shadow-violet-500/15'>
                    <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
                        <div>
                            <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold'>
                                <Sparkles className='w-3.5 h-3.5' /> Recruiter Workspace
                            </span>
                            <h1 className='text-2xl sm:text-3xl font-extrabold mt-2'>Registered Companies</h1>
                            <p className='text-white/85 text-sm mt-1'>Manage your hiring organizations, branding, and job openings</p>
                        </div>
                        <Button
                            onClick={() => navigate("/admin/companies/create")}
                            className="bg-white text-violet-700 hover:bg-slate-100 font-bold rounded-xl px-5 w-full sm:w-auto"
                        >
                            <Plus className='w-4 h-4 mr-1.5' /> New Company
                        </Button>
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6'>
                        <div className='p-4 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center gap-3'>
                            <Building2 className='w-8 h-8 text-white shrink-0' />
                            <div>
                                <p className='text-2xl font-extrabold'>{companies?.length || 0}</p>
                                <p className='text-xs text-white/80'>Companies</p>
                            </div>
                        </div>
                        <div className='p-4 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center gap-3'>
                            <Briefcase className='w-8 h-8 text-white shrink-0' />
                            <div>
                                <p className='text-2xl font-extrabold'>{allAdminJobs?.length || 0}</p>
                                <p className='text-xs text-white/80'>Posted Jobs</p>
                            </div>
                        </div>
                        <div className='p-4 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center gap-3'>
                            <Users className='w-8 h-8 text-white shrink-0' />
                            <div>
                                <p className='text-2xl font-extrabold'>{totalApplicants}</p>
                                <p className='text-xs text-white/80'>Total Applicants</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filter & Table Card */}
                <div className='rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-sm'>
                    <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5'>
                        <div className='relative w-full sm:w-72'>
                            <Search className='w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2' />
                            <Input
                                className="pl-9 rounded-xl"
                                placeholder="Filter by company name..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                            />
                        </div>
                        <Button
                            variant="outline"
                            onClick={() => navigate("/admin/jobs")}
                            className="rounded-xl w-full sm:w-auto"
                        >
                            Manage Posted Jobs
                        </Button>
                    </div>
                    <CompaniesTable />
                </div>
            </main>

            <Footer />
        </div>
    )
}

export default Companies

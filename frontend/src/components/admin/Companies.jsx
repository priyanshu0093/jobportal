import { useEffect, useState } from 'react'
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
import { Building2, Briefcase, Plus, Search, Users, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import { EASE_PREMIUM } from '@/utils/motion'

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
        <div className='min-h-screen flex flex-col bg-[#f5f6f7] dark:bg-[#080c14]'>
            <Navbar />

            <main className='flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6'>
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE_PREMIUM }}
                    className='rounded-3xl obsidian-grid-bg border border-slate-800 p-6 sm:p-8 text-white shadow-xl'
                >
                    <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
                        <div>
                            <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-sky-300'>
                                <ShieldCheck className='w-3.5 h-3.5' /> Recruiter Workspace
                            </span>
                            <h1 className='text-2xl sm:text-3xl font-extrabold mt-2.5'>Registered Companies</h1>
                            <p className='text-slate-300 text-sm mt-1'>Manage your hiring organizations, branding, and job pipelines</p>
                        </div>
                        <Button
                            onClick={() => navigate("/admin/companies/create")}
                            className="brand-cta font-bold rounded-lg px-5 w-full sm:w-auto"
                        >
                            <Plus className='w-4 h-4 mr-1.5' /> New Company
                        </Button>
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6'>
                        <div className='p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3'>
                            <div className='w-10 h-10 rounded-xl bg-[#0068dc]/25 text-sky-300 flex items-center justify-center shrink-0'>
                                <Building2 className='w-5 h-5' />
                            </div>
                            <div>
                                <p className='text-2xl font-extrabold font-display'>{companies?.length || 0}</p>
                                <p className='text-xs text-slate-300'>Companies</p>
                            </div>
                        </div>
                        <div className='p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3'>
                            <div className='w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0'>
                                <Briefcase className='w-5 h-5' />
                            </div>
                            <div>
                                <p className='text-2xl font-extrabold font-display'>{allAdminJobs?.length || 0}</p>
                                <p className='text-xs text-slate-300'>Posted Jobs</p>
                            </div>
                        </div>
                        <div className='p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3'>
                            <div className='w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0'>
                                <Users className='w-5 h-5' />
                            </div>
                            <div>
                                <p className='text-2xl font-extrabold font-display'>{totalApplicants}</p>
                                <p className='text-xs text-slate-300'>Total Applicants</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <div className='editorial-card p-5 sm:p-6'>
                    <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5'>
                        <div className='relative w-full sm:w-72'>
                            <Search className='w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2' />
                            <Input
                                className="pl-9 rounded-lg"
                                placeholder="Filter by company name..."
                                aria-label="Filter companies by name"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                            />
                        </div>
                        <Button
                            variant="outline"
                            onClick={() => navigate("/admin/jobs")}
                            className="rounded-lg brand-cta-outline w-full sm:w-auto"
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

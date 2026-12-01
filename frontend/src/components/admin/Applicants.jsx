import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import Footer from '../shared/Footer'
import ApplicantsTable from './ApplicantsTable'
import axios from 'axios';
import { APPLICATION_API_END_POINT } from '@/utils/constant';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setAllApplicants } from '@/redux/applicationSlice';
import { ArrowLeft, Search, Users } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

const STATUS_TABS = ["all", "pending", "accepted", "rejected"];

const Applicants = () => {
    const params = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { applicants } = useSelector(store => store.application);
    const [statusFilter, setStatusFilter] = useState("all");
    const [searchText, setSearchText] = useState("");

    useEffect(() => {
        const fetchAllApplicants = async () => {
            try {
                const res = await axios.get(`${APPLICATION_API_END_POINT}/${params.id}/applicants`, { withCredentials: true });
                dispatch(setAllApplicants(res.data.job));
            } catch (error) {
                console.log(error);
            }
        };
        fetchAllApplicants();
    }, [params.id, dispatch]);

    const totalCount = applicants?.applications?.length || 0;

    return (
        <div className='min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950'>
            <Navbar />
            <main className='flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6'>
                <Button type="button" variant="outline" size="sm" onClick={() => navigate("/admin/jobs")} className="rounded-xl">
                    <ArrowLeft className='w-4 h-4 mr-1.5' /> Back to Jobs
                </Button>

                <div className='rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5'>
                    <div className='flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800'>
                        <div className='flex items-center gap-3'>
                            <div className='w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white flex items-center justify-center'>
                                <Users className='w-5 h-5' />
                            </div>
                            <div>
                                <h1 className='font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white capitalize'>
                                    {applicants?.title || "Job"} Applicants ({totalCount})
                                </h1>
                                <p className='text-xs text-slate-500 dark:text-slate-400'>
                                    Review resumes and accept or reject candidates in real time
                                </p>
                            </div>
                        </div>

                        <div className='relative w-full md:w-72'>
                            <Search className='w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2' />
                            <Input
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                                placeholder="Search candidate name or email..."
                                className="pl-9 rounded-xl"
                            />
                        </div>
                    </div>

                    <div className='flex flex-wrap gap-2'>
                        {STATUS_TABS.map((status) => (
                            <button
                                key={status}
                                type="button"
                                onClick={() => setStatusFilter(status)}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize border transition cursor-pointer ${
                                    statusFilter === status
                                        ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-transparent'
                                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                                }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>

                    <ApplicantsTable statusFilter={statusFilter} searchText={searchText} />
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Applicants

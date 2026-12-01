import { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import Footer from './shared/Footer'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from '@/utils/constant';
import { setSingleJob } from '@/redux/jobSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import useToggleSaveJob from '@/hooks/useToggleSaveJob';
import CompanyAvatar from './shared/CompanyAvatar';
import { motion } from 'framer-motion';
import { EASE_PREMIUM } from '@/utils/motion';
import {
    ArrowLeft,
    Bookmark,
    Briefcase,
    Calendar,
    CheckCircle2,
    ExternalLink,
    Globe,
    IndianRupee,
    Loader2,
    MapPin,
    Users
} from 'lucide-react';
import {
    formatExperience,
    formatSalary,
    getJobTypeBadgeStyle,
    getWorkModeBadgeStyle
} from '@/utils/jobHelpers';

const JobDescription = () => {
    const { singleJob } = useSelector(store => store.job);
    const { user } = useSelector(store => store.auth);
    const { isJobSaved, toggleSaveJob, savingId } = useToggleSaveJob();

    const [isApplied, setIsApplied] = useState(false);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);

    const { id: jobId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const applyJobHandler = async () => {
        if (!user) {
            toast.info("Please login to apply for this position.");
            navigate("/login");
            return;
        }
        try {
            setApplying(true);
            const res = await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`, { withCredentials: true });
            if (res.data.success) {
                setIsApplied(true);
                const updatedSingleJob = {
                    ...singleJob,
                    applications: [...(singleJob?.applications || []), { applicant: user?._id }]
                };
                dispatch(setSingleJob(updatedSingleJob));
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to apply for this job.");
        } finally {
            setApplying(false);
        }
    };

    useEffect(() => {
        const fetchSingleJob = async () => {
            try {
                setLoading(true);
                const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, { withCredentials: true });
                if (res.data.success) {
                    dispatch(setSingleJob(res.data.job));
                    const applied = res.data.job?.applications?.some(
                        application => (typeof application === 'string' ? application : application.applicant) === user?._id
                    );
                    setIsApplied(Boolean(applied));
                }
            } catch (error) {
                toast.error("Could not load job details.");
            } finally {
                setLoading(false);
            }
        };
        fetchSingleJob();
    }, [jobId, dispatch, user?._id]);

    const saved = isJobSaved(singleJob?._id);
    const companyName = singleJob?.company?.name || "Company";

    return (
        <div className='min-h-screen flex flex-col bg-[#f5f6f7] dark:bg-[#080c14]'>
            <Navbar />

            <main className='flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8'>
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className='inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-[#0068dc] dark:hover:text-sky-400 mb-6 cursor-pointer transition'
                >
                    <ArrowLeft className='w-4 h-4' /> Back to jobs
                </button>

                {loading ? (
                    <div className='rounded-2xl bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800 p-8 animate-pulse space-y-4'>
                        <div className='h-8 bg-slate-200 dark:bg-slate-800 rounded w-1/2' />
                        <div className='h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3' />
                        <div className='h-40 bg-slate-200 dark:bg-slate-800 rounded w-full mt-6' />
                    </div>
                ) : !singleJob ? (
                    <div className='rounded-2xl bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800 p-12 text-center'>
                        <h1 className='text-xl font-bold text-slate-900 dark:text-white'>Job not found</h1>
                        <Button onClick={() => navigate('/jobs')} className='mt-4 rounded-lg brand-cta'>
                            Browse All Jobs
                        </Button>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: EASE_PREMIUM }}
                        className='space-y-6'
                    >
                        {/* Hero Header Banner */}
                        <div className='relative overflow-hidden rounded-3xl obsidian-grid-bg border border-slate-800 p-6 sm:p-8 text-white shadow-xl'>
                            <div className='flex flex-col md:flex-row md:items-center justify-between gap-6'>
                                <div className='flex items-start sm:items-center gap-4'>
                                    <CompanyAvatar logo={singleJob?.company?.logo} name={companyName} className='w-16 h-16 rounded-2xl' />

                                    <div>
                                        <div className='flex flex-wrap items-center gap-2'>
                                            <span className='text-sm font-bold text-sky-400 capitalize'>
                                                {companyName}
                                            </span>
                                            <span className='text-slate-500'>•</span>
                                            <span className='text-xs font-medium text-slate-300 flex items-center gap-1'>
                                                <MapPin className='w-3.5 h-3.5 text-[#fa4362]' />
                                                {singleJob?.location}
                                            </span>
                                        </div>

                                        <h1 className='text-2xl sm:text-3xl font-extrabold text-white capitalize mt-1'>
                                            {singleJob?.title}
                                        </h1>

                                        <div className='flex flex-wrap items-center gap-2 mt-3'>
                                            <Badge className='bg-white/10 text-sky-300 border-white/15 border font-semibold'>
                                                <Users className='w-3.5 h-3.5 mr-1' /> {singleJob?.position} Positions
                                            </Badge>
                                            <Badge className={`border font-semibold ${getJobTypeBadgeStyle(singleJob?.jobType)}`} variant="outline">
                                                {singleJob?.jobType}
                                            </Badge>
                                            {singleJob?.workMode && (
                                                <Badge className={`border font-semibold ${getWorkModeBadgeStyle(singleJob?.workMode)}`} variant="outline">
                                                    {singleJob.workMode}
                                                </Badge>
                                            )}
                                            <Badge className='bg-[#0068dc] text-white border-transparent font-bold'>
                                                {formatSalary(singleJob?.salary)}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>

                                <div className='flex items-center gap-3 shrink-0'>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        disabled={savingId === singleJob?._id}
                                        onClick={(e) => toggleSaveJob(singleJob?._id, e)}
                                        className={`rounded-xl px-4 py-5 font-semibold border-white/20 ${
                                            saved
                                                ? 'bg-amber-500/20 text-amber-300 border-amber-400/50 hover:bg-amber-500/30'
                                                : 'bg-white/5 text-white hover:bg-white/15'
                                        }`}
                                    >
                                        <Bookmark className={`w-4 h-4 mr-2 ${saved ? 'fill-amber-400 text-amber-400' : ''}`} />
                                        {saved ? 'Saved' : 'Save Job'}
                                    </Button>

                                    <Button
                                        onClick={isApplied ? undefined : applyJobHandler}
                                        disabled={isApplied || applying || user?.role === 'recruiter'}
                                        className={`rounded-xl px-6 py-5 font-bold ${
                                            isApplied
                                                ? 'bg-[#11b76b] hover:bg-[#11b76b] text-white cursor-not-allowed'
                                                : 'brand-cta'
                                        }`}
                                    >
                                        {applying ? (
                                            <><Loader2 className='w-4 h-4 mr-2 animate-spin' /> Applying...</>
                                        ) : isApplied ? (
                                            <><CheckCircle2 className='w-4 h-4 mr-2' /> Already Applied</>
                                        ) : user?.role === 'recruiter' ? (
                                            'Recruiter View'
                                        ) : (
                                            'Apply Now'
                                        )}
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Content Grid */}
                        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                            <div className='lg:col-span-2 space-y-6'>
                                <div className='editorial-card p-6 sm:p-8'>
                                    <h2 className='text-lg font-extrabold text-slate-900 dark:text-white mb-3'>
                                        About This Role
                                    </h2>
                                    <p className='text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line'>
                                        {singleJob?.description}
                                    </p>

                                    {Array.isArray(singleJob?.requirements) && singleJob.requirements.length > 0 && (
                                        <div className='mt-8 pt-6 border-t border-slate-100 dark:border-slate-800'>
                                            <h3 className='text-base font-extrabold text-slate-900 dark:text-white mb-4'>
                                                Required Skills &amp; Qualifications
                                            </h3>
                                            <div className='flex flex-wrap gap-2'>
                                                {singleJob.requirements.map((req, idx) => (
                                                    <span
                                                        key={idx}
                                                        className='inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-semibold bg-[#e5f3ff]/80 dark:bg-sky-950/50 text-[#0063d2] dark:text-sky-300 border border-sky-200 dark:border-sky-800/60'
                                                    >
                                                        <CheckCircle2 className='w-3.5 h-3.5 text-[#11b76b]' />
                                                        {req}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {singleJob?.company && (
                                    <div className='editorial-card p-6 sm:p-8'>
                                        <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
                                            <div className='flex items-center gap-3'>
                                                <CompanyAvatar logo={singleJob.company.logo} name={companyName} className='w-12 h-12 rounded-xl' />
                                                <div>
                                                    <h3 className='font-extrabold text-lg text-slate-900 dark:text-white capitalize'>
                                                        About {companyName}
                                                    </h3>
                                                    {singleJob.company.location && (
                                                        <p className='text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1'>
                                                            <MapPin className='w-3.5 h-3.5 text-[#fa4362]' />
                                                            {singleJob.company.location}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>

                                            {singleJob.company.website && (
                                                <a
                                                    href={singleJob.company.website.startsWith('http') ? singleJob.company.website : `https://${singleJob.company.website}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className='inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-lg bg-[#e5f3ff] dark:bg-sky-950/60 text-[#0063d2] dark:text-sky-300 border border-sky-200 dark:border-sky-800 hover:bg-sky-100 transition w-fit'
                                                >
                                                    <Globe className='w-3.5 h-3.5' />
                                                    Visit Website
                                                    <ExternalLink className='w-3 h-3' />
                                                </a>
                                            )}
                                        </div>

                                        {singleJob.company.description && (
                                            <p className='text-sm text-slate-600 dark:text-slate-400 mt-4 leading-relaxed'>
                                                {singleJob.company.description}
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>

                            <aside className='space-y-6'>
                                <div className='editorial-card p-6'>
                                    <h3 className='font-extrabold text-base text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800'>
                                        Job Overview
                                    </h3>

                                    <div className='mt-4 space-y-4 text-sm'>
                                        <div className='flex items-center justify-between'>
                                            <span className='text-slate-500 dark:text-slate-400 flex items-center gap-2'>
                                                <IndianRupee className='w-4 h-4 text-[#11b76b]' /> Salary
                                            </span>
                                            <span className='font-bold text-slate-900 dark:text-white'>{formatSalary(singleJob?.salary)}</span>
                                        </div>
                                        <div className='flex items-center justify-between'>
                                            <span className='text-slate-500 dark:text-slate-400 flex items-center gap-2'>
                                                <Briefcase className='w-4 h-4 text-[#0068dc]' /> Experience
                                            </span>
                                            <span className='font-bold text-slate-900 dark:text-white'>{formatExperience(singleJob?.experienceLevel)}</span>
                                        </div>
                                        <div className='flex items-center justify-between'>
                                            <span className='text-slate-500 dark:text-slate-400 flex items-center gap-2'>
                                                <MapPin className='w-4 h-4 text-[#fa4362]' /> Location
                                            </span>
                                            <span className='font-bold text-slate-900 dark:text-white capitalize'>{singleJob?.location}</span>
                                        </div>
                                        <div className='flex items-center justify-between'>
                                            <span className='text-slate-500 dark:text-slate-400 flex items-center gap-2'>
                                                <Users className='w-4 h-4 text-[#0077fc]' /> Total Applicants
                                            </span>
                                            <span className='font-bold text-slate-900 dark:text-white'>{singleJob?.applications?.length || 0}</span>
                                        </div>
                                        <div className='flex items-center justify-between'>
                                            <span className='text-slate-500 dark:text-slate-400 flex items-center gap-2'>
                                                <Calendar className='w-4 h-4 text-[#ffa100]' /> Posted Date
                                            </span>
                                            <span className='font-bold text-slate-900 dark:text-white'>{singleJob?.createdAt?.split("T")[0]}</span>
                                        </div>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    </motion.div>
                )}
            </main>

            <Footer />
        </div>
    )
}

export default JobDescription

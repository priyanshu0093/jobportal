import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import Footer from './shared/Footer'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar'
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from '@/utils/constant';
import { setSingleJob } from '@/redux/jobSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import useToggleSaveJob from '@/hooks/useToggleSaveJob';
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
    getCompanyGradient,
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
                console.log(error);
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
        <div className='min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950'>
            <Navbar />

            <main className='flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8'>
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className='inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 mb-6 cursor-pointer transition'
                >
                    <ArrowLeft className='w-4 h-4' /> Back to jobs
                </button>

                {loading ? (
                    <div className='rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 animate-pulse space-y-4'>
                        <div className='h-8 bg-slate-200 dark:bg-slate-800 rounded w-1/2' />
                        <div className='h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3' />
                        <div className='h-40 bg-slate-200 dark:bg-slate-800 rounded w-full mt-6' />
                    </div>
                ) : !singleJob ? (
                    <div className='rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-12 text-center'>
                        <h2 className='text-xl font-bold text-slate-900 dark:text-white'>Job not found</h2>
                        <Button onClick={() => navigate('/jobs')} className='mt-4 rounded-full gradient-btn'>
                            Browse All Jobs
                        </Button>
                    </div>
                ) : (
                    <div className='space-y-6'>
                        {/* Hero Header Card */}
                        <div className='relative overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-lg shadow-violet-500/5 p-6 sm:p-8'>
                            <div className='absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-500' />

                            <div className='flex flex-col md:flex-row md:items-center justify-between gap-6'>
                                <div className='flex items-start sm:items-center gap-4'>
                                    <Avatar className='w-16 h-16 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm shrink-0'>
                                        <AvatarImage src={singleJob?.company?.logo} alt={companyName} className="object-cover" />
                                        <AvatarFallback className={`rounded-2xl bg-gradient-to-br ${getCompanyGradient(companyName)} text-white font-extrabold text-2xl`}>
                                            {companyName.charAt(0).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>

                                    <div>
                                        <div className='flex flex-wrap items-center gap-2'>
                                            <span className='text-sm font-bold text-violet-600 dark:text-violet-400 capitalize'>
                                                {companyName}
                                            </span>
                                            <span className='text-slate-300 dark:text-slate-600'>•</span>
                                            <span className='text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1'>
                                                <MapPin className='w-3.5 h-3.5 text-orange-500' />
                                                {singleJob?.location}
                                            </span>
                                        </div>

                                        <h1 className='text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white capitalize mt-1'>
                                            {singleJob?.title}
                                        </h1>

                                        <div className='flex flex-wrap items-center gap-2 mt-3'>
                                            <Badge className='bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800 border font-semibold' variant="outline">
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
                                            <Badge className='bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-800 border font-bold' variant="outline">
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
                                        className={`rounded-xl px-4 py-5 font-semibold ${
                                            saved
                                                ? 'border-amber-300 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800'
                                                : 'border-slate-200 dark:border-slate-700'
                                        }`}
                                    >
                                        <Bookmark className={`w-4 h-4 mr-2 ${saved ? 'fill-amber-500 text-amber-500' : ''}`} />
                                        {saved ? 'Saved' : 'Save Job'}
                                    </Button>

                                    <Button
                                        onClick={isApplied ? undefined : applyJobHandler}
                                        disabled={isApplied || applying || user?.role === 'recruiter'}
                                        className={`rounded-xl px-6 py-5 font-bold ${
                                            isApplied
                                                ? 'bg-emerald-600 hover:bg-emerald-600 text-white cursor-not-allowed'
                                                : 'gradient-btn'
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
                            {/* Main Left Column */}
                            <div className='lg:col-span-2 space-y-6'>
                                <div className='rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm'>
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
                                                        className='inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-violet-50 to-fuchsia-50 dark:from-violet-950/50 dark:to-fuchsia-950/50 text-violet-700 dark:text-violet-300 border border-violet-200/80 dark:border-violet-800/60'
                                                    >
                                                        <CheckCircle2 className='w-3.5 h-3.5 text-emerald-500' />
                                                        {req}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* About Company */}
                                {singleJob?.company && (
                                    <div className='rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm'>
                                        <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
                                            <div className='flex items-center gap-3'>
                                                <Avatar className='w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-700'>
                                                    <AvatarImage src={singleJob.company.logo} alt={companyName} />
                                                    <AvatarFallback className={`rounded-xl bg-gradient-to-br ${getCompanyGradient(companyName)} text-white font-bold`}>
                                                        {companyName.charAt(0).toUpperCase()}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <h3 className='font-extrabold text-lg text-slate-900 dark:text-white capitalize'>
                                                        About {companyName}
                                                    </h3>
                                                    {singleJob.company.location && (
                                                        <p className='text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1'>
                                                            <MapPin className='w-3.5 h-3.5 text-orange-500' />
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
                                                    className='inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 hover:bg-sky-100 transition w-fit'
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

                            {/* Right Overview Sidebar */}
                            <aside className='space-y-6'>
                                <div className='rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm'>
                                    <h3 className='font-extrabold text-base text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800'>
                                        Job Overview
                                    </h3>

                                    <div className='mt-4 space-y-4 text-sm'>
                                        <div className='flex items-center justify-between'>
                                            <span className='text-slate-500 dark:text-slate-400 flex items-center gap-2'>
                                                <IndianRupee className='w-4 h-4 text-emerald-500' /> Salary
                                            </span>
                                            <span className='font-bold text-slate-900 dark:text-white'>{formatSalary(singleJob?.salary)}</span>
                                        </div>
                                        <div className='flex items-center justify-between'>
                                            <span className='text-slate-500 dark:text-slate-400 flex items-center gap-2'>
                                                <Briefcase className='w-4 h-4 text-violet-500' /> Experience
                                            </span>
                                            <span className='font-bold text-slate-900 dark:text-white'>{formatExperience(singleJob?.experienceLevel)}</span>
                                        </div>
                                        <div className='flex items-center justify-between'>
                                            <span className='text-slate-500 dark:text-slate-400 flex items-center gap-2'>
                                                <MapPin className='w-4 h-4 text-orange-500' /> Location
                                            </span>
                                            <span className='font-bold text-slate-900 dark:text-white capitalize'>{singleJob?.location}</span>
                                        </div>
                                        <div className='flex items-center justify-between'>
                                            <span className='text-slate-500 dark:text-slate-400 flex items-center gap-2'>
                                                <Users className='w-4 h-4 text-sky-500' /> Total Applicants
                                            </span>
                                            <span className='font-bold text-slate-900 dark:text-white'>{singleJob?.applications?.length || 0}</span>
                                        </div>
                                        <div className='flex items-center justify-between'>
                                            <span className='text-slate-500 dark:text-slate-400 flex items-center gap-2'>
                                                <Calendar className='w-4 h-4 text-fuchsia-500' /> Posted Date
                                            </span>
                                            <span className='font-bold text-slate-900 dark:text-white'>{singleJob?.createdAt?.split("T")[0]}</span>
                                        </div>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    )
}

export default JobDescription

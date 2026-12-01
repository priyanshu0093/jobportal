import { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import Footer from './shared/Footer'
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar'
import { Button } from './ui/button'
import { Bookmark, Briefcase, CheckCircle2, Clock, Contact, ExternalLink, FileText, Mail, Pen } from 'lucide-react'
import { Badge } from './ui/badge'
import AppliedJobTable from './AppliedJobTable'
import UpdateProfileDialog from './UpdateProfileDialog'
import Job from './Job'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import useGetAppliedJobs from '@/hooks/useGetAppliedJobs'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { motion } from 'framer-motion'
import { EASE_PREMIUM } from '@/utils/motion'

const Profile = () => {
    useGetAppliedJobs();
    const [open, setOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("applied");
    const [savedJobList, setSavedJobList] = useState([]);
    const [loadingSaved, setLoadingSaved] = useState(false);

    const { user } = useSelector(store => store.auth);
    const { allAppliedJobs } = useSelector(store => store.job);
    const navigate = useNavigate();

    const savedIdsCount = user?.savedJobs?.length || 0;
    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }
        const fetchSaved = async () => {
            try {
                setLoadingSaved(true);
                const res = await axios.get(`${USER_API_END_POINT}/saved-jobs`, { withCredentials: true });
                if (res.data?.success) {
                    setSavedJobList(res.data.savedJobs || []);
                }
            } catch (error) {
                console.log(error);
            } finally {
                setLoadingSaved(false);
            }
        };
        fetchSaved();
    }, [user, savedIdsCount, navigate]);

    const acceptedCount = (allAppliedJobs || []).filter(a => a?.status === 'accepted').length;
    const pendingCount = (allAppliedJobs || []).filter(a => a?.status === 'pending').length;
    const hasResume = Boolean(user?.profile?.resume);

    return (
        <div className='min-h-screen flex flex-col bg-[#f5f6f7] dark:bg-[#080c14]'>
            <Navbar />

            <main className='flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6'>
                {/* Profile Header Card */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE_PREMIUM }}
                    className='overflow-hidden editorial-card'
                >
                    <div className='h-28 obsidian-grid-bg relative'>
                        <Button
                            onClick={() => setOpen(true)}
                            size="sm"
                            className="absolute top-4 right-4 bg-white text-slate-900 hover:bg-slate-100 rounded-lg font-bold shadow-md"
                        >
                            <Pen className='w-3.5 h-3.5 mr-1.5 text-[#0068dc]' /> Edit Profile
                        </Button>
                    </div>

                    <div className='px-6 sm:px-8 pb-8'>
                        <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12'>
                            <div className='flex flex-col sm:flex-row sm:items-end gap-4'>
                                <Avatar className="h-24 w-24 rounded-2xl ring-4 ring-white dark:ring-[#0f1624] shadow-xl bg-white">
                                    <AvatarImage src={user?.profile?.profilePhoto} alt={user?.fullname} className="object-cover" />
                                    <AvatarFallback className="rounded-2xl bg-[#0068dc] text-white font-extrabold text-3xl">
                                        {user?.fullname ? user.fullname.charAt(0).toUpperCase() : "U"}
                                    </AvatarFallback>
                                </Avatar>
                                <div className='pt-2'>
                                    <div className='flex flex-wrap items-center gap-2'>
                                        <h1 className='font-extrabold text-2xl text-slate-900 dark:text-white'>{user?.fullname}</h1>
                                        <span className='px-2.5 py-0.5 rounded text-xs font-bold uppercase bg-[#e5f3ff] dark:bg-sky-950/60 text-[#0063d2] dark:text-sky-300 border border-sky-200 dark:border-sky-800'>
                                            {user?.role}
                                        </span>
                                    </div>
                                    <p className='text-sm text-slate-600 dark:text-slate-400 mt-1'>
                                        {user?.profile?.bio || "Add a short bio to stand out to recruiters."}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800'>
                            <div className='space-y-3'>
                                <h2 className='text-xs font-bold uppercase tracking-wider text-slate-400'>Contact Details</h2>
                                <div className='flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300'>
                                    <div className='w-8 h-8 rounded-lg bg-[#e5f3ff] dark:bg-sky-950/50 text-[#0068dc] dark:text-sky-400 flex items-center justify-center'>
                                        <Mail className='w-4 h-4' />
                                    </div>
                                    <span>{user?.email}</span>
                                </div>
                                <div className='flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300'>
                                    <div className='w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-[#fa4362] flex items-center justify-center'>
                                        <Contact className='w-4 h-4' />
                                    </div>
                                    <span>{user?.phoneNumber}</span>
                                </div>
                            </div>

                            <div className='space-y-3'>
                                <h2 className='text-xs font-bold uppercase tracking-wider text-slate-400'>Resume</h2>
                                {hasResume ? (
                                    <a
                                        target='_blank'
                                        rel='noreferrer'
                                        href={user.profile.resume}
                                        className='inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#e5f3ff] dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-[#0063d2] dark:text-sky-300 font-semibold text-sm hover:bg-sky-100 transition'
                                    >
                                        <FileText className='w-4 h-4' />
                                        <span className='truncate max-w-[240px]'>{user?.profile?.resumeOriginalName || "View Uploaded Resume"}</span>
                                        <ExternalLink className='w-3.5 h-3.5 shrink-0' />
                                    </a>
                                ) : (
                                    <div className='flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-dashed border-slate-300 dark:border-slate-700'>
                                        <span className='text-sm text-slate-500 dark:text-slate-400'>No resume uploaded yet</span>
                                        <Button size="sm" variant="outline" onClick={() => setOpen(true)} className="rounded-lg text-xs brand-cta-outline">
                                            Upload PDF
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className='mt-6 pt-6 border-t border-slate-100 dark:border-slate-800'>
                            <h2 className='text-xs font-bold uppercase tracking-wider text-slate-400 mb-3'>Skills</h2>
                            <div className='flex flex-wrap items-center gap-2'>
                                {user?.profile?.skills?.length > 0 ? (
                                    user.profile.skills.map((item, index) => (
                                        <Badge
                                            key={index}
                                            className='px-3 py-1 rounded-lg bg-[#e5f3ff] dark:bg-sky-950/60 text-[#0063d2] dark:text-sky-300 border border-sky-200 dark:border-sky-800 font-semibold'
                                            variant="outline"
                                        >
                                            {item}
                                        </Badge>
                                    ))
                                ) : (
                                    <span className='text-sm text-slate-500 dark:text-slate-400'>No skills added yet. Click Edit Profile to add skills.</span>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* KPI Cards */}
                <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
                    <div className='editorial-card p-5'>
                        <div className='flex items-center gap-2 text-[#0068dc] dark:text-sky-400 text-xs font-bold uppercase'>
                            <Briefcase className='w-4 h-4' /> Applied
                        </div>
                        <p className='text-2xl font-extrabold text-slate-900 dark:text-white mt-2 font-display'>{allAppliedJobs?.length || 0}</p>
                    </div>
                    <div className='editorial-card p-5'>
                        <div className='flex items-center gap-2 text-[#11b76b] text-xs font-bold uppercase'>
                            <CheckCircle2 className='w-4 h-4' /> Accepted
                        </div>
                        <p className='text-2xl font-extrabold text-slate-900 dark:text-white mt-2 font-display'>{acceptedCount}</p>
                    </div>
                    <div className='editorial-card p-5'>
                        <div className='flex items-center gap-2 text-[#ffa100] text-xs font-bold uppercase'>
                            <Clock className='w-4 h-4' /> Pending
                        </div>
                        <p className='text-2xl font-extrabold text-slate-900 dark:text-white mt-2 font-display'>{pendingCount}</p>
                    </div>
                    <div className='editorial-card p-5'>
                        <div className='flex items-center gap-2 text-[#0077fc] text-xs font-bold uppercase'>
                            <Bookmark className='w-4 h-4' /> Saved Jobs
                        </div>
                        <p className='text-2xl font-extrabold text-slate-900 dark:text-white mt-2 font-display'>{savedJobList.length}</p>
                    </div>
                </div>

                {/* Applied & Saved Jobs Tabs */}
                <div className='editorial-card p-6'>
                    <div className='flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800'>
                        <div className='inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800'>
                            <button
                                type="button"
                                onClick={() => setActiveTab("applied")}
                                className={`px-4 py-2 rounded-lg text-sm font-bold transition cursor-pointer ${
                                    activeTab === "applied"
                                        ? 'bg-[#0068dc] text-white shadow-sm'
                                        : 'text-slate-600 dark:text-slate-400'
                                }`}
                            >
                                Applied Jobs ({allAppliedJobs?.length || 0})
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveTab("saved")}
                                className={`px-4 py-2 rounded-lg text-sm font-bold transition cursor-pointer ${
                                    activeTab === "saved"
                                        ? 'bg-[#0068dc] text-white shadow-sm'
                                        : 'text-slate-600 dark:text-slate-400'
                                }`}
                            >
                                Saved Jobs ({savedJobList.length})
                            </button>
                        </div>
                    </div>

                    <div className='mt-5'>
                        {activeTab === "applied" ? (
                            <AppliedJobTable />
                        ) : loadingSaved ? (
                            <p className='text-sm text-slate-500 py-8 text-center'>Loading saved jobs...</p>
                        ) : savedJobList.length === 0 ? (
                            <div className='text-center py-10'>
                                <p className='text-slate-600 dark:text-slate-400 font-medium'>You haven&apos;t saved any jobs yet.</p>
                                <Button onClick={() => navigate("/jobs")} className='mt-4 rounded-lg brand-cta'>
                                    Explore Jobs
                                </Button>
                            </div>
                        ) : (
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                {savedJobList.map((job) => (
                                    <Job key={job._id} job={job} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <UpdateProfileDialog open={open} setOpen={setOpen} />
            <Footer />
        </div>
    )
}

export default Profile

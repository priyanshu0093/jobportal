import { useEffect, useState } from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Briefcase, Edit2, Eye, MapPin, Trash2, Users } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { JOB_API_END_POINT } from '@/utils/constant'
import { setAllAdminJobs } from '@/redux/jobSlice'
import { toast } from 'sonner'
import CompanyAvatar from '../shared/CompanyAvatar'
import { getJobTypeBadgeStyle } from '@/utils/jobHelpers'

const AdminJobsTable = () => {
    const { allAdminJobs, searchJobByText } = useSelector(store => store.job);
    const [filterJobs, setFilterJobs] = useState(allAdminJobs || []);
    const [deletingId, setDeletingId] = useState(null);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        const filteredJobs = (allAdminJobs || []).filter((job) => {
            if (!searchJobByText) return true;
            const q = searchJobByText.toLowerCase();
            return job?.title?.toLowerCase().includes(q) || job?.company?.name?.toLowerCase().includes(q);
        });
        setFilterJobs(filteredJobs);
    }, [allAdminJobs, searchJobByText]);

    const deleteJobHandler = async (jobId) => {
        if (!window.confirm("Delete this job listing and its applications?")) return;
        try {
            setDeletingId(jobId);
            const res = await axios.delete(`${JOB_API_END_POINT}/delete/${jobId}`, { withCredentials: true });
            if (res.data?.success) {
                dispatch(setAllAdminJobs(allAdminJobs.filter((j) => j._id !== jobId)));
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to delete job.");
        } finally {
            setDeletingId(null);
        }
    };

    if (!filterJobs || filterJobs.length === 0) {
        return (
            <div className='text-center py-12 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl'>
                <Briefcase className='w-10 h-10 mx-auto text-[#0068dc] mb-3' />
                <p className='font-bold text-slate-800 dark:text-slate-100'>No posted jobs found</p>
                <p className='text-sm text-slate-500 dark:text-slate-400 mt-1'>Post a new job to start receiving candidate applications.</p>
                <Button onClick={() => navigate("/admin/jobs/create")} className="mt-4 rounded-lg brand-cta">
                    Post New Job
                </Button>
            </div>
        );
    }

    return (
        <div>
            {/* Mobile Card View */}
            <div className='space-y-3 md:hidden'>
                {filterJobs.map((job) => (
                    <div key={job._id} className='p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-3'>
                        <div className='flex items-start justify-between gap-2'>
                            <div className='flex items-center gap-3 min-w-0'>
                                <CompanyAvatar logo={job?.company?.logo} name={job?.company?.name} className="w-10 h-10 rounded-xl" />
                                <div className='min-w-0'>
                                    <h2 className='font-bold text-slate-900 dark:text-white capitalize truncate'>{job?.title}</h2>
                                    <p className='text-xs text-slate-500 dark:text-slate-400 capitalize truncate'>
                                        {job?.company?.name} • <MapPin className='w-3 h-3 inline text-[#fa4362]' /> {job?.location}
                                    </p>
                                </div>
                            </div>
                            <Badge variant="outline" className={`text-[11px] font-semibold shrink-0 ${getJobTypeBadgeStyle(job?.jobType)}`}>
                                {job?.jobType}
                            </Badge>
                        </div>

                        <div className='flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-700/70'>
                            <span className='text-xs font-bold text-[#0068dc] dark:text-sky-400 flex items-center gap-1'>
                                <Users className='w-3.5 h-3.5' /> {job?.applications?.length || 0} Applicants
                            </span>
                            <div className='flex items-center gap-2'>
                                <Button size="sm" variant="outline" onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)} className="rounded-lg text-xs h-8 brand-cta-outline">
                                    <Eye className='w-3.5 h-3.5 mr-1' /> Applicants
                                </Button>
                                <Button size="sm" variant="outline" onClick={() => navigate(`/admin/jobs/${job._id}/edit`)} aria-label="Edit job" className="rounded-lg text-xs h-8 brand-cta-outline">
                                    <Edit2 className='w-3.5 h-3.5' />
                                </Button>
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    disabled={deletingId === job._id}
                                    onClick={() => deleteJobHandler(job._id)}
                                    aria-label="Delete job"
                                    className="rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 h-8 px-2"
                                >
                                    <Trash2 className='w-3.5 h-3.5' />
                                </Button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Desktop Table */}
            <div className='hidden md:block overflow-x-auto'>
                <Table>
                    <TableCaption>A list of your recent posted jobs</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Company</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Type &amp; Location</TableHead>
                            <TableHead>Applicants</TableHead>
                            <TableHead>Posted</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filterJobs.map((job) => (
                            <TableRow key={job._id}>
                                <TableCell>
                                    <div className='flex items-center gap-2.5'>
                                        <CompanyAvatar logo={job?.company?.logo} name={job?.company?.name} className="w-9 h-9 rounded-lg" />
                                        <span className='font-semibold capitalize text-slate-800 dark:text-slate-200'>{job?.company?.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="font-bold capitalize text-slate-900 dark:text-white">{job?.title}</TableCell>
                                <TableCell>
                                    <div className='flex items-center gap-2'>
                                        <Badge variant="outline" className={`text-xs font-semibold ${getJobTypeBadgeStyle(job?.jobType)}`}>
                                            {job?.jobType}
                                        </Badge>
                                        <span className='text-xs text-slate-500'>{job?.location}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <button
                                        type="button"
                                        onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)}
                                        className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-[#e5f3ff] dark:bg-sky-950/60 text-[#0063d2] dark:text-sky-300 border border-sky-200 dark:border-sky-800 hover:bg-sky-100 transition cursor-pointer'
                                    >
                                        <Users className='w-3.5 h-3.5' />
                                        {job?.applications?.length || 0}
                                    </button>
                                </TableCell>
                                <TableCell className="text-slate-500 dark:text-slate-400">
                                    {job?.createdAt?.split("T")[0]}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className='inline-flex items-center gap-1.5'>
                                        <Button size="sm" variant="outline" onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)} className="rounded-lg text-xs brand-cta-outline">
                                            <Eye className='w-3.5 h-3.5 mr-1' /> Applicants
                                        </Button>
                                        <Button size="sm" variant="outline" onClick={() => navigate(`/admin/jobs/${job._id}/edit`)} className="rounded-lg text-xs brand-cta-outline">
                                            <Edit2 className='w-3.5 h-3.5 mr-1' /> Edit
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            disabled={deletingId === job._id}
                                            onClick={() => deleteJobHandler(job._id)}
                                            className="rounded-lg text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                                            title="Delete job"
                                            aria-label="Delete job"
                                        >
                                            <Trash2 className='w-3.5 h-3.5' />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

export default AdminJobsTable

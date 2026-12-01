import React, { useState } from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { APPLICATION_API_END_POINT } from '@/utils/constant'
import { setAllAppliedJobs } from '@/redux/jobSlice'
import { toast } from 'sonner'
import { getApplicationStatusStyle } from '@/utils/jobHelpers'
import { Trash2 } from 'lucide-react'

const AppliedJobTable = () => {
    const { allAppliedJobs } = useSelector(store => store.job);
    const dispatch = useDispatch();
    const [withdrawingId, setWithdrawingId] = useState(null);

    const withdrawHandler = async (applicationId) => {
        try {
            setWithdrawingId(applicationId);
            const res = await axios.delete(`${APPLICATION_API_END_POINT}/withdraw/${applicationId}`, { withCredentials: true });
            if (res.data?.success) {
                dispatch(setAllAppliedJobs(allAppliedJobs.filter(item => item._id !== applicationId)));
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to withdraw application.");
        } finally {
            setWithdrawingId(null);
        }
    };

    if (!allAppliedJobs || allAppliedJobs.length <= 0) {
        return (
            <div className="text-center py-8 text-slate-500 dark:text-slate-400 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                You haven&apos;t applied to any job yet.{" "}
                <Link to="/jobs" className="text-violet-600 dark:text-violet-400 font-semibold hover:underline">
                    Browse jobs
                </Link>
            </div>
        );
    }

    return (
        <div>
            {/* Mobile Card View */}
            <div className='space-y-3 md:hidden'>
                {allAppliedJobs.map((appliedJob) => (
                    <div key={appliedJob._id} className='p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-2.5'>
                        <div className='flex items-start justify-between gap-2'>
                            <div className='min-w-0'>
                                {appliedJob?.job?._id ? (
                                    <Link to={`/description/${appliedJob.job._id}`} className="font-bold text-slate-900 dark:text-white capitalize hover:text-violet-600 block truncate">
                                        {appliedJob.job.title}
                                    </Link>
                                ) : (
                                    <span className="text-slate-400 font-semibold">Job Removed</span>
                                )}
                                <p className='text-xs text-slate-500 dark:text-slate-400 capitalize mt-0.5'>
                                    {appliedJob?.job?.company?.name || "—"} • {appliedJob?.createdAt?.split("T")[0]}
                                </p>
                            </div>
                            <Badge variant="outline" className={`border font-bold text-[11px] shrink-0 ${getApplicationStatusStyle(appliedJob?.status)}`}>
                                {appliedJob?.status?.toUpperCase()}
                            </Badge>
                        </div>
                        {appliedJob?.status === "pending" && (
                            <div className='pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex justify-end'>
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="ghost"
                                    disabled={withdrawingId === appliedJob._id}
                                    onClick={() => withdrawHandler(appliedJob._id)}
                                    className="text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg text-xs h-8"
                                >
                                    <Trash2 className='w-3.5 h-3.5 mr-1' /> Withdraw
                                </Button>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Desktop Table */}
            <div className='hidden md:block overflow-x-auto'>
                <Table>
                    <TableCaption>A list of your applied jobs and live hiring status</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Job Role</TableHead>
                            <TableHead>Company</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {allAppliedJobs.map((appliedJob) => (
                            <TableRow key={appliedJob._id}>
                                <TableCell className="text-slate-500 dark:text-slate-400 whitespace-nowrap">
                                    {appliedJob?.createdAt?.split("T")[0]}
                                </TableCell>
                                <TableCell className="font-semibold capitalize">
                                    {appliedJob?.job?._id ? (
                                        <Link to={`/description/${appliedJob.job._id}`} className="text-slate-900 dark:text-white hover:text-violet-600 transition">
                                            {appliedJob.job.title}
                                        </Link>
                                    ) : (
                                        <span className="text-slate-400">Job Removed</span>
                                    )}
                                </TableCell>
                                <TableCell className="capitalize text-slate-700 dark:text-slate-300">
                                    {appliedJob?.job?.company?.name || "—"}
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline" className={`border font-bold text-xs ${getApplicationStatusStyle(appliedJob?.status)}`}>
                                        {appliedJob?.status?.toUpperCase()}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    {appliedJob?.status === "pending" ? (
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="ghost"
                                            disabled={withdrawingId === appliedJob._id}
                                            onClick={() => withdrawHandler(appliedJob._id)}
                                            className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg text-xs"
                                        >
                                            <Trash2 className='w-3.5 h-3.5 mr-1' />
                                            Withdraw
                                        </Button>
                                    ) : (
                                        <span className='text-xs text-slate-400'>Finalized</span>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

export default AppliedJobTable

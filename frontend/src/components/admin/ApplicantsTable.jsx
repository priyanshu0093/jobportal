import React, { useMemo, useState } from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar'
import { Check, FileText, Mail, Phone, Users, X } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { APPLICATION_API_END_POINT } from '@/utils/constant';
import { setAllApplicants } from '@/redux/applicationSlice';
import axios from 'axios';
import { getApplicationStatusStyle } from '@/utils/jobHelpers';

const ApplicantsTable = ({ statusFilter = "all", searchText = "" }) => {
    const { applicants } = useSelector(store => store.application);
    const dispatch = useDispatch();
    const [updatingId, setUpdatingId] = useState(null);

    const statusHandler = async (status, id) => {
        try {
            setUpdatingId(id);
            const res = await axios.post(
                `${APPLICATION_API_END_POINT}/status/${id}/update`,
                { status },
                { withCredentials: true }
            );
            if (res.data.success) {
                const updatedApplications = (applicants?.applications || []).map((app) =>
                    app._id === id ? { ...app, status: status.toLowerCase() } : app
                );
                dispatch(setAllApplicants({ ...applicants, applications: updatedApplications }));
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to update status.");
        } finally {
            setUpdatingId(null);
        }
    };

    const filteredApplicants = useMemo(() => {
        const list = applicants?.applications || [];
        return list.filter((item) => {
            if (statusFilter !== "all" && (item?.status || "pending").toLowerCase() !== statusFilter) {
                return false;
            }
            if (searchText.trim()) {
                const q = searchText.toLowerCase();
                const name = (item?.applicant?.fullname || "").toLowerCase();
                const email = (item?.applicant?.email || "").toLowerCase();
                return name.includes(q) || email.includes(q);
            }
            return true;
        });
    }, [applicants, statusFilter, searchText]);

    if (filteredApplicants.length === 0) {
        return (
            <div className='text-center py-12 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl'>
                <Users className='w-10 h-10 mx-auto text-violet-500 mb-3' />
                <p className='font-bold text-slate-800 dark:text-slate-100'>No matching applicants</p>
                <p className='text-sm text-slate-500 dark:text-slate-400 mt-1'>Candidates who apply will appear here with their resumes.</p>
            </div>
        );
    }

    return (
        <div>
            {/* Mobile Card View */}
            <div className='space-y-3 md:hidden'>
                {filteredApplicants.map((item) => (
                    <div key={item._id} className='p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-3'>
                        <div className='flex items-start justify-between gap-2'>
                            <div className='flex items-center gap-3 min-w-0'>
                                <Avatar className="w-10 h-10">
                                    <AvatarImage src={item?.applicant?.profile?.profilePhoto} />
                                    <AvatarFallback className="bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white font-bold">
                                        {(item?.applicant?.fullname || "U").charAt(0).toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                                <div className='min-w-0'>
                                    <h3 className='font-bold text-slate-900 dark:text-white truncate'>{item?.applicant?.fullname}</h3>
                                    <p className='text-xs text-slate-500 dark:text-slate-400 truncate'>{item?.applicant?.email}</p>
                                </div>
                            </div>
                            <Badge variant="outline" className={`text-[11px] font-bold shrink-0 ${getApplicationStatusStyle(item?.status)}`}>
                                {(item?.status || "pending").toUpperCase()}
                            </Badge>
                        </div>

                        <div className='flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300'>
                            <span><Phone className='w-3 h-3 inline mr-1' />{item?.applicant?.phoneNumber}</span>
                            {item?.applicant?.profile?.resume ? (
                                <a
                                    href={item.applicant.profile.resume}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sky-600 dark:text-sky-400 font-semibold hover:underline inline-flex items-center gap-1"
                                >
                                    <FileText className='w-3.5 h-3.5' /> Resume
                                </a>
                            ) : (
                                <span className='text-slate-400'>No Resume</span>
                            )}
                        </div>

                        <div className='flex items-center gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-700/70'>
                            <Button
                                size="sm"
                                disabled={updatingId === item._id}
                                onClick={() => statusHandler("Accepted", item._id)}
                                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs h-8"
                            >
                                <Check className='w-3.5 h-3.5 mr-1' /> Accept
                            </Button>
                            <Button
                                size="sm"
                                variant="outline"
                                disabled={updatingId === item._id}
                                onClick={() => statusHandler("Rejected", item._id)}
                                className="flex-1 text-rose-600 border-rose-200 hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-950/40 rounded-lg text-xs h-8"
                            >
                                <X className='w-3.5 h-3.5 mr-1' /> Reject
                            </Button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Desktop Table */}
            <div className='hidden md:block overflow-x-auto'>
                <Table>
                    <TableCaption>A list of recent job applicants</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Candidate</TableHead>
                            <TableHead>Contact</TableHead>
                            <TableHead>Resume</TableHead>
                            <TableHead>Applied Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Decision</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredApplicants.map((item) => (
                            <TableRow key={item._id}>
                                <TableCell>
                                    <div className='flex items-center gap-3'>
                                        <Avatar className="w-9 h-9">
                                            <AvatarImage src={item?.applicant?.profile?.profilePhoto} />
                                            <AvatarFallback className="bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white font-bold text-xs">
                                                {(item?.applicant?.fullname || "U").charAt(0).toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className='font-bold text-slate-900 dark:text-white'>{item?.applicant?.fullname}</p>
                                            <p className='text-xs text-slate-500 flex items-center gap-1'>
                                                <Mail className='w-3 h-3' /> {item?.applicant?.email}
                                            </p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="text-slate-600 dark:text-slate-300">
                                    {item?.applicant?.phoneNumber}
                                </TableCell>
                                <TableCell>
                                    {item?.applicant?.profile?.resume ? (
                                        <a
                                            className="inline-flex items-center gap-1.5 text-sky-600 dark:text-sky-400 font-semibold text-xs hover:underline"
                                            href={item.applicant.profile.resume}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <FileText className='w-3.5 h-3.5' />
                                            <span className='max-w-[160px] truncate'>{item.applicant.profile.resumeOriginalName || "View Resume"}</span>
                                        </a>
                                    ) : (
                                        <span className='text-xs text-slate-400'>NA</span>
                                    )}
                                </TableCell>
                                <TableCell className="text-slate-500 dark:text-slate-400">
                                    {item?.createdAt?.split("T")[0]}
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline" className={`font-bold text-xs ${getApplicationStatusStyle(item?.status)}`}>
                                        {(item?.status || "pending").toUpperCase()}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className='inline-flex items-center gap-1.5'>
                                        <Button
                                            size="sm"
                                            disabled={updatingId === item._id || item?.status === "accepted"}
                                            onClick={() => statusHandler("Accepted", item._id)}
                                            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs h-8 px-3"
                                        >
                                            <Check className='w-3.5 h-3.5 mr-1' /> Accept
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            disabled={updatingId === item._id || item?.status === "rejected"}
                                            onClick={() => statusHandler("Rejected", item._id)}
                                            className="text-rose-600 border-rose-200 hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-950/40 rounded-lg text-xs h-8 px-3"
                                        >
                                            <X className='w-3.5 h-3.5 mr-1' /> Reject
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

export default ApplicantsTable

import React from 'react'
import { Button } from './ui/button'
import { Bookmark, MapPin, Users, Briefcase, CheckCircle2, ArrowRight } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import useToggleSaveJob from '@/hooks/useToggleSaveJob'
import {
    daysAgoLabel,
    formatExperience,
    formatSalary,
    getCompanyGradient,
    getJobTypeBadgeStyle,
    getWorkModeBadgeStyle
} from '@/utils/jobHelpers'

const Job = ({ job }) => {
    const navigate = useNavigate();
    const { user } = useSelector((store) => store.auth);
    const { allAppliedJobs } = useSelector((store) => store.job);
    const { isJobSaved, toggleSaveJob, savingId } = useToggleSaveJob();

    const saved = isJobSaved(job?._id);
    const companyName = job?.company?.name || "Company";

    const hasApplied =
        (allAppliedJobs || []).some((app) => app?.job?._id === job?._id) ||
        (job?.applications || []).some((app) => (typeof app === 'string' ? app : app?.applicant) === user?._id);

    return (
        <div className='group p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:shadow-violet-500/10 hover:border-violet-300 dark:hover:border-violet-700 transition-all duration-200 flex flex-col justify-between'>
            <div>
                <div className='flex items-center justify-between gap-2'>
                    <span className='text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'>
                        {daysAgoLabel(job?.createdAt)}
                    </span>
                    <div className='flex items-center gap-2'>
                        {hasApplied && (
                            <span className='inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'>
                                <CheckCircle2 className='w-3 h-3' /> Applied
                            </span>
                        )}
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            disabled={savingId === job?._id}
                            onClick={(e) => toggleSaveJob(job?._id, e)}
                            className={`rounded-full w-9 h-9 transition ${
                                saved
                                    ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-500'
                                    : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-violet-600'
                            }`}
                            title={saved ? "Remove from saved" : "Save for later"}
                        >
                            <Bookmark className={`w-4 h-4 ${saved ? 'fill-amber-500' : ''}`} />
                        </Button>
                    </div>
                </div>

                <div className='flex items-center gap-3 my-4'>
                    <Avatar className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-700 shrink-0">
                        <AvatarImage src={job?.company?.logo} alt={companyName} className="object-cover" />
                        <AvatarFallback className={`rounded-xl bg-gradient-to-br ${getCompanyGradient(companyName)} text-white font-bold text-base`}>
                            {companyName.charAt(0).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                    <div className='min-w-0'>
                        <h2 className='font-bold text-base text-slate-900 dark:text-white capitalize truncate'>{companyName}</h2>
                        <p className='text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5'>
                            <MapPin className='w-3.5 h-3.5 text-orange-500 shrink-0' />
                            <span className='truncate'>{job?.location || "India"}</span>
                        </p>
                    </div>
                </div>

                <div>
                    <h1
                        onClick={() => navigate(`/description/${job?._id}`)}
                        className='font-extrabold text-lg text-slate-900 dark:text-white capitalize group-hover:text-violet-600 dark:group-hover:text-violet-400 transition cursor-pointer line-clamp-1'
                    >
                        {job?.title}
                    </h1>
                    <p className='text-sm text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed'>
                        {job?.description}
                    </p>
                </div>

                {Array.isArray(job?.requirements) && job.requirements.length > 0 && (
                    <div className='flex flex-wrap gap-1.5 mt-3'>
                        {job.requirements.slice(0, 3).map((req, idx) => (
                            <span key={idx} className='px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'>
                                {req}
                            </span>
                        ))}
                    </div>
                )}

                <div className='flex flex-wrap items-center gap-1.5 mt-4'>
                    <Badge className='bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800/60 border font-semibold text-xs' variant="outline">
                        <Users className='w-3 h-3 mr-1' /> {job?.position} Positions
                    </Badge>
                    <Badge className={`border font-semibold text-xs ${getJobTypeBadgeStyle(job?.jobType)}`} variant="outline">
                        {job?.jobType}
                    </Badge>
                    {job?.workMode && (
                        <Badge className={`border font-semibold text-xs ${getWorkModeBadgeStyle(job?.workMode)}`} variant="outline">
                            {job.workMode}
                        </Badge>
                    )}
                    <Badge className='bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-800/60 border font-bold text-xs' variant="outline">
                        {formatSalary(job?.salary)}
                    </Badge>
                </div>
            </div>

            <div className='flex items-center justify-between gap-2.5 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800'>
                <span className='text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 font-medium'>
                    <Briefcase className='w-3.5 h-3.5 text-fuchsia-500' />
                    Exp: {formatExperience(job?.experienceLevel)}
                </span>
                <div className='flex items-center gap-2'>
                    <Button
                        type="button"
                        onClick={(e) => toggleSaveJob(job?._id, e)}
                        variant="outline"
                        size="sm"
                        className={`rounded-xl text-xs font-semibold ${
                            saved
                                ? 'border-amber-300 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800'
                                : 'border-slate-200 dark:border-slate-700'
                        }`}
                    >
                        {saved ? 'Saved' : 'Save'}
                    </Button>
                    <Button
                        type="button"
                        onClick={() => navigate(`/description/${job?._id}`)}
                        size="sm"
                        className="rounded-xl gradient-btn text-xs font-bold"
                    >
                        Details <ArrowRight className='w-3.5 h-3.5 ml-1' />
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default Job

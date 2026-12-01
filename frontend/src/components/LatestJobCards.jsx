import React from 'react'
import { Badge } from './ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar'
import { Bookmark, MapPin, Users, ArrowUpRight, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import useToggleSaveJob from '@/hooks/useToggleSaveJob'
import {
    daysAgoLabel,
    formatSalary,
    getCompanyGradient,
    getJobTypeBadgeStyle,
    getWorkModeBadgeStyle
} from '@/utils/jobHelpers'

const LatestJobCards = ({ job }) => {
    const navigate = useNavigate();
    const { isJobSaved, toggleSaveJob, savingId } = useToggleSaveJob();
    const saved = isJobSaved(job?._id);
    const companyName = job?.company?.name || "Company";

    return (
        <div
            onClick={() => navigate(`/description/${job._id}`)}
            className='group relative p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:shadow-violet-500/10 hover:-translate-y-1 hover:border-violet-300 dark:hover:border-violet-700 transition-all duration-200 cursor-pointer flex flex-col justify-between'
        >
            {/* Top subtle gradient accent */}
            <div className='absolute inset-x-6 top-0 h-0.5 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity rounded-full' />

            <div>
                {/* Header */}
                <div className='flex items-start justify-between gap-3'>
                    <div className='flex items-center gap-3 min-w-0'>
                        <Avatar className='w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-700 shrink-0'>
                            <AvatarImage src={job?.company?.logo} alt={companyName} className="object-cover" />
                            <AvatarFallback className={`rounded-xl bg-gradient-to-br ${getCompanyGradient(companyName)} text-white font-bold text-base`}>
                                {companyName.charAt(0).toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                        <div className='min-w-0'>
                            <h2 className='font-bold text-sm text-slate-800 dark:text-slate-100 capitalize truncate'>
                                {companyName}
                            </h2>
                            <p className='text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5'>
                                <MapPin className='w-3.5 h-3.5 text-orange-500 shrink-0' />
                                <span className='truncate'>{job?.location || "India"}</span>
                                <span className='mx-1'>•</span>
                                <span>{daysAgoLabel(job?.createdAt)}</span>
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        disabled={savingId === job?._id}
                        onClick={(e) => toggleSaveJob(job?._id, e)}
                        className={`p-2 rounded-full border transition shrink-0 ${
                            saved
                                ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-500'
                                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 hover:text-violet-600'
                        }`}
                        title={saved ? "Remove from saved" : "Save job"}
                        aria-label={saved ? "Remove from saved" : "Save job"}
                    >
                        <Bookmark className={`w-4 h-4 ${saved ? 'fill-amber-500' : ''}`} />
                    </button>
                </div>

                {/* Title & Description */}
                <div className='mt-4'>
                    <div className='flex items-center justify-between gap-2'>
                        <h3 className='font-extrabold text-lg text-slate-900 dark:text-white capitalize group-hover:text-violet-600 dark:group-hover:text-violet-400 transition truncate'>
                            {job?.title}
                        </h3>
                        <ArrowUpRight className='w-4 h-4 text-slate-400 group-hover:text-violet-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0' />
                    </div>
                    <p className='text-sm text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed'>
                        {job?.description}
                    </p>
                </div>

                {/* Requirements preview */}
                {Array.isArray(job?.requirements) && job.requirements.length > 0 && (
                    <div className='flex flex-wrap gap-1.5 mt-3'>
                        {job.requirements.slice(0, 3).map((req, idx) => (
                            <span
                                key={idx}
                                className='px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                            >
                                {req}
                            </span>
                        ))}
                        {job.requirements.length > 3 && (
                            <span className='px-2 py-0.5 rounded-md text-[11px] font-semibold bg-violet-50 dark:bg-violet-950/50 text-violet-600 dark:text-violet-300'>
                                +{job.requirements.length - 3} more
                            </span>
                        )}
                    </div>
                )}
            </div>

            {/* Footer Badges */}
            <div className='flex flex-wrap items-center justify-between gap-2 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800'>
                <div className='flex flex-wrap items-center gap-1.5'>
                    <Badge className={`border font-semibold text-xs ${getJobTypeBadgeStyle(job?.jobType)}`} variant="outline">
                        {job?.jobType}
                    </Badge>
                    {job?.workMode && (
                        <Badge className={`border font-semibold text-xs ${getWorkModeBadgeStyle(job?.workMode)}`} variant="outline">
                            {job.workMode}
                        </Badge>
                    )}
                    <Badge className='bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-800/60 border font-bold text-xs' variant="outline">
                        <Sparkles className='w-3 h-3 mr-1 text-orange-500' />
                        {formatSalary(job?.salary)}
                    </Badge>
                </div>

                <span className='inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400'>
                    <Users className='w-3.5 h-3.5 text-sky-500' />
                    {job?.position} open
                </span>
            </div>
        </div>
    )
}

export default LatestJobCards

import { Badge } from './ui/badge'
import { Bookmark, MapPin, Users, ArrowUpRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import useToggleSaveJob from '@/hooks/useToggleSaveJob'
import CompanyAvatar from './shared/CompanyAvatar'
import {
    daysAgoLabel,
    formatSalary,
    getJobTypeBadgeStyle,
    getWorkModeBadgeStyle
} from '@/utils/jobHelpers'

const LatestJobCards = ({ job }) => {
    const navigate = useNavigate();
    const { isJobSaved, toggleSaveJob, savingId } = useToggleSaveJob();
    const saved = isJobSaved(job?._id);
    const companyName = job?.company?.name || "Company";

    return (
        <article
            className='group relative p-6 rounded-2xl editorial-card hover:border-[#0068dc] dark:hover:border-[#0077fc] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between h-full'
        >
            <div>
                <div className='flex items-start justify-between gap-3'>
                    <button
                        type="button"
                        onClick={() => navigate(`/description/${job._id}`)}
                        className='flex items-center gap-3 min-w-0 text-left cursor-pointer'
                    >
                        <CompanyAvatar logo={job?.company?.logo} name={companyName} className="w-12 h-12 rounded-xl" />
                        <div className='min-w-0'>
                            <p className='font-bold text-sm text-slate-900 dark:text-white capitalize truncate'>
                                {companyName}
                            </p>
                            <p className='text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5'>
                                <MapPin className='w-3.5 h-3.5 text-[#fa4362] shrink-0' />
                                <span className='truncate'>{job?.location || "India"}</span>
                                <span aria-hidden="true">•</span>
                                <span>{daysAgoLabel(job?.createdAt)}</span>
                            </p>
                        </div>
                    </button>

                    <button
                        type="button"
                        disabled={savingId === job?._id}
                        onClick={(e) => toggleSaveJob(job?._id, e)}
                        className={`p-2 rounded-lg border transition shrink-0 cursor-pointer ${
                            saved
                                ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-500'
                                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 hover:text-[#0068dc]'
                        }`}
                        title={saved ? "Remove from saved" : "Save job"}
                        aria-label={saved ? "Remove from saved" : "Save job"}
                    >
                        <Bookmark className={`w-4 h-4 ${saved ? 'fill-amber-500' : ''}`} />
                    </button>
                </div>

                <button
                    type="button"
                    onClick={() => navigate(`/description/${job._id}`)}
                    className='w-full text-left mt-5 cursor-pointer group/title'
                >
                    <div className='flex items-center justify-between gap-2'>
                        <h3 className='font-extrabold text-lg text-slate-900 dark:text-white capitalize group-hover:text-[#0068dc] dark:group-hover:text-sky-400 transition truncate'>
                            {job?.title}
                        </h3>
                        <ArrowUpRight className='w-4 h-4 text-slate-400 group-hover:text-[#0068dc] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0' />
                    </div>
                    <p className='text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed'>
                        {job?.description}
                    </p>
                </button>

                {Array.isArray(job?.requirements) && job.requirements.length > 0 && (
                    <div className='flex flex-wrap gap-1.5 mt-4'>
                        {job.requirements.slice(0, 3).map((req, idx) => (
                            <span
                                key={idx}
                                className='px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                            >
                                {req}
                            </span>
                        ))}
                        {job.requirements.length > 3 && (
                            <span className='px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#e5f3ff] dark:bg-sky-950/60 text-[#0063d2] dark:text-sky-300'>
                                +{job.requirements.length - 3}
                            </span>
                        )}
                    </div>
                )}
            </div>

            <div className='flex flex-wrap items-center justify-between gap-2 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800'>
                <div className='flex flex-wrap items-center gap-1.5'>
                    <Badge className={`border font-semibold text-xs ${getJobTypeBadgeStyle(job?.jobType)}`} variant="outline">
                        {job?.jobType}
                    </Badge>
                    {job?.workMode && (
                        <Badge className={`border font-semibold text-xs ${getWorkModeBadgeStyle(job?.workMode)}`} variant="outline">
                            {job.workMode}
                        </Badge>
                    )}
                    <Badge className='bg-slate-900 dark:bg-[#0068dc] text-white border-transparent font-bold text-xs'>
                        {formatSalary(job?.salary)}
                    </Badge>
                </div>

                <span className='inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400'>
                    <Users className='w-3.5 h-3.5 text-[#0068dc]' />
                    {job?.position} open
                </span>
            </div>
        </article>
    )
}

export default LatestJobCards

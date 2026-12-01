import { Button } from './ui/button'
import { Bookmark, MapPin, Users, Briefcase, CheckCircle2, ArrowRight } from 'lucide-react'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import useToggleSaveJob from '@/hooks/useToggleSaveJob'
import CompanyAvatar from './shared/CompanyAvatar'
import {
    daysAgoLabel,
    formatExperience,
    formatSalary,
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
        <article className='group p-5 rounded-2xl editorial-card hover:border-[#0068dc] dark:hover:border-[#0077fc] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between h-full'>
            <div>
                <div className='flex items-center justify-between gap-2'>
                    <span className='text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'>
                        {daysAgoLabel(job?.createdAt)}
                    </span>
                    <div className='flex items-center gap-2'>
                        {hasApplied && (
                            <span className='inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'>
                                <CheckCircle2 className='w-3 h-3' /> Applied
                            </span>
                        )}
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            disabled={savingId === job?._id}
                            onClick={(e) => toggleSaveJob(job?._id, e)}
                            aria-label={saved ? "Remove from saved jobs" : "Save job"}
                            className={`rounded-lg w-9 h-9 transition ${
                                saved
                                    ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-500'
                                    : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-[#0068dc]'
                            }`}
                            title={saved ? "Remove from saved" : "Save for later"}
                        >
                            <Bookmark className={`w-4 h-4 ${saved ? 'fill-amber-500' : ''}`} />
                        </Button>
                    </div>
                </div>

                <div className='flex items-center gap-3 my-4'>
                    <CompanyAvatar logo={job?.company?.logo} name={companyName} className="w-12 h-12 rounded-xl" />
                    <div className='min-w-0'>
                        <h2 className='font-bold text-sm text-slate-900 dark:text-white capitalize truncate'>{companyName}</h2>
                        <p className='text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5'>
                            <MapPin className='w-3.5 h-3.5 text-[#fa4362] shrink-0' />
                            <span className='truncate'>{job?.location || "India"}</span>
                        </p>
                    </div>
                </div>

                <div>
                    <button
                        type="button"
                        onClick={() => navigate(`/description/${job?._id}`)}
                        className='font-extrabold text-lg text-slate-900 dark:text-white capitalize group-hover:text-[#0068dc] dark:group-hover:text-sky-400 transition cursor-pointer text-left line-clamp-1 w-full'
                    >
                        {job?.title}
                    </button>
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
                    <Badge className='bg-[#e5f3ff] text-[#0063d2] border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800 border font-semibold text-xs' variant="outline">
                        <Users className='w-3 h-3 mr-1' /> {job?.position} Open
                    </Badge>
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
            </div>

            <div className='flex items-center justify-between gap-2.5 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800'>
                <span className='text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 font-medium'>
                    <Briefcase className='w-3.5 h-3.5 text-[#0068dc]' />
                    Exp: {formatExperience(job?.experienceLevel)}
                </span>
                <div className='flex items-center gap-2'>
                    <Button
                        type="button"
                        onClick={(e) => toggleSaveJob(job?._id, e)}
                        variant="outline"
                        size="sm"
                        className={`rounded-lg text-xs font-semibold ${
                            saved
                                ? 'border-amber-300 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800'
                                : 'brand-cta-outline'
                        }`}
                    >
                        {saved ? 'Saved' : 'Save'}
                    </Button>
                    <Button
                        type="button"
                        onClick={() => navigate(`/description/${job?._id}`)}
                        size="sm"
                        className="rounded-lg brand-cta text-xs font-bold"
                    >
                        Details <ArrowRight className='w-3.5 h-3.5 ml-1' />
                    </Button>
                </div>
            </div>
        </article>
    )
}

export default Job

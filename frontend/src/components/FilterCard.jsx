import React from 'react'
import { MapPin, Briefcase, Laptop, IndianRupee, RotateCcw, SlidersHorizontal } from 'lucide-react'
import { SALARY_RANGES } from '@/utils/jobHelpers'

const DEFAULT_LOCATIONS = ["Mumbai", "Bangalore", "Delhi NCR", "Hyderabad", "Pune"];
const JOB_TYPES = ["Full time", "Part time", "Internship", "Contract"];
const WORK_MODES = ["On-site", "Hybrid", "Remote"];

const FilterSection = ({ title, icon: Icon, iconColor, options, selected, onToggle }) => (
    <div className='py-4 border-b border-slate-100 dark:border-slate-800 last:border-b-0'>
        <h3 className='flex items-center gap-2 font-bold text-sm text-slate-800 dark:text-slate-100 mb-3'>
            <Icon className={`w-4 h-4 ${iconColor}`} />
            {title}
        </h3>
        <div className='flex flex-wrap gap-2'>
            {options.map((opt) => {
                const value = typeof opt === 'string' ? opt : opt.label;
                const active = selected?.toLowerCase() === value.toLowerCase();
                return (
                    <button
                        key={value}
                        type="button"
                        onClick={() => onToggle(active ? "" : value)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                            active
                                ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-transparent shadow-sm shadow-violet-500/20'
                                : 'bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-violet-400 hover:text-violet-700 dark:hover:text-violet-300'
                        }`}
                    >
                        {value}
                    </button>
                );
            })}
        </div>
    </div>
);

const FilterCard = ({ filters, onFilterChange, onReset, availableLocations = [], activeCount = 0 }) => {
    const locations = Array.from(
        new Set([
            ...availableLocations.filter(Boolean),
            ...DEFAULT_LOCATIONS
        ])
    );

    return (
        <aside className='w-full bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm'>
            <div className='flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800'>
                <div className='flex items-center gap-2'>
                    <div className='w-8 h-8 rounded-xl bg-violet-100 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center'>
                        <SlidersHorizontal className='w-4 h-4' />
                    </div>
                    <div>
                        <h2 className='font-extrabold text-base text-slate-900 dark:text-white'>Filters</h2>
                        {activeCount > 0 && (
                            <p className='text-[11px] font-semibold text-violet-600 dark:text-violet-400'>
                                {activeCount} active
                            </p>
                        )}
                    </div>
                </div>
                {activeCount > 0 && (
                    <button
                        type="button"
                        onClick={onReset}
                        className='inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer'
                    >
                        <RotateCcw className='w-3.5 h-3.5' />
                        Reset
                    </button>
                )}
            </div>

            <FilterSection
                title="Location"
                icon={MapPin}
                iconColor="text-orange-500"
                options={locations}
                selected={filters.location}
                onToggle={(val) => onFilterChange("location", val)}
            />

            <FilterSection
                title="Job Type"
                icon={Briefcase}
                iconColor="text-emerald-500"
                options={JOB_TYPES}
                selected={filters.jobType}
                onToggle={(val) => onFilterChange("jobType", val)}
            />

            <FilterSection
                title="Work Mode"
                icon={Laptop}
                iconColor="text-sky-500"
                options={WORK_MODES}
                selected={filters.workMode}
                onToggle={(val) => onFilterChange("workMode", val)}
            />

            <FilterSection
                title="Salary Range"
                icon={IndianRupee}
                iconColor="text-violet-500"
                options={SALARY_RANGES}
                selected={filters.salaryRange}
                onToggle={(val) => onFilterChange("salaryRange", val)}
            />
        </aside>
    )
}

export default FilterCard

import { MapPin, Briefcase, Laptop, IndianRupee, RotateCcw, SlidersHorizontal } from 'lucide-react'
import { SALARY_RANGES } from '@/utils/jobHelpers'

const DEFAULT_LOCATIONS = ["Mumbai", "Bangalore", "Delhi NCR", "Hyderabad", "Pune", "Remote"];
const JOB_TYPES = ["Full time", "Part time", "Internship", "Contract"];
const WORK_MODES = ["On-site", "Hybrid", "Remote"];

const FilterSection = ({ title, icon: Icon, iconColor, options, selected, onToggle }) => (
    <div className='py-4 border-b border-slate-100 dark:border-slate-800 last:border-b-0'>
        <h3 className='flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white mb-3'>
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
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                            active
                                ? 'bg-[#0068dc] text-white border-[#0068dc] shadow-sm shadow-[#0068dc]/20'
                                : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[#0068dc] hover:text-[#0068dc] dark:hover:text-sky-400'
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
        <aside aria-label="Job filters" className='w-full editorial-card p-5'>
            <div className='flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800'>
                <div className='flex items-center gap-2.5'>
                    <div className='w-8 h-8 rounded-lg bg-[#e5f3ff] dark:bg-sky-950/60 text-[#0068dc] dark:text-sky-400 flex items-center justify-center'>
                        <SlidersHorizontal className='w-4 h-4' />
                    </div>
                    <div>
                        <h2 className='font-extrabold text-base text-slate-900 dark:text-white'>Filters</h2>
                        {activeCount > 0 && (
                            <p className='text-[11px] font-semibold text-[#0068dc] dark:text-sky-400'>
                                {activeCount} active
                            </p>
                        )}
                    </div>
                </div>
                {activeCount > 0 && (
                    <button
                        type="button"
                        onClick={onReset}
                        className='inline-flex items-center gap-1 text-xs font-bold text-[#fa4362] hover:underline cursor-pointer'
                    >
                        <RotateCcw className='w-3.5 h-3.5' />
                        Reset
                    </button>
                )}
            </div>

            <FilterSection
                title="Location"
                icon={MapPin}
                iconColor="text-[#fa4362]"
                options={locations}
                selected={filters.location}
                onToggle={(val) => onFilterChange("location", val)}
            />

            <FilterSection
                title="Job Type"
                icon={Briefcase}
                iconColor="text-[#11b76b]"
                options={JOB_TYPES}
                selected={filters.jobType}
                onToggle={(val) => onFilterChange("jobType", val)}
            />

            <FilterSection
                title="Work Mode"
                icon={Laptop}
                iconColor="text-[#0068dc]"
                options={WORK_MODES}
                selected={filters.workMode}
                onToggle={(val) => onFilterChange("workMode", val)}
            />

            <FilterSection
                title="Salary Range"
                icon={IndianRupee}
                iconColor="text-[#ffa100]"
                options={SALARY_RANGES}
                selected={filters.salaryRange}
                onToggle={(val) => onFilterChange("salaryRange", val)}
            />
        </aside>
    )
}

export default FilterCard

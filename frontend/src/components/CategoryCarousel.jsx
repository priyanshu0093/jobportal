import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery } from '@/redux/jobSlice';
import { Code2, Server, Database, Palette, Layers, Cloud, Smartphone, LineChart, ArrowUpRight } from 'lucide-react';
import { RevealSection, StaggerGrid, StaggerItem } from './shared/MotionPrimitives';

const CATEGORIES = [
    { name: "Frontend Developer", keyword: "frontend", icon: Code2, tint: "bg-sky-50 text-[#0068dc] dark:bg-sky-950/60 dark:text-sky-400" },
    { name: "Backend Developer", keyword: "backend", icon: Server, tint: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400" },
    { name: "FullStack Developer", keyword: "fullstack", icon: Layers, tint: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-400" },
    { name: "Software Developer", keyword: "software", icon: Smartphone, tint: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400" },
    { name: "Data Science", keyword: "data", icon: Database, tint: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400" },
    { name: "Graphic Designer", keyword: "design", icon: Palette, tint: "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400" },
    { name: "DevOps & Cloud", keyword: "devops", icon: Cloud, tint: "bg-cyan-50 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-400" },
    { name: "Product Analyst", keyword: "analyst", icon: LineChart, tint: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" },
];

const CategoryCarousel = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { allJobs } = useSelector((store) => store.job);

    const countMatchingJobs = (keyword) =>
        (allJobs || []).filter((job) => {
            const hay = `${job?.title || ""} ${job?.category || ""} ${job?.description || ""}`.toLowerCase();
            return hay.includes(keyword);
        }).length;

    const searchJobHandler = (query) => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    };

    return (
        <section className='py-16 sm:py-20 bg-white dark:bg-[#080c14] border-y border-slate-200/80 dark:border-slate-800/80'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <RevealSection className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10'>
                    <div>
                        <span className='text-xs font-bold uppercase tracking-[0.16em] text-[#0068dc] dark:text-sky-400'>
                            Explore By Specialty
                        </span>
                        <h2 className='text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2'>
                            Browse Jobs by Category
                        </h2>
                    </div>
                    <p className='text-sm text-slate-600 dark:text-slate-400 max-w-md'>
                        Select a discipline to jump straight into matching roles across our open directory.
                    </p>
                </RevealSection>

                <StaggerGrid className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
                    {CATEGORIES.map((cat) => {
                        const Icon = cat.icon;
                        const count = countMatchingJobs(cat.keyword);
                        return (
                            <StaggerItem key={cat.name}>
                                <button
                                    type="button"
                                    onClick={() => searchJobHandler(cat.keyword)}
                                    className='w-full group p-5 rounded-2xl bg-slate-50/70 dark:bg-[#0f1624] border border-slate-200/90 dark:border-slate-800 hover:border-[#0068dc] dark:hover:border-[#0077fc] hover:bg-white dark:hover:bg-[#131d30] hover:shadow-lg hover:shadow-[#0068dc]/5 transition-all duration-200 text-left cursor-pointer flex flex-col justify-between gap-5'
                                >
                                    <div className='flex items-start justify-between'>
                                        <div className={`w-11 h-11 rounded-xl ${cat.tint} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                                            <Icon className='w-5 h-5' />
                                        </div>
                                        <ArrowUpRight className='w-4 h-4 text-slate-400 group-hover:text-[#0068dc] dark:group-hover:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all' />
                                    </div>

                                    <div>
                                        <h3 className='font-bold text-base text-slate-900 dark:text-white group-hover:text-[#0068dc] dark:group-hover:text-sky-400 transition-colors'>
                                            {cat.name}
                                        </h3>
                                        <p className='text-xs font-medium text-slate-500 dark:text-slate-400 mt-1'>
                                            {count} {count === 1 ? 'open role' : 'open roles'}
                                        </p>
                                    </div>
                                </button>
                            </StaggerItem>
                        );
                    })}
                </StaggerGrid>
            </div>
        </section>
    )
}

export default CategoryCarousel

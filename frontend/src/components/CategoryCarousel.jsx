import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery } from '@/redux/jobSlice';
import { Code2, Server, Database, Palette, Layers, Cloud, Smartphone, LineChart } from 'lucide-react';

const categories = [
    { name: "Frontend Developer", icon: Code2, gradient: "from-violet-500 to-indigo-500", bg: "bg-violet-50 dark:bg-violet-950/40 border-violet-200/70 dark:border-violet-800/60" },
    { name: "Backend Developer", icon: Server, gradient: "from-emerald-500 to-teal-500", bg: "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200/70 dark:border-emerald-800/60" },
    { name: "FullStack Developer", icon: Layers, gradient: "from-fuchsia-500 to-pink-500", bg: "bg-fuchsia-50 dark:bg-fuchsia-950/40 border-fuchsia-200/70 dark:border-fuchsia-800/60" },
    { name: "Software Developer", icon: Smartphone, gradient: "from-sky-500 to-blue-500", bg: "bg-sky-50 dark:bg-sky-950/40 border-sky-200/70 dark:border-sky-800/60" },
    { name: "Data Science", icon: Database, gradient: "from-amber-500 to-orange-500", bg: "bg-amber-50 dark:bg-amber-950/40 border-amber-200/70 dark:border-amber-800/60" },
    { name: "Graphic Designer", icon: Palette, gradient: "from-rose-500 to-pink-500", bg: "bg-rose-50 dark:bg-rose-950/40 border-rose-200/70 dark:border-rose-800/60" },
    { name: "DevOps & Cloud", icon: Cloud, gradient: "from-cyan-500 to-sky-600", bg: "bg-cyan-50 dark:bg-cyan-950/40 border-cyan-200/70 dark:border-cyan-800/60" },
    { name: "Product Analyst", icon: LineChart, gradient: "from-indigo-500 to-purple-600", bg: "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200/70 dark:border-indigo-800/60" },
];

const CategoryCarousel = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = (query) => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    };

    return (
        <section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10'>
            <div className='text-center mb-6'>
                <span className='text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400'>
                    Browse By Specialty
                </span>
                <h2 className='text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1'>
                    Popular Career <span className='gradient-text'>Categories</span>
                </h2>
            </div>

            <div className='px-12 sm:px-14'>
                <Carousel className="w-full max-w-5xl mx-auto">
                    <CarouselContent className="-ml-3">
                        {categories.map((cat) => {
                            const Icon = cat.icon;
                            return (
                                <CarouselItem key={cat.name} className="pl-3 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                                    <button
                                        type="button"
                                        onClick={() => searchJobHandler(cat.name)}
                                        className={`w-full group flex items-center gap-3 p-3.5 rounded-2xl border ${cat.bg} hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-left cursor-pointer`}
                                    >
                                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.gradient} text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform`}>
                                            <Icon className='w-5 h-5' />
                                        </div>
                                        <span className='font-bold text-sm text-slate-800 dark:text-slate-100 truncate'>
                                            {cat.name}
                                        </span>
                                    </button>
                                </CarouselItem>
                            );
                        })}
                    </CarouselContent>
                    <CarouselPrevious className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:bg-violet-50" />
                    <CarouselNext className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:bg-violet-50" />
                </Carousel>
            </div>
        </section>
    )
}

export default CategoryCarousel

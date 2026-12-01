import { useState, useEffect } from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar'
import {
    LogOut,
    User2,
    Menu,
    X,
    Moon,
    Sun,
    Briefcase,
    PlusCircle,
    Building2,
    Bookmark,
    ChevronDown,
    Search,
    Laptop,
    GraduationCap,
    ArrowUpRight
} from 'lucide-react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { setSearchedQuery } from '@/redux/jobSlice'
import { toast } from 'sonner'
import { AnimatePresence, motion } from 'framer-motion'

const Navbar = () => {
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const [isOpen, setIsOpen] = useState(false);
    const [exploreOpen, setExploreOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        if (localStorage.getItem("theme") === "dark") {
            document.documentElement.classList.add("dark");
            setDarkMode(true);
        }
        const onScroll = () => setScrolled(window.scrollY > 12);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const toggleDarkMode = () => {
        if (darkMode) {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        } else {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        }
        setDarkMode(!darkMode);
    };

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
            if (res.data?.success) {
                dispatch(setUser(null));
                navigate("/");
                toast.success(res.data.message || "Logged out successfully");
            }
        } catch (error) {
            dispatch(setUser(null));
            navigate("/");
            toast.success("Logged out successfully");
        }
    };

    const quickExplore = (query, path = "/browse") => {
        dispatch(setSearchedQuery(query));
        setExploreOpen(false);
        setIsOpen(false);
        navigate(path);
    };

    const isActive = (path) => location.pathname === path;
    const savedCount = user?.savedJobs?.length || 0;

    const navItemClass = (path) =>
        `relative px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
            isActive(path)
                ? 'text-[#0068dc] dark:text-sky-400 bg-[#e5f3ff]/80 dark:bg-sky-950/50'
                : 'text-slate-700 dark:text-slate-200 hover:text-[#0068dc] dark:hover:text-sky-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
        }`;

    return (
        <header
            className={`sticky top-0 z-50 transition-all duration-300 border-b ${
                scrolled
                    ? 'bg-white/95 dark:bg-[#080c14]/95 backdrop-blur-xl border-slate-200/90 dark:border-slate-800/90 shadow-sm'
                    : 'bg-white/90 dark:bg-[#080c14]/90 backdrop-blur-lg border-slate-200/70 dark:border-slate-800/70'
            }`}
        >
            <div className='flex items-center justify-between mx-auto max-w-7xl h-16 sm:h-[72px] px-4 sm:px-6 lg:px-8'>

                {/* Brand Logo */}
                <Link
                    to={user?.role === 'recruiter' ? '/admin/companies' : '/'}
                    className='flex items-center gap-2.5 group'
                >
                    <div className='w-9 h-9 rounded-xl bg-[#080c14] dark:bg-[#0068dc] flex items-center justify-center text-white shadow-md shadow-[#0068dc]/20 group-hover:bg-[#0068dc] transition-colors'>
                        <Briefcase className='w-4.5 h-4.5' />
                    </div>
                    <div className='leading-none'>
                        <span className='text-xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display'>
                            Job<span className='text-[#0068dc] dark:text-[#0077fc]'>Portal</span>
                        </span>
                        <span className='block text-[10px] font-bold tracking-[0.16em] uppercase text-slate-400 dark:text-slate-500 mt-0.5'>
                            Talent Network
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav aria-label="Main navigation" className='hidden md:flex items-center gap-1'>
                    {user && user.role === 'recruiter' ? (
                        <>
                            <Link to="/admin/companies" className={navItemClass('/admin/companies')}>
                                Companies
                            </Link>
                            <Link to="/admin/jobs" className={navItemClass('/admin/jobs')}>
                                Manage Jobs
                            </Link>
                            <Link to="/admin/jobs/create" className={navItemClass('/admin/jobs/create')}>
                                Post Job
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link to="/" className={navItemClass('/')}>
                                Home
                            </Link>
                            <Link to="/jobs" className={navItemClass('/jobs')}>
                                Find Jobs
                            </Link>

                            {/* Interactive Dropdown inspired by Comrade */}
                            <Popover open={exploreOpen} onOpenChange={setExploreOpen}>
                                <PopoverTrigger asChild>
                                    <button
                                        type="button"
                                        className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                                            isActive('/browse')
                                                ? 'text-[#0068dc] dark:text-sky-400 bg-[#e5f3ff]/80 dark:bg-sky-950/50'
                                                : 'text-slate-700 dark:text-slate-200 hover:text-[#0068dc] dark:hover:text-sky-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                                        }`}
                                    >
                                        <span>Explore</span>
                                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${exploreOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                </PopoverTrigger>
                                <PopoverContent align="start" className="w-80 p-3 rounded-2xl bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800 shadow-2xl">
                                    <div className='space-y-1'>
                                        <button
                                            type="button"
                                            onClick={() => quickExplore("", "/browse")}
                                            className='w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 transition text-left cursor-pointer group'
                                        >
                                            <div className='w-9 h-9 rounded-lg bg-[#e5f3ff] dark:bg-sky-950 text-[#0068dc] dark:text-sky-400 flex items-center justify-center shrink-0'>
                                                <Search className='w-4 h-4' />
                                            </div>
                                            <div className='flex-1 min-w-0'>
                                                <p className='text-sm font-bold text-slate-900 dark:text-white flex items-center justify-between'>
                                                    Browse Directory
                                                    <ArrowUpRight className='w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition' />
                                                </p>
                                                <p className='text-xs text-slate-500 dark:text-slate-400'>Search across all open roles and skills</p>
                                            </div>
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => quickExplore("Remote", "/browse")}
                                            className='w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 transition text-left cursor-pointer group'
                                        >
                                            <div className='w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0'>
                                                <Laptop className='w-4 h-4' />
                                            </div>
                                            <div className='flex-1 min-w-0'>
                                                <p className='text-sm font-bold text-slate-900 dark:text-white flex items-center justify-between'>
                                                    Remote Opportunities
                                                    <ArrowUpRight className='w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition' />
                                                </p>
                                                <p className='text-xs text-slate-500 dark:text-slate-400'>Work-from-anywhere engineering &amp; design</p>
                                            </div>
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => quickExplore("Internship", "/browse")}
                                            className='w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 transition text-left cursor-pointer group'
                                        >
                                            <div className='w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0'>
                                                <GraduationCap className='w-4 h-4' />
                                            </div>
                                            <div className='flex-1 min-w-0'>
                                                <p className='text-sm font-bold text-slate-900 dark:text-white flex items-center justify-between'>
                                                    Internships &amp; Early Career
                                                    <ArrowUpRight className='w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition' />
                                                </p>
                                                <p className='text-xs text-slate-500 dark:text-slate-400'>Launch your tech career with top teams</p>
                                            </div>
                                        </button>
                                    </div>
                                </PopoverContent>
                            </Popover>

                            <Link to="/browse" className={navItemClass('/browse')}>
                                Browse
                            </Link>
                        </>
                    )}
                </nav>

                {/* Right Controls */}
                <div className='hidden md:flex items-center gap-2.5'>
                    <button
                        type="button"
                        onClick={toggleDarkMode}
                        className='p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 transition text-slate-700 dark:text-slate-200 cursor-pointer'
                        title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                        aria-label="Toggle color theme"
                    >
                        {darkMode ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} className="text-[#0068dc]" />}
                    </button>

                    {!user ? (
                        <div className='flex gap-2 items-center'>
                            <Link to="/login">
                                <Button variant="outline" className="rounded-lg font-semibold brand-cta-outline px-4">
                                    Sign In
                                </Button>
                            </Link>
                            <Link to="/signup">
                                <Button className="rounded-lg brand-cta font-semibold px-5">
                                    Get Started
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2.5">
                            {user?.role === 'student' && (
                                <Link
                                    to="/profile"
                                    className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#e5f3ff] dark:bg-sky-950/60 text-[#0063d2] dark:text-sky-300 border border-sky-200 dark:border-sky-800/70 hover:bg-sky-100 transition"
                                >
                                    <Bookmark className="w-3.5 h-3.5 fill-[#0068dc] text-[#0068dc] dark:fill-sky-400 dark:text-sky-400" />
                                    <span>Saved ({savedCount})</span>
                                </Link>
                            )}

                            <Popover>
                                <PopoverTrigger asChild>
                                    <button
                                        type="button"
                                        className='flex items-center gap-2 cursor-pointer p-1 pr-3 rounded-full bg-slate-100/80 dark:bg-slate-800/80 hover:bg-slate-200/70 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition'
                                    >
                                        <Avatar className="w-8 h-8 ring-2 ring-[#0068dc]/30">
                                            <AvatarImage src={user?.profile?.profilePhoto} alt={user?.fullname} />
                                            <AvatarFallback className="bg-[#0068dc] text-white font-bold text-xs">
                                                {user?.fullname ? user.fullname.charAt(0).toUpperCase() : "U"}
                                            </AvatarFallback>
                                        </Avatar>
                                        <span className='font-semibold text-sm text-slate-800 dark:text-slate-100 max-w-[110px] truncate'>
                                            {user?.fullname}
                                        </span>
                                    </button>
                                </PopoverTrigger>

                                <PopoverContent align="end" className="w-76 p-4 bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800 shadow-2xl rounded-2xl">
                                    <div className='flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3'>
                                        <Avatar className="w-11 h-11 ring-2 ring-[#0068dc]/30">
                                            <AvatarImage src={user?.profile?.profilePhoto} />
                                            <AvatarFallback className="bg-[#0068dc] text-white font-bold">
                                                {user?.fullname ? user.fullname.charAt(0).toUpperCase() : "U"}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="overflow-hidden">
                                            <h4 className='font-bold text-slate-900 dark:text-white truncate'>{user?.fullname}</h4>
                                            <p className='text-xs text-slate-500 dark:text-slate-400 truncate'>{user?.email}</p>
                                            <span className="inline-block mt-1 px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold rounded bg-[#e5f3ff] dark:bg-sky-950 text-[#0063d2] dark:text-sky-300">
                                                {user?.role}
                                            </span>
                                        </div>
                                    </div>

                                    <div className='mt-3 space-y-1 text-sm font-medium'>
                                        {user?.role === 'student' ? (
                                            <Link to="/profile" className='flex items-center justify-between py-2 px-3 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-200 transition'>
                                                <span className='flex items-center gap-2'>
                                                    <User2 size={17} className="text-[#0068dc]" /> Profile &amp; Applications
                                                </span>
                                                <span className='text-xs px-2 py-0.5 rounded bg-[#e5f3ff] dark:bg-sky-950 text-[#0063d2] dark:text-sky-300 font-bold'>
                                                    {savedCount} saved
                                                </span>
                                            </Link>
                                        ) : (
                                            <>
                                                <Link to="/admin/companies/create" className='flex items-center gap-2 py-2 px-3 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-200 transition'>
                                                    <Building2 size={17} className="text-[#0068dc]" /> Register Company
                                                </Link>
                                                <Link to="/admin/jobs/create" className='flex items-center gap-2 py-2 px-3 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-200 transition'>
                                                    <PlusCircle size={17} className="text-emerald-600" /> Post New Job
                                                </Link>
                                            </>
                                        )}

                                        <button
                                            type="button"
                                            onClick={logoutHandler}
                                            className='w-full flex items-center gap-2 py-2 px-3 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition font-semibold text-left cursor-pointer'
                                        >
                                            <LogOut size={17} /> Logout
                                        </button>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Controls */}
                <div className='md:hidden flex items-center gap-2'>
                    <button
                        type="button"
                        onClick={toggleDarkMode}
                        className='p-2 rounded-lg bg-slate-100 dark:bg-slate-800 transition'
                        aria-label="Toggle theme"
                    >
                        {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-[#0068dc]" />}
                    </button>

                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                        aria-label="Toggle navigation menu"
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Animated Mobile Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className='md:hidden overflow-hidden px-4 pb-5 bg-white dark:bg-[#080c14] text-slate-800 dark:text-slate-200 border-t border-slate-200 dark:border-slate-800'
                    >
                        <div className='flex flex-col gap-1 pt-3'>
                            {user && user.role === 'recruiter' ? (
                                <>
                                    <Link to="/admin/companies" onClick={() => setIsOpen(false)} className={navItemClass('/admin/companies')}>Companies</Link>
                                    <Link to="/admin/jobs" onClick={() => setIsOpen(false)} className={navItemClass('/admin/jobs')}>Manage Jobs</Link>
                                    <Link to="/admin/jobs/create" onClick={() => setIsOpen(false)} className={navItemClass('/admin/jobs/create')}>Post Job</Link>
                                </>
                            ) : (
                                <>
                                    <Link to="/" onClick={() => setIsOpen(false)} className={navItemClass('/')}>Home</Link>
                                    <Link to="/jobs" onClick={() => setIsOpen(false)} className={navItemClass('/jobs')}>Find Jobs</Link>
                                    <Link to="/browse" onClick={() => setIsOpen(false)} className={navItemClass('/browse')}>Browse Directory</Link>
                                </>
                            )}
                        </div>

                        {!user ? (
                            <div className='flex flex-col gap-2 pt-4 mt-3 border-t border-slate-200 dark:border-slate-800'>
                                <Link to="/login" onClick={() => setIsOpen(false)}>
                                    <Button variant="outline" className="w-full rounded-lg brand-cta-outline">Sign In</Button>
                                </Link>
                                <Link to="/signup" onClick={() => setIsOpen(false)}>
                                    <Button className="brand-cta w-full rounded-lg">Get Started</Button>
                                </Link>
                            </div>
                        ) : (
                            <div className='flex flex-col gap-2 pt-4 mt-3 border-t border-slate-200 dark:border-slate-800'>
                                <div className='flex items-center gap-3 p-2.5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200/70 dark:border-slate-800'>
                                    <Avatar className="w-10 h-10">
                                        <AvatarImage src={user?.profile?.profilePhoto} />
                                        <AvatarFallback className="bg-[#0068dc] text-white font-bold">
                                            {user?.fullname ? user.fullname.charAt(0).toUpperCase() : "U"}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="overflow-hidden">
                                        <h4 className='font-bold text-sm truncate'>{user?.fullname}</h4>
                                        <span className="text-xs text-[#0068dc] dark:text-sky-400 font-semibold capitalize">{user?.role}</span>
                                    </div>
                                </div>

                                {user?.role === 'student' && (
                                    <Link to="/profile" onClick={() => setIsOpen(false)}>
                                        <Button variant="outline" className="w-full justify-start gap-2 rounded-lg">
                                            <User2 size={17} /> Profile &amp; Saved ({savedCount})
                                        </Button>
                                    </Link>
                                )}

                                <Button
                                    onClick={() => { setIsOpen(false); logoutHandler(); }}
                                    className="w-full bg-rose-600 hover:bg-rose-700 text-white rounded-lg flex items-center justify-center gap-2"
                                >
                                    <LogOut size={17} /> Logout
                                </Button>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}

export default Navbar

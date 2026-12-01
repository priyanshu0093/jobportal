import React, { useState, useEffect } from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar'
import { LogOut, User2, Menu, X, Moon, Sun, Briefcase, PlusCircle, Building2, Bookmark, Sparkles } from 'lucide-react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const Navbar = () => {
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const [isOpen, setIsOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        if (localStorage.getItem("theme") === "dark") {
            document.documentElement.classList.add("dark");
            setDarkMode(true);
        }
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

    const isActive = (path) => location.pathname === path;
    const savedCount = user?.savedJobs?.length || 0;

    const linkClass = (path) =>
        `px-3 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
            isActive(path)
                ? 'bg-gradient-to-r from-violet-600/15 to-fuchsia-600/15 text-violet-700 dark:text-violet-300 ring-1 ring-violet-500/30'
                : 'text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
        }`;

    const NavLinks = ({ onNavigate }) => (
        <>
            {user && user.role === 'recruiter' ? (
                <>
                    <Link to="/admin/companies" onClick={onNavigate} className={linkClass('/admin/companies')}>
                        Companies
                    </Link>
                    <Link to="/admin/jobs" onClick={onNavigate} className={linkClass('/admin/jobs')}>
                        Manage Jobs
                    </Link>
                    <Link to="/admin/jobs/create" onClick={onNavigate} className={linkClass('/admin/jobs/create')}>
                        Post Job
                    </Link>
                </>
            ) : (
                <>
                    <Link to="/" onClick={onNavigate} className={linkClass('/')}>
                        Home
                    </Link>
                    <Link to="/jobs" onClick={onNavigate} className={linkClass('/jobs')}>
                        Jobs
                    </Link>
                    <Link to="/browse" onClick={onNavigate} className={linkClass('/browse')}>
                        Browse
                    </Link>
                </>
            )}
        </>
    );

    return (
        <header className='sticky top-0 z-50 bg-white/85 dark:bg-slate-950/85 backdrop-blur-xl border-b border-slate-200/70 dark:border-slate-800/80 shadow-sm'>
            <div className='h-1 w-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-500' />
            <div className='flex items-center justify-between mx-auto max-w-7xl h-16 px-4 sm:px-6 lg:px-8'>

                {/* Brand Logo */}
                <Link to={user?.role === 'recruiter' ? '/admin/companies' : '/'} className='flex items-center gap-2.5 group'>
                    <div className='w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 via-purple-600 to-orange-500 flex items-center justify-center text-white shadow-md shadow-violet-500/25 group-hover:scale-105 transition-transform'>
                        <Briefcase className='w-5 h-5' />
                    </div>
                    <div className='leading-none'>
                        <h1 className='text-xl font-extrabold text-slate-900 dark:text-white tracking-tight'>
                            Job<span className='gradient-text'>Portal</span>
                        </h1>
                        <span className='text-[10px] font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-500 hidden sm:block'>
                            Career Hub
                        </span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className='hidden md:flex items-center gap-2'>
                    <nav className='flex items-center gap-1 mr-2'>
                        <NavLinks />
                    </nav>

                    {/* Dark Mode Toggle */}
                    <button
                        onClick={toggleDarkMode}
                        className='p-2 rounded-full bg-slate-100 dark:bg-slate-800/90 hover:bg-violet-100 dark:hover:bg-slate-700 transition text-slate-600 dark:text-slate-300'
                        title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                        aria-label="Toggle theme"
                    >
                        {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-violet-600" />}
                    </button>

                    {!user ? (
                        <div className='flex gap-2.5 items-center ml-2'>
                            <Link to="/login">
                                <Button variant="outline" className="rounded-full border-slate-300 dark:border-slate-700 hover:border-violet-400 dark:text-slate-200">
                                    Login
                                </Button>
                            </Link>
                            <Link to="/signup">
                                <Button className="rounded-full gradient-btn px-5">
                                    <Sparkles className='w-4 h-4 mr-1.5' />
                                    Signup
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3 ml-2">
                            {user?.role === 'student' && (
                                <Link
                                    to="/profile"
                                    className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60 hover:bg-amber-100 transition"
                                    title="View saved and applied jobs"
                                >
                                    <Bookmark className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                                    <span>Saved ({savedCount})</span>
                                </Link>
                            )}

                            <Popover>
                                <PopoverTrigger asChild>
                                    <button className='flex items-center gap-2 cursor-pointer p-1 pr-3 rounded-full bg-slate-100/80 dark:bg-slate-800/80 hover:bg-violet-50 dark:hover:bg-slate-800 border border-slate-200/70 dark:border-slate-700 transition'>
                                        <Avatar className="w-8 h-8 ring-2 ring-violet-500/40">
                                            <AvatarImage src={user?.profile?.profilePhoto} alt={user?.fullname} />
                                            <AvatarFallback className="bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white font-bold text-xs">
                                                {user?.fullname ? user.fullname.charAt(0).toUpperCase() : "U"}
                                            </AvatarFallback>
                                        </Avatar>
                                        <span className='font-semibold text-sm text-slate-800 dark:text-slate-200 max-w-[110px] truncate'>
                                            {user?.fullname}
                                        </span>
                                    </button>
                                </PopoverTrigger>

                                <PopoverContent className="w-80 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl rounded-2xl">
                                    <div className='flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3'>
                                        <Avatar className="w-12 h-12 ring-2 ring-violet-500/40">
                                            <AvatarImage src={user?.profile?.profilePhoto} />
                                            <AvatarFallback className="bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white font-bold text-lg">
                                                {user?.fullname ? user.fullname.charAt(0).toUpperCase() : "U"}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="overflow-hidden">
                                            <h4 className='font-bold text-slate-900 dark:text-white truncate'>{user?.fullname}</h4>
                                            <p className='text-xs text-slate-500 dark:text-slate-400 truncate'>{user?.email}</p>
                                            <span className="inline-block mt-1 px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-bold rounded-full bg-gradient-to-r from-violet-100 to-fuchsia-100 dark:from-violet-950 dark:to-fuchsia-950 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800">
                                                {user?.role}
                                            </span>
                                        </div>
                                    </div>

                                    <div className='mt-3 space-y-1 text-sm font-medium'>
                                        {user?.role === 'student' ? (
                                            <Link to="/profile" className='flex items-center justify-between py-2 px-3 hover:bg-violet-50 dark:hover:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-200 transition'>
                                                <span className='flex items-center gap-2'>
                                                    <User2 size={17} className="text-violet-600 dark:text-violet-400" /> View Profile & Applied
                                                </span>
                                                <span className='text-xs px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 font-semibold'>
                                                    {savedCount} saved
                                                </span>
                                            </Link>
                                        ) : (
                                            <>
                                                <Link to="/admin/companies/create" className='flex items-center gap-2 py-2 px-3 hover:bg-violet-50 dark:hover:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-200 transition'>
                                                    <Building2 size={17} className="text-violet-600 dark:text-violet-400" /> Register Company
                                                </Link>
                                                <Link to="/admin/jobs/create" className='flex items-center gap-2 py-2 px-3 hover:bg-violet-50 dark:hover:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-200 transition'>
                                                    <PlusCircle size={17} className="text-fuchsia-600 dark:text-fuchsia-400" /> Post New Job
                                                </Link>
                                            </>
                                        )}

                                        <button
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

                {/* Mobile Menu Button */}
                <div className='md:hidden flex items-center gap-2'>
                    <button
                        onClick={toggleDarkMode}
                        className='p-2 rounded-full bg-slate-100 dark:bg-slate-800 transition'
                        aria-label="Toggle theme"
                    >
                        {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-violet-600" />}
                    </button>

                    <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200" aria-label="Toggle menu">
                        {isOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className='md:hidden px-4 pb-5 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 space-y-4 border-t border-slate-200 dark:border-slate-800 pt-3'>
                    <div className='flex flex-col gap-1.5'>
                        <NavLinks onNavigate={() => setIsOpen(false)} />
                    </div>

                    {!user ? (
                        <div className='flex flex-col gap-2 pt-3 border-t border-slate-200 dark:border-slate-800'>
                            <Link to="/login" onClick={() => setIsOpen(false)}>
                                <Button variant="outline" className="w-full rounded-xl">Login</Button>
                            </Link>
                            <Link to="/signup" onClick={() => setIsOpen(false)}>
                                <Button className="gradient-btn w-full rounded-xl">Signup</Button>
                            </Link>
                        </div>
                    ) : (
                        <div className='flex flex-col gap-2 pt-3 border-t border-slate-200 dark:border-slate-800'>
                            <div className='flex items-center gap-3 p-2.5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200/70 dark:border-slate-800'>
                                <Avatar className="w-10 h-10 ring-2 ring-violet-500/40">
                                    <AvatarImage src={user?.profile?.profilePhoto} />
                                    <AvatarFallback className="bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white font-bold">
                                        {user?.fullname ? user.fullname.charAt(0).toUpperCase() : "U"}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="overflow-hidden">
                                    <h4 className='font-semibold text-sm truncate'>{user?.fullname}</h4>
                                    <span className="text-xs text-violet-600 dark:text-violet-400 font-semibold capitalize">{user?.role}</span>
                                </div>
                            </div>

                            {user?.role === 'student' && (
                                <Link to="/profile" onClick={() => setIsOpen(false)}>
                                    <Button variant="outline" className="w-full justify-start gap-2 rounded-xl">
                                        <User2 size={17} /> View Profile & Saved ({savedCount})
                                    </Button>
                                </Link>
                            )}

                            <Button
                                onClick={() => { setIsOpen(false); logoutHandler(); }}
                                className="w-full bg-rose-600 hover:bg-rose-700 text-white rounded-xl flex items-center justify-center gap-2"
                            >
                                <LogOut size={17} /> Logout
                            </Button>
                        </div>
                    )}
                </div>
            )}
        </header>
    )
}

export default Navbar

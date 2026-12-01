import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import Footer from '../shared/Footer'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading, setUser } from '@/redux/authSlice'
import { ArrowRight, Building2, Eye, EyeOff, GraduationCap, Loader2, Sparkles, Zap } from 'lucide-react'

const DEMO_ACCOUNTS = [
    {
        label: "Demo Candidate",
        email: "candidate@jobportal.com",
        password: "Password@123",
        role: "student",
        icon: GraduationCap,
        accent: "from-violet-600 to-indigo-600",
        cardStyle: "border-violet-200/80 dark:border-violet-800/70 bg-violet-50/50 dark:bg-violet-950/30 hover:border-violet-400 hover:bg-violet-50 dark:hover:bg-violet-950/50",
        badgeStyle: "text-violet-700 dark:text-violet-300 bg-white dark:bg-slate-900 border-violet-200 dark:border-violet-800",
    },
    {
        label: "Demo Recruiter",
        email: "recruiter@jobportal.com",
        password: "Password@123",
        role: "recruiter",
        icon: Building2,
        accent: "from-fuchsia-600 to-orange-500",
        cardStyle: "border-fuchsia-200/80 dark:border-fuchsia-800/70 bg-fuchsia-50/50 dark:bg-fuchsia-950/30 hover:border-fuchsia-400 hover:bg-fuchsia-50 dark:hover:bg-fuchsia-950/50",
        badgeStyle: "text-fuchsia-700 dark:text-fuchsia-300 bg-white dark:bg-slate-900 border-fuchsia-200 dark:border-fuchsia-800",
    },
];

const Login = () => {
    const [input, setInput] = useState({
        email: "",
        password: "",
        role: "student",
    });
    const [showPassword, setShowPassword] = useState(false);
    const { loading, user } = useSelector(store => store.auth);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const performLogin = async (credentials) => {
        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_END_POINT}/login`, credentials, {
                headers: { "Content-Type": "application/json" },
                withCredentials: true,
            });
            if (res.data.success) {
                dispatch(setUser(res.data.user));
                navigate(res.data.user?.role === 'recruiter' ? "/admin/companies" : "/");
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Invalid login credentials.");
        } finally {
            dispatch(setLoading(false));
        }
    };

    const submitHandler = (e) => {
        e.preventDefault();
        performLogin(input);
    };

    const demoLoginHandler = (account) => {
        const credentials = {
            email: account.email,
            password: account.password,
            role: account.role,
        };
        setInput(credentials);
        performLogin(credentials);
    };

    useEffect(() => {
        if (user) {
            navigate(user.role === 'recruiter' ? "/admin/companies" : "/");
        }
    }, [user, navigate]);

    return (
        <div className='min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950'>
            <Navbar />
            <main className='flex-1 flex items-center justify-center px-4 py-10'>
                <div className='w-full max-w-4xl grid grid-cols-1 md:grid-cols-5 overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl shadow-violet-500/10'>
                    {/* Left Colorful Showcase */}
                    <div className='md:col-span-2 bg-gradient-to-br from-violet-600 via-purple-600 to-orange-500 p-6 sm:p-8 text-white flex flex-col justify-between'>
                        <div>
                            <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold'>
                                <Sparkles className='w-3.5 h-3.5' /> Welcome Back
                            </span>
                            <h2 className='text-2xl sm:text-3xl font-extrabold mt-4 leading-tight'>
                                Step back into your career journey
                            </h2>
                            <p className='text-white/85 text-sm mt-3 leading-relaxed'>
                                Track your applications, discover saved openings, or manage your company&apos;s hiring pipeline.
                            </p>
                        </div>

                        <div className='mt-6 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 space-y-2 text-xs text-white/95'>
                            <p className='font-bold uppercase tracking-wider text-white/80 flex items-center gap-1.5'>
                                <Zap className='w-3.5 h-3.5 text-amber-300' /> Pre-loaded Demo Data
                            </p>
                            <p>Use either demo account on the right to explore real companies, job listings, applications, and saved jobs right away.</p>
                        </div>
                    </div>

                    {/* Right Form */}
                    <div className='md:col-span-3 p-6 sm:p-8 space-y-5'>
                        <form onSubmit={submitHandler} className='space-y-4'>
                            <div>
                                <h1 className='font-extrabold text-2xl text-slate-900 dark:text-white'>Sign In</h1>
                                <p className='text-sm text-slate-500 dark:text-slate-400 mt-1'>Enter your credentials or pick a demo account below</p>
                            </div>

                            <div>
                                <Label htmlFor="login-email">Email</Label>
                                <Input
                                    id="login-email"
                                    type="email"
                                    value={input.email}
                                    name="email"
                                    onChange={changeEventHandler}
                                    placeholder="you@example.com"
                                    className="mt-1.5"
                                    required
                                />
                            </div>

                            <div>
                                <Label htmlFor="login-password">Password</Label>
                                <div className='relative mt-1.5'>
                                    <Input
                                        id="login-password"
                                        type={showPassword ? "text" : "password"}
                                        value={input.password}
                                        name="password"
                                        onChange={changeEventHandler}
                                        placeholder="Enter your password"
                                        className="pr-10"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600'
                                        aria-label="Toggle password visibility"
                                    >
                                        {showPassword ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
                                    </button>
                                </div>
                            </div>

                            <div>
                                <Label className="mb-2 block">Account Role</Label>
                                <div className='grid grid-cols-2 gap-3'>
                                    <button
                                        type="button"
                                        onClick={() => setInput({ ...input, role: 'student' })}
                                        className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition cursor-pointer ${
                                            input.role === 'student'
                                                ? 'border-violet-500 bg-violet-50 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300 ring-1 ring-violet-500'
                                                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                                        }`}
                                    >
                                        <GraduationCap className='w-5 h-5 shrink-0' />
                                        <div>
                                            <p className='text-sm font-bold'>Candidate</p>
                                            <p className='text-[11px] opacity-75'>Find &amp; apply</p>
                                        </div>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setInput({ ...input, role: 'recruiter' })}
                                        className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition cursor-pointer ${
                                            input.role === 'recruiter'
                                                ? 'border-fuchsia-500 bg-fuchsia-50 dark:bg-fuchsia-950/50 text-fuchsia-700 dark:text-fuchsia-300 ring-1 ring-fuchsia-500'
                                                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                                        }`}
                                    >
                                        <Building2 className='w-5 h-5 shrink-0' />
                                        <div>
                                            <p className='text-sm font-bold'>Recruiter</p>
                                            <p className='text-[11px] opacity-75'>Hire talent</p>
                                        </div>
                                    </button>
                                </div>
                            </div>

                            <Button type="submit" disabled={loading} className="w-full gradient-btn rounded-xl py-5 font-bold">
                                {loading ? <><Loader2 className='mr-2 h-4 w-4 animate-spin' /> Signing In...</> : "Login"}
                            </Button>
                        </form>

                        {/* Quick Demo Accounts */}
                        <div className='pt-4 space-y-3'>
                            <div className='relative flex items-center'>
                                <div className='flex-grow border-t border-slate-200 dark:border-slate-800' />
                                <span className='px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500'>
                                    Or 1-Click Demo Login
                                </span>
                                <div className='flex-grow border-t border-slate-200 dark:border-slate-800' />
                            </div>

                            <div className='space-y-2.5'>
                                {DEMO_ACCOUNTS.map((account) => {
                                    const Icon = account.icon;
                                    return (
                                        <button
                                            key={account.role}
                                            type="button"
                                            disabled={loading}
                                            onClick={() => demoLoginHandler(account)}
                                            className={`group w-full px-3.5 py-2.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${account.cardStyle}`}
                                        >
                                            <div className='flex items-center gap-3 min-w-0'>
                                                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${account.accent} text-white flex items-center justify-center shrink-0 shadow-sm`}>
                                                    <Icon className='w-4 h-4' />
                                                </div>
                                                <div className='min-w-0'>
                                                    <p className='text-sm font-bold text-slate-900 dark:text-white leading-tight'>
                                                        {account.label}
                                                    </p>
                                                    <p className='text-xs font-mono text-slate-500 dark:text-slate-400 truncate mt-0.5'>
                                                        {account.email} • {account.password}
                                                    </p>
                                                </div>
                                            </div>

                                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border shrink-0 transition-transform group-hover:translate-x-0.5 ${account.badgeStyle}`}>
                                                Login <ArrowRight className='w-3.5 h-3.5' />
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <p className='text-sm text-center text-slate-600 dark:text-slate-400'>
                            Don&apos;t have an account?{" "}
                            <Link to="/signup" className='text-violet-600 dark:text-violet-400 font-bold hover:underline'>
                                Create account
                            </Link>
                        </p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Login

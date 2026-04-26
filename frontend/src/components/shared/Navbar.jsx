import React, { useState, useEffect } from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Avatar, AvatarImage } from '../ui/avatar'
import { LogOut, User2, Menu, X, Moon, Sun } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const Navbar = () => {
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [isOpen, setIsOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    // Dark mode persistence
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
            if (res.data.success) {
                dispatch(setUser(null));
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error.response.data.message);
        }
    }

    const NavLinks = () => (
        <>
            {
                user && user.role === 'recruiter' ? (
                    <>
                        <Link to="/admin/companies">Companies</Link>
                        <Link to="/admin/jobs">Jobs</Link>
                    </>
                ) : (
                    <>
                        <Link to="/">Home</Link>
                        <Link to="/jobs">Jobs</Link>
                        <Link to="/browse">Browse</Link>
                    </>
                )
            }
        </>
    );

    return (
        <div className='sticky top-0 z-50 bg-gray-100 dark:bg-gray-900 border-b shadow-sm transition'>
            <div className='flex items-center justify-between mx-auto max-w-7xl h-16 px-4'>

                {/* Logo */}
                <h1 className='text-2xl font-bold text-gray-800 dark:text-white'>
                    Job<span className='text-[#6A38C2]'>Portal</span>
                </h1>

                {/* Desktop Menu */}
                <div className='hidden md:flex items-center gap-8 text-gray-700 dark:text-gray-200 font-medium'>
                    <NavLinks />

                    {/* Dark Mode */}
                    <button onClick={toggleDarkMode}>
                        {darkMode ? <Sun size={20}/> : <Moon size={20}/>}
                    </button>

                    {
                        !user ? (
                            <div className='flex gap-3'>
                                <Link to="/login">
                                    <Button variant="outline">Login</Button>
                                </Link>
                                <Link to="/signup">
                                    <Button className="bg-[#6A38C2] hover:bg-[#5b30a6]">
                                        Signup
                                    </Button>
                                </Link>
                            </div>
                        ) : (
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Avatar className="cursor-pointer">
                                        <AvatarImage src={user?.profile?.profilePhoto} />
                                    </Avatar>
                                </PopoverTrigger>

                                <PopoverContent className="w-80 dark:bg-gray-800">
                                    <div className='flex items-center gap-3 border-b pb-3'>
                                        <Avatar>
                                            <AvatarImage src={user?.profile?.profilePhoto} />
                                        </Avatar>
                                        <div>
                                            <h4 className='font-semibold'>{user?.fullname}</h4>
                                            <p className='text-sm text-gray-500'>{user?.profile?.bio}</p>
                                        </div>
                                    </div>

                                    <div className='mt-3'>
                                        {
                                            user?.role === 'student' && (
                                                <Link to="/profile" className='flex gap-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded px-2'>
                                                    <User2 size={18}/> View Profile
                                                </Link>
                                            )
                                        }

                                        <div onClick={logoutHandler}
                                             className='flex gap-2 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 rounded px-2 cursor-pointer'>
                                            <LogOut size={18}/> Logout
                                        </div>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        )
                    }
                </div>

                {/* Mobile Menu Button */}
                <div className='md:hidden flex items-center gap-3'>
                    <button onClick={toggleDarkMode}>
                        {darkMode ? <Sun size={20}/> : <Moon size={20}/>}
                    </button>

                    <button onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={24}/> : <Menu size={24}/>}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className='md:hidden px-4 pb-4 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 space-y-3'>
                    
                    <div className='flex flex-col gap-3 font-medium'>
                        <NavLinks />
                    </div>

                    {
                        !user ? (
                            <div className='flex flex-col gap-2'>
                                <Link to="/login">
                                    <Button variant="outline" className="w-full">Login</Button>
                                </Link>
                                <Link to="/signup">
                                    <Button className="bg-[#6A38C2] w-full">Signup</Button>
                                </Link>
                            </div>
                        ) : (
                            <div className='flex flex-col gap-2'>
                                <Link to="/profile">
                                    <Button variant="outline" className="w-full">Profile</Button>
                                </Link>
                                <Button onClick={logoutHandler} className="w-full bg-red-500">
                                    Logout
                                </Button>
                            </div>
                        )
                    }
                </div>
            )}
        </div>
    )
}

export default Navbar
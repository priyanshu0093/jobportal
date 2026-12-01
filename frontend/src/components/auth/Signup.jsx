import { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import { Building2, CheckCircle2, Eye, EyeOff, GraduationCap, Loader2, Upload, UserPlus } from "lucide-react";
import { motion } from "framer-motion";
import { EASE_PREMIUM } from "@/utils/motion";

const Signup = () => {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "student",
    file: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const { loading, user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("password", input.password);
    formData.append("role", input.role);
    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      const message = error?.response?.data?.message || error.message || "Something went wrong";
      toast.error(message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    if (user) {
      navigate(user.role === "recruiter" ? "/admin/companies" : "/");
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f6f7] dark:bg-[#080c14]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-10 sm:py-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_PREMIUM }}
          className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-5 overflow-hidden rounded-3xl bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-900/10"
        >
          {/* Left Showcase */}
          <div className="md:col-span-2 obsidian-grid-bg p-7 sm:p-8 text-white flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-sky-300">
                <UserPlus className="w-3.5 h-3.5" /> Join JobPortal
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold mt-5 leading-tight">
                Launch your career or build your <span className="brand-gradient-text">dream team</span>
              </h1>
              <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                Create an account to apply for verified positions, bookmark opportunities, or publish roles for your company.
              </p>
            </div>
            <ul className="space-y-3 text-xs text-slate-300 mt-8">
              <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-[#11b76b] shrink-0" /> Upload PDF resume &amp; showcase skills</li>
              <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-[#11b76b] shrink-0" /> Real-time application decision tracking</li>
              <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-[#11b76b] shrink-0" /> Dedicated recruiter company &amp; job pipeline</li>
            </ul>
          </div>

          {/* Right Form */}
          <form onSubmit={submitHandler} className="md:col-span-3 p-6 sm:p-8 space-y-4">
            <div>
              <h2 className="font-extrabold text-2xl text-slate-900 dark:text-white">Create Account</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Get started in under a minute</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label htmlFor="signup-name">Full Name</Label>
                <Input id="signup-name" type="text" value={input.fullname} name="fullname" onChange={changeEventHandler} placeholder="Priyanshu Kumar" className="mt-1 rounded-lg" required />
              </div>
              <div>
                <Label htmlFor="signup-phone">Phone Number</Label>
                <Input id="signup-phone" type="text" value={input.phoneNumber} name="phoneNumber" onChange={changeEventHandler} placeholder="9876543210" className="mt-1 rounded-lg" required />
              </div>
            </div>

            <div>
              <Label htmlFor="signup-email">Email Address</Label>
              <Input id="signup-email" type="email" value={input.email} name="email" onChange={changeEventHandler} placeholder="you@example.com" className="mt-1 rounded-lg" required />
            </div>

            <div>
              <Label htmlFor="signup-password">Password</Label>
              <div className="relative mt-1">
                <Input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  value={input.password}
                  name="password"
                  onChange={changeEventHandler}
                  placeholder="Create a strong password"
                  className="pr-10 rounded-lg"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <Label className="mb-2 block">I am signing up as</Label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setInput({ ...input, role: "student" })}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition cursor-pointer ${
                    input.role === "student"
                      ? "border-[#0068dc] bg-[#e5f3ff]/70 dark:bg-sky-950/50 text-[#0063d2] dark:text-sky-300 ring-1 ring-[#0068dc]"
                      : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  <GraduationCap className="w-5 h-5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold">Candidate</p>
                    <p className="text-[11px] opacity-80">Looking for jobs</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setInput({ ...input, role: "recruiter" })}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition cursor-pointer ${
                    input.role === "recruiter"
                      ? "border-[#0068dc] bg-[#e5f3ff]/70 dark:bg-sky-950/50 text-[#0063d2] dark:text-sky-300 ring-1 ring-[#0068dc]"
                      : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  <Building2 className="w-5 h-5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold">Recruiter</p>
                    <p className="text-[11px] opacity-80">Hiring talent</p>
                  </div>
                </button>
              </div>
            </div>

            <div>
              <Label htmlFor="signup-photo" className="flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5 text-[#0068dc]" /> Profile Photo (Optional)
              </Label>
              <Input id="signup-photo" accept="image/*" type="file" onChange={changeFileHandler} className="mt-1 cursor-pointer text-xs rounded-lg" />
            </div>

            <Button type="submit" disabled={loading} className="w-full brand-cta rounded-lg py-5 font-bold">
              {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating Account...</> : "Create Account"}
            </Button>

            <p className="text-sm text-center text-slate-600 dark:text-slate-400">
              Already have an account?{" "}
              <Link to="/login" className="text-[#0068dc] dark:text-sky-400 font-bold hover:underline">
                Sign In
              </Link>
            </p>
          </form>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default Signup;

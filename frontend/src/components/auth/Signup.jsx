import React, { useEffect, useState } from "react";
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
import { Building2, Eye, EyeOff, GraduationCap, Loader2, Sparkles, Upload } from "lucide-react";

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
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-5 overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl shadow-violet-500/10">
          {/* Left Showcase */}
          <div className="md:col-span-2 bg-gradient-to-br from-fuchsia-600 via-violet-600 to-indigo-700 p-8 text-white flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" /> Join JobPortal
              </span>
              <h2 className="text-3xl font-extrabold mt-4 leading-tight">
                Launch your career or build your dream team
              </h2>
              <p className="text-white/85 text-sm mt-3 leading-relaxed">
                Create a free account to apply for top openings, save jobs, or publish listings for your company.
              </p>
            </div>
            <ul className="space-y-2.5 text-xs text-white/90 mt-8">
              <li className="flex items-center gap-2">✓ Upload PDF resume &amp; showcase skills</li>
              <li className="flex items-center gap-2">✓ Instant application status tracking</li>
              <li className="flex items-center gap-2">✓ Full recruiter company &amp; applicant tools</li>
            </ul>
          </div>

          {/* Right Form */}
          <form onSubmit={submitHandler} className="md:col-span-3 p-6 sm:p-8 space-y-4">
            <div>
              <h1 className="font-extrabold text-2xl text-slate-900 dark:text-white">Create Account</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Get started in under a minute</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label htmlFor="signup-name">Full Name</Label>
                <Input id="signup-name" type="text" value={input.fullname} name="fullname" onChange={changeEventHandler} placeholder="Priyanshu Kumar" className="mt-1" required />
              </div>
              <div>
                <Label htmlFor="signup-phone">Phone Number</Label>
                <Input id="signup-phone" type="text" value={input.phoneNumber} name="phoneNumber" onChange={changeEventHandler} placeholder="9876543210" className="mt-1" required />
              </div>
            </div>

            <div>
              <Label htmlFor="signup-email">Email</Label>
              <Input id="signup-email" type="email" value={input.email} name="email" onChange={changeEventHandler} placeholder="you@example.com" className="mt-1" required />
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
                  className="pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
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
                      ? "border-violet-500 bg-violet-50 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300 ring-1 ring-violet-500"
                      : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  <GraduationCap className="w-5 h-5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold">Candidate</p>
                    <p className="text-[11px] opacity-75">Looking for jobs</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setInput({ ...input, role: "recruiter" })}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition cursor-pointer ${
                    input.role === "recruiter"
                      ? "border-fuchsia-500 bg-fuchsia-50 dark:bg-fuchsia-950/50 text-fuchsia-700 dark:text-fuchsia-300 ring-1 ring-fuchsia-500"
                      : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  <Building2 className="w-5 h-5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold">Recruiter</p>
                    <p className="text-[11px] opacity-75">Hiring talent</p>
                  </div>
                </button>
              </div>
            </div>

            <div>
              <Label htmlFor="signup-photo" className="flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5 text-violet-500" /> Profile Photo (Optional)
              </Label>
              <Input id="signup-photo" accept="image/*" type="file" onChange={changeFileHandler} className="mt-1 cursor-pointer text-xs" />
            </div>

            <Button type="submit" disabled={loading} className="w-full gradient-btn rounded-xl py-5 font-bold">
              {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating Account...</> : "Create Account"}
            </Button>

            <p className="text-sm text-center text-slate-600 dark:text-slate-400">
              Already have an account?{" "}
              <Link to="/login" className="text-violet-600 dark:text-violet-400 font-bold hover:underline">
                Login
              </Link>
            </p>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Signup;

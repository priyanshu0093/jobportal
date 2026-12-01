import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import Footer from '../shared/Footer'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { COMPANY_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useDispatch } from 'react-redux'
import { setSingleCompany } from '@/redux/companySlice'
import { ArrowLeft, Building2, Loader2 } from 'lucide-react'

const CompanyCreate = () => {
    const navigate = useNavigate();
    const [companyName, setCompanyName] = useState("");
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();

    const registerNewCompany = async (e) => {
        e.preventDefault();
        if (!companyName.trim()) {
            toast.error("Please enter a company name.");
            return;
        }
        try {
            setLoading(true);
            const res = await axios.post(`${COMPANY_API_END_POINT}/register`, { companyName: companyName.trim() }, {
                headers: { 'Content-Type': 'application/json' },
                withCredentials: true
            });
            if (res?.data?.success) {
                dispatch(setSingleCompany(res.data.company));
                toast.success(res.data.message);
                navigate(`/admin/companies/${res.data.company._id}`);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to register company.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950'>
            <Navbar />
            <main className='flex-1 max-w-2xl w-full mx-auto px-4 py-10'>
                <button
                    type="button"
                    onClick={() => navigate("/admin/companies")}
                    className='inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-violet-600 mb-6 cursor-pointer'
                >
                    <ArrowLeft className='w-4 h-4' /> Back to companies
                </button>

                <form onSubmit={registerNewCompany} className='rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-lg shadow-violet-500/5 space-y-6'>
                    <div className='flex items-center gap-3'>
                        <div className='w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white flex items-center justify-center shadow-md'>
                            <Building2 className='w-6 h-6' />
                        </div>
                        <div>
                            <h1 className='font-extrabold text-2xl text-slate-900 dark:text-white'>Register Your Company</h1>
                            <p className='text-sm text-slate-500 dark:text-slate-400'>You can update logo, location, and details on the next step.</p>
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="companyName">Company Name</Label>
                        <Input
                            id="companyName"
                            type="text"
                            className="mt-1.5"
                            placeholder="e.g. Acme Tech, Microsoft, Razorpay"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            required
                        />
                    </div>

                    <div className='flex flex-col-reverse sm:flex-row items-center gap-3 pt-2'>
                        <Button type="button" variant="outline" onClick={() => navigate("/admin/companies")} className="w-full sm:w-auto rounded-xl">
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading} className="w-full sm:w-auto gradient-btn rounded-xl px-6 font-bold">
                            {loading ? <><Loader2 className='w-4 h-4 mr-2 animate-spin' /> Creating...</> : "Continue to Setup"}
                        </Button>
                    </div>
                </form>
            </main>
            <Footer />
        </div>
    )
}

export default CompanyCreate

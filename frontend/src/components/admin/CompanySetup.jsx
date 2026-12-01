import { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import Footer from '../shared/Footer'
import { Button } from '../ui/button'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import axios from 'axios'
import { COMPANY_API_END_POINT } from '@/utils/constant'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useSelector } from 'react-redux'
import useGetCompanyById from '@/hooks/useGetCompanyById'
import CompanyAvatar from '../shared/CompanyAvatar'

const CompanySetup = () => {
    const params = useParams();
    useGetCompanyById(params.id);
    const [input, setInput] = useState({
        name: "",
        description: "",
        website: "",
        location: "",
        file: null
    });
    const { singleCompany } = useSelector(store => store.company);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const changeFileHandler = (e) => {
        const file = e.target.files?.[0];
        setInput({ ...input, file });
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("name", input.name);
        formData.append("description", input.description);
        formData.append("website", input.website);
        formData.append("location", input.location);
        if (input.file instanceof File) {
            formData.append("file", input.file);
        }
        try {
            setLoading(true);
            const res = await axios.put(`${COMPANY_API_END_POINT}/update/${params.id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                withCredentials: true
            });
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/companies");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to update company.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (singleCompany) {
            setInput({
                name: singleCompany.name || "",
                description: singleCompany.description || "",
                website: singleCompany.website || "",
                location: singleCompany.location || "",
                file: null
            });
        }
    }, [singleCompany]);

    return (
        <div className='min-h-screen flex flex-col bg-[#f5f6f7] dark:bg-[#080c14]'>
            <Navbar />
            <main className='flex-1 max-w-2xl w-full mx-auto px-4 py-8'>
                <form onSubmit={submitHandler} className='editorial-card p-6 sm:p-8 space-y-6'>
                    <div className='flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800'>
                        <div className='flex items-center gap-3'>
                            <Button type="button" onClick={() => navigate("/admin/companies")} variant="outline" size="sm" className="rounded-lg brand-cta-outline">
                                <ArrowLeft className='w-4 h-4 mr-1' /> Back
                            </Button>
                            <h1 className='font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white'>Company Setup</h1>
                        </div>
                        <CompanyAvatar logo={singleCompany?.logo} name={input.name || "C"} className='w-12 h-12 rounded-xl' />
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                        <div>
                            <Label htmlFor="comp-name">Company Name</Label>
                            <Input id="comp-name" type="text" name="name" value={input.name} onChange={changeEventHandler} className="mt-1 rounded-lg" required />
                        </div>
                        <div>
                            <Label htmlFor="comp-location">Headquarters / Location</Label>
                            <Input id="comp-location" type="text" name="location" value={input.location} onChange={changeEventHandler} placeholder="Mumbai, India" className="mt-1 rounded-lg" />
                        </div>
                        <div className='sm:col-span-2'>
                            <Label htmlFor="comp-website">Website URL</Label>
                            <Input id="comp-website" type="text" name="website" value={input.website} onChange={changeEventHandler} placeholder="https://company.com" className="mt-1 rounded-lg" />
                        </div>
                        <div className='sm:col-span-2'>
                            <Label htmlFor="comp-desc">About the Company</Label>
                            <textarea
                                id="comp-desc"
                                name="description"
                                rows={3}
                                value={input.description}
                                onChange={changeEventHandler}
                                placeholder="Describe your company mission, culture, and products..."
                                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0063d2]"
                            />
                        </div>
                        <div className='sm:col-span-2'>
                            <Label htmlFor="comp-logo">Company Logo</Label>
                            <Input id="comp-logo" type="file" accept="image/*" onChange={changeFileHandler} className="mt-1 cursor-pointer rounded-lg" />
                        </div>
                    </div>

                    <Button type="submit" disabled={loading} className="w-full brand-cta rounded-lg py-5 font-bold">
                        {loading ? <><Loader2 className='mr-2 h-4 w-4 animate-spin' /> Saving Changes...</> : "Save Company Details"}
                    </Button>
                </form>
            </main>
            <Footer />
        </div>
    )
}

export default CompanySetup

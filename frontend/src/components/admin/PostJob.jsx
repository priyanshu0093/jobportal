import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import Footer from '../shared/Footer'
import JobForm from './JobForm'
import axios from 'axios'
import { JOB_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'
import useGetAllCompanies from '@/hooks/useGetAllCompanies'

const PostJob = () => {
    useGetAllCompanies();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleCreateJob = async (formData) => {
        if (!formData.companyId) {
            toast.error("Please select a company.");
            return;
        }
        try {
            setLoading(true);
            const res = await axios.post(`${JOB_API_END_POINT}/post`, formData, {
                headers: { 'Content-Type': 'application/json' },
                withCredentials: true
            });
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/jobs");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to post job.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950'>
            <Navbar />
            <main className='flex-1 max-w-3xl w-full mx-auto px-4 py-8'>
                <JobForm mode="create" onSubmit={handleCreateJob} loading={loading} />
            </main>
            <Footer />
        </div>
    )
}

export default PostJob

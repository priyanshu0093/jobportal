import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import Footer from '../shared/Footer'
import JobForm from './JobForm'
import axios from 'axios'
import { JOB_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useNavigate, useParams } from 'react-router-dom'
import useGetAllCompanies from '@/hooks/useGetAllCompanies'

const EditJob = () => {
    useGetAllCompanies();
    const { id } = useParams();
    const navigate = useNavigate();
    const [jobData, setJobData] = useState(null);
    const [fetching, setFetching] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                setFetching(true);
                const res = await axios.get(`${JOB_API_END_POINT}/get/${id}`, { withCredentials: true });
                if (res.data?.success) {
                    setJobData(res.data.job);
                }
            } catch (error) {
                toast.error("Failed to load job details.");
            } finally {
                setFetching(false);
            }
        };
        fetchJob();
    }, [id]);

    const handleUpdateJob = async (formData) => {
        try {
            setSaving(true);
            const res = await axios.put(`${JOB_API_END_POINT}/update/${id}`, formData, {
                headers: { 'Content-Type': 'application/json' },
                withCredentials: true
            });
            if (res.data?.success) {
                toast.success(res.data.message);
                navigate("/admin/jobs");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to update job.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className='min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950'>
            <Navbar />
            <main className='flex-1 max-w-3xl w-full mx-auto px-4 py-8'>
                {fetching ? (
                    <div className='rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 animate-pulse h-96' />
                ) : (
                    <JobForm mode="edit" initialData={jobData} onSubmit={handleUpdateJob} loading={saving} />
                )}
            </main>
            <Footer />
        </div>
    )
}

export default EditJob

import React, { useEffect, useState } from 'react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useSelector } from 'react-redux'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { ArrowLeft, Briefcase, Loader2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const JOB_TYPES = ["Full time", "Part time", "Internship", "Contract"];
const WORK_MODES = ["On-site", "Hybrid", "Remote"];
const CATEGORIES = ["Engineering", "Frontend Developer", "Backend Developer", "FullStack Developer", "Data Science", "Design", "Product", "DevOps"];

const JobForm = ({ initialData = null, onSubmit, loading = false, mode = "create" }) => {
    const navigate = useNavigate();
    const { companies } = useSelector(store => store.company);

    const [input, setInput] = useState({
        title: "",
        description: "",
        requirements: "",
        salary: "",
        location: "",
        jobType: "Full time",
        workMode: "On-site",
        category: "Engineering",
        experience: "",
        position: 1,
        companyId: ""
    });

    useEffect(() => {
        if (initialData) {
            setInput({
                title: initialData.title || "",
                description: initialData.description || "",
                requirements: Array.isArray(initialData.requirements)
                    ? initialData.requirements.join(", ")
                    : (initialData.requirements || ""),
                salary: initialData.salary ?? "",
                location: initialData.location || "",
                jobType: initialData.jobType || "Full time",
                workMode: initialData.workMode || "On-site",
                category: initialData.category || "Engineering",
                experience: initialData.experienceLevel ?? "",
                position: initialData.position ?? 1,
                companyId: initialData.company?._id || initialData.company || ""
            });
        } else if (companies?.length === 1) {
            setInput(prev => (prev.companyId ? prev : { ...prev, companyId: companies[0]._id }));
        }
    }, [initialData, companies]);

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(input);
    };

    const requirementTags = String(input.requirements)
        .split(",")
        .map(s => s.trim())
        .filter(Boolean);

    return (
        <form onSubmit={handleSubmit} className='rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-lg space-y-6'>
            <div className='flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800'>
                <div className='flex items-center gap-3'>
                    <Button type="button" variant="outline" size="sm" onClick={() => navigate("/admin/jobs")} className="rounded-xl">
                        <ArrowLeft className='w-4 h-4 mr-1' /> Back
                    </Button>
                    <div className='flex items-center gap-2.5'>
                        <div className='w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white flex items-center justify-center'>
                            <Briefcase className='w-5 h-5' />
                        </div>
                        <div>
                            <h1 className='font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white'>
                                {mode === "edit" ? "Edit Job Listing" : "Post a New Job"}
                            </h1>
                            <p className='text-xs text-slate-500 dark:text-slate-400'>
                                Fill out clear job details to attract qualified candidates
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div>
                    <Label htmlFor="job-title">Job Title</Label>
                    <Input id="job-title" type="text" name="title" value={input.title} onChange={changeEventHandler} placeholder="e.g. Senior React Developer" className="mt-1" required />
                </div>

                <div>
                    <Label>Company</Label>
                    {companies?.length > 0 ? (
                        <Select
                            value={input.companyId}
                            onValueChange={(val) => setInput({ ...input, companyId: val })}
                        >
                            <SelectTrigger className="mt-1 w-full">
                                <SelectValue placeholder="Select a Company" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {companies.map((company) => (
                                        <SelectItem key={company._id} value={company._id}>
                                            {company.name}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    ) : (
                        <p className='text-xs text-rose-600 font-semibold mt-2'>No companies registered yet.</p>
                    )}
                </div>

                <div className='sm:col-span-2'>
                    <Label htmlFor="job-desc">Job Description</Label>
                    <textarea
                        id="job-desc"
                        name="description"
                        rows={4}
                        value={input.description}
                        onChange={changeEventHandler}
                        placeholder="Describe responsibilities, tech stack, and impact..."
                        className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        required
                    />
                </div>

                <div className='sm:col-span-2'>
                    <Label htmlFor="job-req">Required Skills (comma separated)</Label>
                    <Input
                        id="job-req"
                        type="text"
                        name="requirements"
                        value={input.requirements}
                        onChange={changeEventHandler}
                        placeholder="React, Node.js, MongoDB, REST APIs"
                        className="mt-1"
                        required
                    />
                    {requirementTags.length > 0 && (
                        <div className='flex flex-wrap gap-1.5 mt-2'>
                            {requirementTags.map((tag, i) => (
                                <span key={i} className='px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300'>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                <div>
                    <Label htmlFor="job-salary">Salary (e.g. 12 or 12-18 LPA)</Label>
                    <Input id="job-salary" type="text" name="salary" value={input.salary} onChange={changeEventHandler} placeholder="e.g. 12" className="mt-1" required />
                </div>

                <div>
                    <Label htmlFor="job-location">Location</Label>
                    <Input id="job-location" type="text" name="location" value={input.location} onChange={changeEventHandler} placeholder="e.g. Mumbai / Bangalore / Remote" className="mt-1" required />
                </div>

                <div>
                    <Label>Job Type</Label>
                    <Select value={input.jobType} onValueChange={(val) => setInput({ ...input, jobType: val })}>
                        <SelectTrigger className="mt-1 w-full">
                            <SelectValue placeholder="Select Job Type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                {JOB_TYPES.map((t) => (
                                    <SelectItem key={t} value={t}>{t}</SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>

                <div>
                    <Label>Work Mode</Label>
                    <Select value={input.workMode} onValueChange={(val) => setInput({ ...input, workMode: val })}>
                        <SelectTrigger className="mt-1 w-full">
                            <SelectValue placeholder="Select Work Mode" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                {WORK_MODES.map((m) => (
                                    <SelectItem key={m} value={m}>{m}</SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>

                <div>
                    <Label>Category</Label>
                    <Select value={input.category} onValueChange={(val) => setInput({ ...input, category: val })}>
                        <SelectTrigger className="mt-1 w-full">
                            <SelectValue placeholder="Select Category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                {CATEGORIES.map((c) => (
                                    <SelectItem key={c} value={c}>{c}</SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>

                <div className='grid grid-cols-2 gap-3'>
                    <div>
                        <Label htmlFor="job-exp">Experience (yrs)</Label>
                        <Input id="job-exp" type="text" name="experience" value={input.experience} onChange={changeEventHandler} placeholder="0-3" className="mt-1" required />
                    </div>
                    <div>
                        <Label htmlFor="job-pos">Openings</Label>
                        <Input id="job-pos" type="number" min="1" name="position" value={input.position} onChange={changeEventHandler} className="mt-1" required />
                    </div>
                </div>
            </div>

            <Button type="submit" disabled={loading || companies?.length === 0} className="w-full gradient-btn rounded-xl py-5 font-bold">
                {loading ? (
                    <><Loader2 className='mr-2 h-4 w-4 animate-spin' /> {mode === "edit" ? "Updating Job..." : "Publishing Job..."}</>
                ) : (
                    mode === "edit" ? "Save Job Changes" : "Publish New Job"
                )}
            </Button>

            {companies.length === 0 && (
                <p className='text-xs text-rose-600 font-bold text-center'>
                    *Please register a company first before posting a job.
                </p>
            )}
        </form>
    )
}

export default JobForm

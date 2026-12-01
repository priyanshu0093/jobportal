import React, { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog'
import { Label } from './ui/label'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Loader2 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const UpdateProfileDialog = ({ open, setOpen }) => {
    const [loading, setLoading] = useState(false);
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();

    const [input, setInput] = useState({
        fullname: "",
        email: "",
        phoneNumber: "",
        bio: "",
        skills: "",
        resumeFile: null,
        photoFile: null
    });

    useEffect(() => {
        if (user && open) {
            setInput({
                fullname: user.fullname || "",
                email: user.email || "",
                phoneNumber: user.phoneNumber || "",
                bio: user.profile?.bio || "",
                skills: Array.isArray(user.profile?.skills) ? user.profile.skills.join(", ") : "",
                resumeFile: null,
                photoFile: null
            });
        }
    }, [user, open]);

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const baseForm = new FormData();
            baseForm.append("fullname", input.fullname);
            baseForm.append("email", input.email);
            baseForm.append("phoneNumber", input.phoneNumber);
            baseForm.append("bio", input.bio);
            baseForm.append("skills", input.skills);
            if (input.resumeFile) {
                baseForm.append("file", input.resumeFile);
            } else if (input.photoFile) {
                baseForm.append("file", input.photoFile);
            }

            let res = await axios.post(`${USER_API_END_POINT}/profile/update`, baseForm, {
                headers: { 'Content-Type': 'multipart/form-data' },
                withCredentials: true
            });

            // If user selected both resume and photo, upload photo in a second request
            if (input.resumeFile && input.photoFile && res.data?.success) {
                const photoForm = new FormData();
                photoForm.append("file", input.photoFile);
                res = await axios.post(`${USER_API_END_POINT}/profile/update`, photoForm, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                    withCredentials: true
                });
            }

            if (res.data?.success) {
                dispatch(setUser(res.data.user));
                toast.success(res.data.message);
                setOpen(false);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to update profile.");
        } finally {
            setLoading(false);
        }
    };

    const skillTags = input.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-[500px] bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-2xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-extrabold text-slate-900 dark:text-white">
                        Update <span className="gradient-text">Candidate Profile</span>
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={submitHandler} className="space-y-4 mt-2">
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                        <div>
                            <Label htmlFor="fullname">Full Name</Label>
                            <Input id="fullname" name="fullname" type="text" value={input.fullname} onChange={changeEventHandler} className="mt-1" required />
                        </div>
                        <div>
                            <Label htmlFor="phoneNumber">Phone Number</Label>
                            <Input id="phoneNumber" name="phoneNumber" value={input.phoneNumber} onChange={changeEventHandler} className="mt-1" required />
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" name="email" type="email" value={input.email} onChange={changeEventHandler} className="mt-1" required />
                    </div>

                    <div>
                        <Label htmlFor="bio">Bio / Headline</Label>
                        <textarea
                            id="bio"
                            name="bio"
                            rows={2}
                            value={input.bio}
                            onChange={changeEventHandler}
                            placeholder="Full-stack developer passionate about building scalable web apps..."
                            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        />
                    </div>

                    <div>
                        <Label htmlFor="skills">Skills (comma separated)</Label>
                        <Input
                            id="skills"
                            name="skills"
                            value={input.skills}
                            onChange={changeEventHandler}
                            placeholder="React, Node.js, MongoDB, TypeScript"
                            className="mt-1"
                        />
                        {skillTags.length > 0 && (
                            <div className='flex flex-wrap gap-1.5 mt-2'>
                                {skillTags.map((tag, i) => (
                                    <span key={i} className='px-2 py-0.5 rounded-full text-xs font-semibold bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300'>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                        <div>
                            <Label htmlFor="photoFile">Profile Photo</Label>
                            <Input
                                id="photoFile"
                                type="file"
                                accept="image/*"
                                onChange={(e) => setInput({ ...input, photoFile: e.target.files?.[0] || null })}
                                className="mt-1 cursor-pointer text-xs"
                            />
                        </div>
                        <div>
                            <Label htmlFor="resumeFile">Resume (PDF)</Label>
                            <Input
                                id="resumeFile"
                                type="file"
                                accept="application/pdf"
                                onChange={(e) => setInput({ ...input, resumeFile: e.target.files?.[0] || null })}
                                className="mt-1 cursor-pointer text-xs"
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="submit" disabled={loading} className="w-full gradient-btn rounded-xl font-bold py-5">
                            {loading ? <><Loader2 className='mr-2 h-4 w-4 animate-spin' /> Saving Changes...</> : "Save Profile"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default UpdateProfileDialog

import { useState } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { USER_API_END_POINT } from '@/utils/constant';
import { setUserSavedJobs } from '@/redux/authSlice';

const useToggleSaveJob = () => {
    const { user } = useSelector((store) => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [savingId, setSavingId] = useState(null);

    const isJobSaved = (jobId) => {
        if (!user?.savedJobs || !jobId) return false;
        return user.savedJobs.some((item) => (typeof item === 'string' ? item : item?._id) === jobId);
    };

    const toggleSaveJob = async (jobId, e) => {
        if (e) e.stopPropagation();
        if (!user) {
            toast.info("Please login as a candidate to save jobs.");
            navigate("/login");
            return;
        }
        try {
            setSavingId(jobId);
            const res = await axios.post(`${USER_API_END_POINT}/saved-jobs/${jobId}`, {}, { withCredentials: true });
            if (res.data?.success) {
                dispatch(setUserSavedJobs(res.data.savedJobs));
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Could not update saved jobs.");
        } finally {
            setSavingId(null);
        }
    };

    return { isJobSaved, toggleSaveJob, savingId };
};

export default useToggleSaveJob;

import { Job } from "../models/job.model.js";
import { Application } from "../models/application.model.js";

const parseRequirements = (requirements) => {
    if (Array.isArray(requirements)) {
        return requirements.map(item => String(item).trim()).filter(Boolean);
    }
    if (typeof requirements === "string") {
        return requirements.split(",").map(item => item.trim()).filter(Boolean);
    }
    return [];
};

// admin post krega job
export const postJob = async (req, res) => {
    try {
        const { title, description, requirements, salary, location, jobType, workMode, category, experience, position, companyId } = req.body;
        const userId = req.id;

        if (!title || !description || !requirements || !salary || !location || !jobType || experience === undefined || experience === "" || !position || !companyId) {
            return res.status(400).json({
                message: "Something is missing.",
                success: false
            })
        };

        const requirementsArray = parseRequirements(requirements);
        const parsedSalary = isNaN(Number(salary)) ? salary : Number(salary);
        const parsedExperience = isNaN(Number(experience)) ? experience : Number(experience);
        const parsedPosition = isNaN(Number(position)) ? 1 : Number(position);

        const job = await Job.create({
            title,
            description,
            requirements: requirementsArray,
            salary: parsedSalary,
            location,
            jobType,
            workMode: workMode || "On-site",
            category: category || "Engineering",
            experienceLevel: parsedExperience,
            position: parsedPosition,
            company: companyId,
            created_by: userId
        });
        return res.status(201).json({
            message: "New job created successfully.",
            job,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}
// student k liye
export const getAllJobs = async (req, res) => {
    try {
        const keyword = req.query.keyword || "";
        const query = keyword
            ? {
                $or: [
                    { title: { $regex: keyword, $options: "i" } },
                    { description: { $regex: keyword, $options: "i" } },
                    { location: { $regex: keyword, $options: "i" } },
                    { jobType: { $regex: keyword, $options: "i" } },
                    { category: { $regex: keyword, $options: "i" } },
                    { workMode: { $regex: keyword, $options: "i" } },
                    { requirements: { $regex: keyword, $options: "i" } },
                ]
            }
            : {};
        const jobs = await Job.find(query).populate({
            path: "company"
        }).sort({ createdAt: -1 });
        return res.status(200).json({
            jobs,
            success: true
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}
// student
export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId)
            .populate({ path: "company" })
            .populate({ path: "applications" });
        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
                success: false
            })
        };
        return res.status(200).json({ job, success: true });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}
// admin kitne job create kra hai abhi tk
export const getAdminJobs = async (req, res) => {
    try {
        const adminId = req.id;
        const jobs = await Job.find({ created_by: adminId })
            .populate({ path: 'company' })
            .populate({ path: 'applications' })
            .sort({ createdAt: -1 });
        return res.status(200).json({
            jobs,
            success: true
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}

export const updateJob = async (req, res) => {
    try {
        const jobId = req.params.id;
        const userId = req.id;
        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
                success: false
            });
        }
        if (job.created_by.toString() !== userId) {
            return res.status(403).json({
                message: "Unauthorized to edit this job.",
                success: false
            });
        }

        const { title, description, requirements, salary, location, jobType, workMode, category, experience, position, companyId } = req.body;

        if (title) job.title = title;
        if (description) job.description = description;
        if (requirements !== undefined) job.requirements = parseRequirements(requirements);
        if (salary !== undefined && salary !== "") job.salary = isNaN(Number(salary)) ? salary : Number(salary);
        if (experience !== undefined && experience !== "") job.experienceLevel = isNaN(Number(experience)) ? experience : Number(experience);
        if (position !== undefined && position !== "") job.position = isNaN(Number(position)) ? job.position : Number(position);
        if (location) job.location = location;
        if (jobType) job.jobType = jobType;
        if (workMode) job.workMode = workMode;
        if (category) job.category = category;
        if (companyId) job.company = companyId;

        await job.save();

        return res.status(200).json({
            message: "Job updated successfully.",
            job,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}

export const deleteJob = async (req, res) => {
    try {
        const jobId = req.params.id;
        const userId = req.id;
        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
                success: false
            });
        }
        if (job.created_by.toString() !== userId) {
            return res.status(403).json({
                message: "Unauthorized to delete this job.",
                success: false
            });
        }

        await Application.deleteMany({ job: jobId });
        await Job.findByIdAndDelete(jobId);

        return res.status(200).json({
            message: "Job deleted successfully.",
            jobId,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}

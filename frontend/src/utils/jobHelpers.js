/**
 * Shared formatting, color-mapping, and filtering utilities for jobs.
 */

export const formatSalary = (salary) => {
    if (salary === undefined || salary === null || salary === "") return "Competitive";
    if (typeof salary === "number") return `${salary} LPA`;
    const str = String(salary).trim();
    if (/^\d+(\.\d+)?$/.test(str)) return `${str} LPA`;
    return str;
};

export const formatExperience = (experience) => {
    if (experience === undefined || experience === null || experience === "") return "Any";
    const str = String(experience).trim();
    if (/yr|year/i.test(str)) return str;
    if (str === "0") return "Fresher";
    return `${str} yrs`;
};

export const daysAgoLabel = (dateStr) => {
    if (!dateStr) return "Recently";
    const createdAt = new Date(dateStr);
    if (Number.isNaN(createdAt.getTime())) return "Recently";
    const diffDays = Math.max(0, Math.floor((Date.now() - createdAt.getTime()) / (1000 * 60 * 60 * 24)));
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "1 day ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
    return `${Math.floor(diffDays / 30)}mo ago`;
};

export const parseSalaryToLpa = (salary) => {
    if (salary === undefined || salary === null) return null;
    if (typeof salary === "number") return salary;
    const raw = String(salary).toLowerCase().replace(/,/g, "").trim();
    const match = raw.match(/(\d+(?:\.\d+)?)/);
    if (!match) return null;
    const num = parseFloat(match[1]);
    if (raw.includes("cr")) return num * 100;
    if (raw.includes("k")) return (num * 12) / 100; // monthly k -> approx LPA
    if (raw.includes("lakh") || raw.includes("lpa") || raw.includes("l")) return num;
    if (num > 1000) return (num * 12) / 100000;
    return num;
};

export const getJobTypeBadgeStyle = (jobType = "") => {
    const normalized = jobType.toLowerCase();
    if (normalized.includes("full")) {
        return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60";
    }
    if (normalized.includes("part")) {
        return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60";
    }
    if (normalized.includes("intern")) {
        return "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800/60";
    }
    if (normalized.includes("contract") || normalized.includes("freelance")) {
        return "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/60";
    }
    return "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-800/60";
};

export const getWorkModeBadgeStyle = (workMode = "") => {
    const normalized = workMode.toLowerCase();
    if (normalized.includes("remote")) {
        return "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/50 dark:text-cyan-300 dark:border-cyan-800/60";
    }
    if (normalized.includes("hybrid")) {
        return "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200 dark:bg-fuchsia-950/50 dark:text-fuchsia-300 dark:border-fuchsia-800/60";
    }
    return "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800/60";
};

export const getApplicationStatusStyle = (status = "pending") => {
    const s = status.toLowerCase();
    if (s === "accepted") {
        return "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800";
    }
    if (s === "rejected") {
        return "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800";
    }
    return "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800";
};

const COMPANY_GRADIENTS = [
    "from-violet-600 to-indigo-600",
    "from-fuchsia-600 to-pink-600",
    "from-sky-500 to-cyan-600",
    "from-emerald-500 to-teal-600",
    "from-orange-500 to-rose-500",
    "from-amber-500 to-orange-600",
];

export const getCompanyGradient = (name = "") => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return COMPANY_GRADIENTS[Math.abs(hash) % COMPANY_GRADIENTS.length];
};

export const SALARY_RANGES = [
    { label: "0 - 5 LPA", min: 0, max: 5 },
    { label: "5 - 12 LPA", min: 5, max: 12 },
    { label: "12 - 25 LPA", min: 12, max: 25 },
    { label: "25+ LPA", min: 25, max: Infinity },
];

export const filterAndSortJobs = (jobs = [], { query = "", location = "", jobType = "", workMode = "", salaryRange = "", sortBy = "newest" } = {}) => {
    const q = query.trim().toLowerCase();

    const filtered = jobs.filter((job) => {
        if (q) {
            const haystack = [
                job.title,
                job.description,
                job.location,
                job.jobType,
                job.workMode,
                job.category,
                job.company?.name,
                ...(Array.isArray(job.requirements) ? job.requirements : []),
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();
            if (!haystack.includes(q)) return false;
        }

        if (location && !(job.location || "").toLowerCase().includes(location.toLowerCase())) {
            return false;
        }

        if (jobType && !(job.jobType || "").toLowerCase().includes(jobType.toLowerCase())) {
            return false;
        }

        if (workMode && (job.workMode || "On-site").toLowerCase() !== workMode.toLowerCase()) {
            return false;
        }

        if (salaryRange) {
            const range = SALARY_RANGES.find((r) => r.label === salaryRange);
            const lpa = parseSalaryToLpa(job.salary);
            if (range && lpa !== null) {
                if (lpa < range.min || lpa > range.max) return false;
            }
        }

        return true;
    });

    if (sortBy === "salary-high") {
        return [...filtered].sort((a, b) => (parseSalaryToLpa(b.salary) ?? -1) - (parseSalaryToLpa(a.salary) ?? -1));
    }
    if (sortBy === "applicants") {
        return [...filtered].sort((a, b) => (b.applications?.length || 0) - (a.applications?.length || 0));
    }
    return [...filtered].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

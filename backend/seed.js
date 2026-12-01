import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import connectDB from "./utils/db.js";
import { User } from "./models/user.model.js";
import { Company } from "./models/company.model.js";
import { Job } from "./models/job.model.js";
import { Application } from "./models/application.model.js";

dotenv.config();

const makeSvgLogo = (initials, bg1, bg2) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs><rect width="128" height="128" rx="28" fill="url(#g)"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="48" font-weight="800">${initials}</text></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const daysAgo = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000);

const seedDatabase = async () => {
    await connectDB();
    if (mongoose.connection.readyState !== 1) {
        throw new Error("Database connection is not active.");
    }

    const defaultPasswordHash = await bcrypt.hash("Password@123", 10);

    // 1. Ensure dedicated demo recruiter exists (preserving any existing recruiter accounts)
    let recruiter = await User.findOne({ email: "recruiter@jobportal.com" });
    if (!recruiter) {
        recruiter = await User.create({
            fullname: "Demo Recruiter",
            email: "recruiter@jobportal.com",
            phoneNumber: 9876543210,
            password: defaultPasswordHash,
            role: "recruiter",
            profile: {
                bio: "Talent acquisition lead hiring across engineering, data, and product.",
                skills: ["Hiring", "Technical Recruiting"],
                profilePhoto: makeSvgLogo("DR", "#7c3aed", "#db2777"),
            },
        });
    }

    // 2. Ensure realistic candidate accounts exist
    const candidateSeeds = [
        {
            fullname: "Aarav Sharma",
            email: "candidate@jobportal.com",
            phoneNumber: 9811223344,
            role: "student",
            profile: {
                bio: "Full-Stack MERN Developer passionate about clean UI, scalable APIs, and cloud-native web apps.",
                skills: ["React", "Node.js", "MongoDB", "TypeScript", "Tailwind CSS"],
                profilePhoto: makeSvgLogo("AS", "#6366f1", "#ec4899"),
            },
        },
        {
            fullname: "Sneha Verma",
            email: "sneha.verma@example.com",
            phoneNumber: 9822334455,
            role: "student",
            profile: {
                bio: "Data Science & Python enthusiast focused on ML pipelines and analytics.",
                skills: ["Python", "SQL", "Machine Learning", "Pandas", "TensorFlow"],
                profilePhoto: makeSvgLogo("SV", "#0ea5e9", "#14b8a6"),
            },
        },
        {
            fullname: "Rohan Kulkarni",
            email: "rohan.k@example.com",
            phoneNumber: 9833445566,
            role: "student",
            profile: {
                bio: "UI/UX & Frontend Engineer crafting accessible, high-converting web experiences.",
                skills: ["Figma", "React", "Next.js", "CSS", "Framer Motion"],
                profilePhoto: makeSvgLogo("RK", "#f97316", "#e11d48"),
            },
        },
    ];

    const candidates = [];
    for (const seed of candidateSeeds) {
        let user = await User.findOne({ email: seed.email });
        if (!user) {
            user = await User.create({
                ...seed,
                password: defaultPasswordHash,
            });
        }
        candidates.push(user);
    }

    // 3. Seed realistic companies (idempotent by name)
    const companySeeds = [
        {
            name: "Razorpay",
            description: "India's leading full-stack payments and financial infrastructure platform powering millions of online businesses.",
            website: "https://razorpay.com",
            location: "Bangalore",
            logo: makeSvgLogo("RP", "#2563eb", "#06b6d4"),
        },
        {
            name: "Swiggy",
            description: "Urban convenience platform revolutionizing food delivery, quick commerce, and hyperlocal logistics.",
            website: "https://www.swiggy.com",
            location: "Bangalore",
            logo: makeSvgLogo("SW", "#f97316", "#ef4444"),
        },
        {
            name: "Vercel",
            description: "Frontend cloud platform empowering developers to build, preview, and ship high-performance web applications.",
            website: "https://vercel.com",
            location: "Remote",
            logo: makeSvgLogo("VC", "#1e293b", "#6366f1"),
        },
        {
            name: "Atlassian",
            description: "Team collaboration and developer productivity software behind Jira, Confluence, and Bitbucket.",
            website: "https://www.atlassian.com",
            location: "Pune",
            logo: makeSvgLogo("AT", "#0284c7", "#4f46e5"),
        },
        {
            name: "CRED",
            description: "Design-first fintech and rewards ecosystem serving India's most creditworthy consumers and brands.",
            website: "https://cred.club",
            location: "Mumbai",
            logo: makeSvgLogo("CR", "#7c3aed", "#f43f5e"),
        },
        {
            name: "Zomato",
            description: "Food discovery, dining, and rapid delivery technology platform connecting customers with restaurants nationwide.",
            website: "https://www.zomato.com",
            location: "Delhi NCR",
            logo: makeSvgLogo("ZM", "#e11d48", "#fb7185"),
        },
    ];

    const companyMap = {};
    for (const seed of companySeeds) {
        let company = await Company.findOne({ name: { $regex: `^${seed.name}$`, $options: "i" } });
        if (!company) {
            company = await Company.create({
                ...seed,
                userId: recruiter._id,
            });
        } else if (company.userId.toString() !== recruiter._id.toString()) {
            company.userId = recruiter._id;
            await company.save();
        }
        companyMap[seed.name] = company;
    }

    // 4. Seed realistic diverse jobs across all filter categories
    const jobSeeds = [
        {
            title: "Senior Frontend Developer",
            description: "Build fast, accessible, and delightful merchant dashboards using React, TypeScript, and modern state management. Collaborate closely with product designers and backend teams to ship scalable UI architectures.",
            requirements: ["React", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Web Performance"],
            salary: 22,
            experienceLevel: "3-5",
            location: "Bangalore",
            jobType: "Full time",
            workMode: "Hybrid",
            category: "Frontend Developer",
            position: 3,
            companyName: "Razorpay",
            daysOld: 0,
        },
        {
            title: "Backend Developer (Node.js & Microservices)",
            description: "Design low-latency REST & event-driven services handling high-throughput order workflows. Optimize MongoDB/Redis queries and ensure high availability across distributed services.",
            requirements: ["Node.js", "Express", "MongoDB", "Redis", "Docker"],
            salary: 18,
            experienceLevel: "2-4",
            location: "Bangalore",
            jobType: "Full time",
            workMode: "On-site",
            category: "Backend Developer",
            position: 4,
            companyName: "Swiggy",
            daysOld: 1,
        },
        {
            title: "FullStack Developer (Next.js & Cloud)",
            description: "Work remotely with a global engineering team to build developer tooling, deployment workflows, and edge-ready web applications from database schema to polished UI.",
            requirements: ["Next.js", "React", "Node.js", "PostgreSQL", "Edge Functions"],
            salary: 32,
            experienceLevel: "3-6",
            location: "Remote",
            jobType: "Full time",
            workMode: "Remote",
            category: "FullStack Developer",
            position: 2,
            companyName: "Vercel",
            daysOld: 1,
        },
        {
            title: "UI/UX & Graphic Designer",
            description: "Craft bold, expressive product interfaces, design systems, and brand visuals that elevate consumer fintech experiences across mobile and web.",
            requirements: ["Figma", "Design Systems", "Motion Design", "Prototyping", "Visual Identity"],
            salary: 14,
            experienceLevel: "1-3",
            location: "Mumbai",
            jobType: "Full time",
            workMode: "Hybrid",
            category: "Graphic Designer",
            position: 2,
            companyName: "CRED",
            daysOld: 2,
        },
        {
            title: "Data Science Engineer",
            description: "Build demand forecasting, personalization, and recommendation models that power millions of daily food deliveries and search rankings.",
            requirements: ["Python", "Machine Learning", "SQL", "Pandas", "Scikit-learn"],
            salary: 20,
            experienceLevel: "2-5",
            location: "Delhi NCR",
            jobType: "Full time",
            workMode: "Hybrid",
            category: "Data Science",
            position: 3,
            companyName: "Zomato",
            daysOld: 3,
        },
        {
            title: "Frontend Engineering Intern",
            description: "Join our Pune engineering studio for a 6-month hands-on internship building collaborative UI components, keyboard shortcuts, and accessibility features.",
            requirements: ["HTML", "CSS", "JavaScript", "React", "Git"],
            salary: 4.5,
            experienceLevel: "0",
            location: "Pune",
            jobType: "Internship",
            workMode: "On-site",
            category: "Frontend Developer",
            position: 6,
            companyName: "Atlassian",
            daysOld: 3,
        },
        {
            title: "DevOps & Cloud Platform Engineer",
            description: "Automate CI/CD pipelines, Kubernetes clusters, observability dashboards, and zero-downtime cloud deployments for high-scale payment workloads.",
            requirements: ["AWS", "Kubernetes", "Terraform", "CI/CD", "Linux"],
            salary: 26,
            experienceLevel: "3-5",
            location: "Hyderabad",
            jobType: "Full time",
            workMode: "Remote",
            category: "DevOps & Cloud",
            position: 2,
            companyName: "Razorpay",
            daysOld: 4,
        },
        {
            title: "Product Analyst (Part-Time Consultant)",
            description: "Analyze user funnels, retention cohorts, and A/B experiments to uncover growth opportunities and guide product roadmap decisions.",
            requirements: ["SQL", "Mixpanel", "Excel", "A/B Testing", "Data Visualization"],
            salary: 9,
            experienceLevel: "1-2",
            location: "Mumbai",
            jobType: "Part time",
            workMode: "Remote",
            category: "Product Analyst",
            position: 1,
            companyName: "CRED",
            daysOld: 5,
        },
        {
            title: "FullStack MERN Developer",
            description: "Own end-to-end feature delivery across MongoDB, Express, React, and Node.js. Ideal for builders who enjoy rapid iteration and clean code.",
            requirements: ["MongoDB", "Express", "React", "Node.js", "REST APIs"],
            salary: 11,
            experienceLevel: "1-3",
            location: "Pune",
            jobType: "Full time",
            workMode: "Hybrid",
            category: "FullStack Developer",
            position: 5,
            companyName: "Atlassian",
            daysOld: 6,
        },
        {
            title: "Contract React UI Specialist",
            description: "3-month contract role focused on modernizing customer onboarding screens, animations, and responsive mobile layouts.",
            requirements: ["React", "Tailwind CSS", "Framer Motion", "Responsive Design"],
            salary: 12,
            experienceLevel: "2-4",
            location: "Delhi NCR",
            jobType: "Contract",
            workMode: "Remote",
            category: "Frontend Developer",
            position: 2,
            companyName: "Zomato",
            daysOld: 8,
        },
    ];

    const createdJobs = [];
    for (const seed of jobSeeds) {
        const company = companyMap[seed.companyName];
        if (!company) continue;

        let job = await Job.findOne({ title: seed.title, company: company._id });
        if (!job) {
            job = await Job.create({
                title: seed.title,
                description: seed.description,
                requirements: seed.requirements,
                salary: seed.salary,
                experienceLevel: seed.experienceLevel,
                location: seed.location,
                jobType: seed.jobType,
                workMode: seed.workMode,
                category: seed.category,
                position: seed.position,
                company: company._id,
                created_by: recruiter._id,
                createdAt: daysAgo(seed.daysOld),
                updatedAt: daysAgo(seed.daysOld),
            });
        } else if (job.created_by.toString() !== recruiter._id.toString()) {
            job.created_by = recruiter._id;
            await job.save();
        }
        createdJobs.push(job);
    }

    // 5. Seed realistic applications & saved jobs for demo candidates
    const applicationPlan = [
        { candidateIdx: 0, jobIdx: 0, status: "accepted" },
        { candidateIdx: 0, jobIdx: 2, status: "pending" },
        { candidateIdx: 0, jobIdx: 8, status: "rejected" },
        { candidateIdx: 1, jobIdx: 4, status: "accepted" },
        { candidateIdx: 1, jobIdx: 7, status: "pending" },
        { candidateIdx: 2, jobIdx: 3, status: "pending" },
        { candidateIdx: 2, jobIdx: 5, status: "accepted" },
    ];

    for (const plan of applicationPlan) {
        const applicant = candidates[plan.candidateIdx];
        const job = createdJobs[plan.jobIdx];
        if (!applicant || !job) continue;

        let app = await Application.findOne({ job: job._id, applicant: applicant._id });
        if (!app) {
            app = await Application.create({
                job: job._id,
                applicant: applicant._id,
                status: plan.status,
            });
            await Job.findByIdAndUpdate(job._id, {
                $addToSet: { applications: app._id },
            });
        }
    }

    // Bookmark 2 jobs for the primary demo candidate
    if (candidates[0] && createdJobs.length >= 4) {
        await User.findByIdAndUpdate(candidates[0]._id, {
            $addToSet: { savedJobs: { $each: [createdJobs[1]._id, createdJobs[3]._id] } },
        });
    }

    const counts = {
        users: await User.countDocuments(),
        companies: await Company.countDocuments(),
        jobs: await Job.countDocuments(),
        applications: await Application.countDocuments(),
    };

    console.log("Seed completed successfully! Database totals:", counts);
    console.log("Demo Candidate Login -> Email: candidate@jobportal.com | Password: Password@123 | Role: student");
    console.log("Demo Recruiter Login -> Email: recruiter@jobportal.com | Password: Password@123 | Role: recruiter");
};

seedDatabase()
    .catch((err) => {
        console.error("Seed error:", err);
        process.exitCode = 1;
    })
    .finally(async () => {
        await mongoose.disconnect().catch(() => {});
    });

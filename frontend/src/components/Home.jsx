import { useEffect, useMemo, useState } from 'react'
import Navbar from './shared/Navbar'
import HeroSection from './HeroSection'
import CategoryCarousel from './CategoryCarousel'
import LatestJobs from './LatestJobs'
import Footer from './shared/Footer'
import useGetAllJobs from '@/hooks/useGetAllJobs'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { setSearchedQuery } from '@/redux/jobSlice'
import CompanyAvatar from './shared/CompanyAvatar'
import teamCollaborationImg from '@/assets/team-collaboration.jpg'
import { RevealSection } from './shared/MotionPrimitives'
import { EASE_PREMIUM } from '@/utils/motion'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
  Rocket,
  ShieldCheck,
  UserCheck
} from 'lucide-react'
import { Button } from './ui/button'

const TAB_CONTENT = {
  candidates: {
    eyebrow: "Built For Job Seekers",
    title: "Accelerate Your Next Career Move",
    description: "Every tool you need to discover high-fit roles, present a strong profile, and track recruiter responses transparently.",
    points: [
      "Multi-facet filtering across location, salary range, job type, and work mode",
      "Persistent saved jobs list and one-click PDF resume applications",
      "Live status tracking (Pending, Accepted, Rejected) with withdrawal control"
    ],
    ctaLabel: "Browse Open Roles",
    ctaPath: "/jobs"
  },
  recruiters: {
    eyebrow: "Built For Hiring Teams",
    title: "Manage Companies, Jobs & Applicants in One Place",
    description: "Publish detailed roles with skill tags, manage multiple hiring companies, and evaluate candidate resumes efficiently.",
    points: [
      "Dedicated company profiles with logo uploads, locations, and website links",
      "Full job lifecycle management: publish, edit requirements, or remove roles",
      "Filterable applicant pipeline with instant Accept and Reject status updates"
    ],
    ctaLabel: "Create Recruiter Account",
    ctaPath: "/signup"
  }
};

const Home = () => {
  useGetAllJobs();
  const { user } = useSelector(store => store.auth);
  const { allJobs } = useSelector(store => store.job);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [activeAudience, setActiveAudience] = useState("candidates");

  useEffect(() => {
    if (user?.role === 'recruiter') {
      navigate("/admin/companies");
    }
  }, [user, navigate]);

  // Extract genuine hiring companies from live jobs in DB (no fabricated partners)
  const activeCompanies = useMemo(() => {
    const map = new Map();
    for (const job of allJobs || []) {
      const c = job?.company;
      if (c?._id && !map.has(c._id)) {
        map.set(c._id, {
          ...c,
          openRolesCount: 1,
        });
      } else if (c?._id && map.has(c._id)) {
        map.get(c._id).openRolesCount += 1;
      }
    }
    return Array.from(map.values());
  }, [allJobs]);

  const tabData = TAB_CONTENT[activeAudience];

  return (
    <div className='min-h-screen flex flex-col bg-white dark:bg-[#080c14]'>
      <Navbar />
      <main className='flex-1'>
        <HeroSection />

        {/* Live Hiring Companies Band (real companies from API) */}
        {activeCompanies.length > 0 && (
          <section className='bg-white dark:bg-[#080c14] py-10 border-b border-slate-200/80 dark:border-slate-800/80'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
              <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6'>
                <p className='text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400'>
                  Companies Actively Hiring on JobPortal
                </p>
                <Link to="/jobs" className='text-xs font-bold text-[#0068dc] dark:text-sky-400 hover:underline inline-flex items-center gap-1'>
                  Explore all listings <ArrowRight className='w-3.5 h-3.5' />
                </Link>
              </div>
              <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3'>
                {activeCompanies.slice(0, 6).map((company) => (
                  <button
                    key={company._id}
                    type="button"
                    onClick={() => {
                      dispatch(setSearchedQuery(company.name));
                      navigate("/browse");
                    }}
                    className='flex items-center gap-3 p-3 rounded-xl bg-slate-50/80 dark:bg-[#0f1624] border border-slate-200/80 dark:border-slate-800 hover:border-[#0068dc] transition text-left cursor-pointer group'
                  >
                    <CompanyAvatar logo={company.logo} name={company.name} className='w-10 h-10 rounded-lg' />
                    <div className='min-w-0'>
                      <p className='font-bold text-sm text-slate-900 dark:text-white capitalize truncate group-hover:text-[#0068dc] dark:group-hover:text-sky-400 transition'>
                        {company.name}
                      </p>
                      <p className='text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 truncate'>
                        <MapPin className='w-3 h-3 shrink-0 text-[#fa4362]' />
                        {company.location || "India"}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        <LatestJobs />
        <CategoryCarousel />

        {/* Interactive Dual-Audience Showcase (Inspired by Comrade's tabbed bento section) */}
        <section className='py-16 sm:py-24 bg-[#f5f6f7] dark:bg-[#0a101b]'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center'>
              {/* Visual Column */}
              <RevealSection className='lg:col-span-6'>
                <div className='relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-900/10'>
                  <img
                    src={teamCollaborationImg}
                    alt="Software engineers and designers collaborating on product hiring"
                    loading="lazy"
                    className='w-full h-auto object-cover aspect-[4/3]'
                  />
                  <div className='absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#080c14]/90 backdrop-blur-md border border-white/15 text-white flex items-center justify-between gap-4'>
                    <div className='flex items-center gap-3'>
                      <div className='w-10 h-10 rounded-xl bg-[#0068dc] flex items-center justify-center shrink-0'>
                        <ShieldCheck className='w-5 h-5' />
                      </div>
                      <div>
                        <p className='text-sm font-bold'>Direct Candidate-to-Recruiter Workflow</p>
                        <p className='text-xs text-slate-300'>Real-time updates stored securely in your account</p>
                      </div>
                    </div>
                  </div>
                </div>
              </RevealSection>

              {/* Tabbed Interactive Column */}
              <RevealSection delay={0.1} className='lg:col-span-6 space-y-6'>
                <div className='inline-flex p-1.5 rounded-xl bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800 shadow-sm'>
                  <button
                    type="button"
                    onClick={() => setActiveAudience("candidates")}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition cursor-pointer ${
                      activeAudience === "candidates"
                        ? 'bg-[#0068dc] text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <GraduationCap className='w-4 h-4' /> For Candidates
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveAudience("recruiters")}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition cursor-pointer ${
                      activeAudience === "recruiters"
                        ? 'bg-[#0068dc] text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Building2 className='w-4 h-4' /> For Recruiters
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAudience}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                    className='space-y-5'
                  >
                    <div>
                      <span className='text-xs font-bold uppercase tracking-[0.16em] text-[#0068dc] dark:text-sky-400'>
                        {tabData.eyebrow}
                      </span>
                      <h2 className='text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 leading-tight'>
                        {tabData.title}
                      </h2>
                      <p className='text-slate-600 dark:text-slate-400 mt-3 leading-relaxed'>
                        {tabData.description}
                      </p>
                    </div>

                    <ul className='space-y-3'>
                      {tabData.points.map((point, idx) => (
                        <li key={idx} className='flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300'>
                          <CheckCircle2 className='w-5 h-5 text-[#11b76b] shrink-0 mt-0.5' />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className='pt-2'>
                      <Link to={tabData.ctaPath}>
                        <Button className='rounded-lg brand-cta px-6 py-5 font-bold'>
                          {tabData.ctaLabel}
                          <ArrowRight className='w-4 h-4 ml-2' />
                        </Button>
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </RevealSection>
            </div>
          </div>
        </section>

        {/* How JobPortal Works (Numbered Architectural Process Cards) */}
        <section className='py-16 sm:py-24 bg-white dark:bg-[#080c14]'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <RevealSection className='text-center max-w-2xl mx-auto mb-12'>
              <span className='text-xs font-bold uppercase tracking-[0.16em] text-[#0068dc] dark:text-sky-400'>
                Simple Hiring Flow
              </span>
              <h2 className='text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2'>
                From Profile to Offer in Three Steps
              </h2>
            </RevealSection>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              {[
                {
                  step: "01",
                  icon: UserCheck,
                  title: "Build Your Profile",
                  desc: "Add your bio, highlight technical skills, and upload your PDF resume so hiring managers get complete context."
                },
                {
                  step: "02",
                  icon: FileText,
                  title: "Filter & Apply Fast",
                  desc: "Narrow roles by city, remote mode, job type, and salary range. Save openings or apply in one click."
                },
                {
                  step: "03",
                  icon: Rocket,
                  title: "Track Live Decisions",
                  desc: "Monitor application status changes directly in your dashboard as recruiters shortlist or review candidates."
                }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <RevealSection key={item.step} delay={idx * 0.08}>
                    <div className='p-7 rounded-2xl editorial-card h-full flex flex-col justify-between'>
                      <div>
                        <div className='flex items-center justify-between mb-6'>
                          <div className='w-12 h-12 rounded-xl bg-[#e5f3ff] dark:bg-sky-950/60 text-[#0068dc] dark:text-sky-400 flex items-center justify-center'>
                            <Icon className='w-6 h-6' />
                          </div>
                          <span className='text-3xl font-black text-slate-200 dark:text-slate-800 font-display'>
                            {item.step}
                          </span>
                        </div>
                        <h3 className='text-xl font-extrabold text-slate-900 dark:text-white'>
                          {item.title}
                        </h3>
                        <p className='text-sm text-slate-600 dark:text-slate-400 mt-2.5 leading-relaxed'>
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </RevealSection>
                );
              })}
            </div>
          </div>
        </section>

        {/* Strong Dark Obsidian CTA Banner */}
        <section className='py-16 sm:py-20 bg-[#f5f6f7] dark:bg-[#0a101b]'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <RevealSection>
              <div className='rounded-3xl obsidian-grid-bg border border-slate-800 p-8 sm:p-12 lg:p-14 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl'>
                <div className='max-w-2xl space-y-3'>
                  <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold uppercase tracking-wider text-sky-300'>
                    <Layers className='w-3.5 h-3.5' /> Start Today
                  </div>
                  <h2 className='text-3xl sm:text-4xl font-extrabold leading-tight'>
                    Ready to land your next role or hire verified engineering talent?
                  </h2>
                  <p className='text-slate-300 text-sm sm:text-base'>
                    Explore active listings now or sign in with our 1-click demo Candidate &amp; Recruiter accounts.
                  </p>
                </div>

                <div className='flex flex-wrap gap-3 shrink-0'>
                  <Link to="/jobs">
                    <Button className="rounded-lg brand-cta px-6 py-6 font-bold">
                      Explore Jobs <ArrowRight className='w-4 h-4 ml-1.5' />
                    </Button>
                  </Link>
                  {!user && (
                    <Link to="/login">
                      <Button variant="outline" className="rounded-lg border-white/25 bg-white/5 hover:bg-white/15 text-white px-6 py-6 font-bold">
                        Sign In / Demo
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </RevealSection>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Home

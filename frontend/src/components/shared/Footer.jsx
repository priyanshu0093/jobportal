import { Link } from 'react-router-dom';
import { Briefcase, Github, Linkedin, Twitter, ArrowUpRight, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#080c14] text-slate-300 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#0068dc] flex items-center justify-center text-white shadow-lg shadow-[#0068dc]/25">
                <Briefcase className="w-4.5 h-4.5" />
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight font-display">
                Job<span className="text-[#0077fc]">Portal</span>
              </span>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              A modern career discovery and recruitment platform built to connect ambitious talent with forward-thinking engineering, product, and design teams.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#0077fc]" /> Remote &amp; India Tech Hubs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> Active Hiring Platform
              </span>
            </div>
          </div>

          {/* For Candidates */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-white mb-4 text-xs uppercase tracking-[0.14em]">Candidates</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/jobs" className="hover:text-white transition inline-flex items-center gap-1">Find Jobs</Link></li>
              <li><Link to="/browse" className="hover:text-white transition inline-flex items-center gap-1">Browse Roles</Link></li>
              <li><Link to="/profile" className="hover:text-white transition inline-flex items-center gap-1">Candidate Profile</Link></li>
              <li><Link to="/signup" className="hover:text-white transition inline-flex items-center gap-1">Create Account</Link></li>
            </ul>
          </div>

          {/* For Recruiters */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-white mb-4 text-xs uppercase tracking-[0.14em]">Recruiters</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/admin/companies" className="hover:text-white transition inline-flex items-center gap-1">Companies</Link></li>
              <li><Link to="/admin/jobs" className="hover:text-white transition inline-flex items-center gap-1">Manage Jobs</Link></li>
              <li><Link to="/admin/jobs/create" className="hover:text-white transition inline-flex items-center gap-1">Post a Job</Link></li>
              <li><Link to="/login" className="hover:text-white transition inline-flex items-center gap-1">Recruiter Sign In</Link></li>
            </ul>
          </div>

          {/* CTA & Social */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-bold text-white text-xs uppercase tracking-[0.14em]">Start Hiring or Applying</h3>
            <Link
              to="/jobs"
              className="inline-flex items-center justify-between w-full px-4 py-3 rounded-xl bg-white/5 hover:bg-[#0068dc] border border-white/10 hover:border-[#0068dc] text-white text-sm font-semibold transition-all group"
            >
              <span>Explore Open Positions</span>
              <ArrowUpRight className="w-4 h-4 text-[#0077fc] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </Link>

            <div className="flex gap-2.5 pt-1">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:bg-[#0068dc] hover:text-white hover:border-[#0068dc] transition">
                <Linkedin size={16} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:bg-[#0068dc] hover:text-white hover:border-[#0068dc] transition">
                <Twitter size={16} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:bg-[#0068dc] hover:text-white hover:border-[#0068dc] transition">
                <Github size={16} />
              </a>
              <a href="mailto:support@jobportal.local" aria-label="Email" className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:bg-[#0068dc] hover:text-white hover:border-[#0068dc] transition">
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-3">
          <p>© {new Date().getFullYear()} JobPortal. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/jobs" className="hover:text-slate-300 transition">All Openings</Link>
            <Link to="/browse" className="hover:text-slate-300 transition">Search Directory</Link>
            <Link to="/login" className="hover:text-slate-300 transition">Sign In</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

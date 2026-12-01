import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Github, Linkedin, Twitter, Globe, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 mt-16">
      <div className="h-1 w-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-500 opacity-80" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 via-purple-600 to-orange-500 flex items-center justify-center text-white shadow-md shadow-violet-500/20">
                <Briefcase className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Job<span className="gradient-text">Portal</span>
              </h2>
            </Link>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Connecting ambitious talent with forward-thinking companies. Discover opportunities, track applications, and grow your career.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-violet-500" />
              <span>Remote & India Tech Hubs</span>
            </div>
          </div>

          {/* For Candidates */}
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-4 text-sm uppercase tracking-wider">For Candidates</h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><Link to="/jobs" className="hover:text-violet-600 dark:hover:text-violet-400 transition">Explore Jobs</Link></li>
              <li><Link to="/browse" className="hover:text-violet-600 dark:hover:text-violet-400 transition">Browse Roles</Link></li>
              <li><Link to="/profile" className="hover:text-violet-600 dark:hover:text-violet-400 transition">Candidate Profile</Link></li>
              <li><Link to="/signup" className="hover:text-violet-600 dark:hover:text-violet-400 transition">Create Account</Link></li>
            </ul>
          </div>

          {/* For Recruiters */}
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-4 text-sm uppercase tracking-wider">For Recruiters</h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><Link to="/admin/companies" className="hover:text-fuchsia-600 dark:hover:text-fuchsia-400 transition">Manage Companies</Link></li>
              <li><Link to="/admin/jobs" className="hover:text-fuchsia-600 dark:hover:text-fuchsia-400 transition">Posted Jobs</Link></li>
              <li><Link to="/admin/jobs/create" className="hover:text-fuchsia-600 dark:hover:text-fuchsia-400 transition">Post a Job</Link></li>
              <li><Link to="/login" className="hover:text-fuchsia-600 dark:hover:text-fuchsia-400 transition">Recruiter Sign In</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-4 text-sm uppercase tracking-wider">Connect With Us</h3>
            <div className="flex gap-3">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2.5 rounded-xl bg-sky-50 dark:bg-slate-900 text-sky-600 dark:text-sky-400 hover:bg-sky-600 hover:text-white transition shadow-sm">
                <Linkedin size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="p-2.5 rounded-xl bg-violet-50 dark:bg-slate-900 text-violet-600 dark:text-violet-400 hover:bg-violet-600 hover:text-white transition shadow-sm">
                <Twitter size={18} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-800 hover:text-white transition shadow-sm">
                <Github size={18} />
              </a>
              <a href="mailto:support@jobportal.local" aria-label="Email" className="p-2.5 rounded-xl bg-orange-50 dark:bg-slate-900 text-orange-600 dark:text-orange-400 hover:bg-orange-500 hover:text-white transition shadow-sm">
                <Mail size={18} />
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-emerald-500" />
              <span>Trusted by developers, designers & recruiters</span>
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 border-t border-slate-200 dark:border-slate-800 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 dark:text-slate-400 gap-3">
          <p>© {new Date().getFullYear()} JobPortal. Built for real-world hiring & career growth.</p>
          <div className="flex gap-5">
            <Link to="/jobs" className="hover:text-violet-600 dark:hover:text-violet-400 transition">All Openings</Link>
            <Link to="/browse" className="hover:text-violet-600 dark:hover:text-violet-400 transition">Search Directory</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

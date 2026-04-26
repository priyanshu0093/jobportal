import React from 'react';
import { Facebook, Twitter, Linkedin, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="c dark:bg-gray-900 border-tcc dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Job<span className="text-[#6A38C2]">Portal</span>
            </h2>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              Find your dream job or hire top talent with ease. Your career journey starts here.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Company</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li className="hover:text-[#6A38C2] cursor-pointer">About Us</li>
              <li className="hover:text-[#6A38C2] cursor-pointer">Careers</li>
              <li className="hover:text-[#6A38C2] cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li className="hover:text-[#6A38C2] cursor-pointer">Browse Jobs</li>
              <li className="hover:text-[#6A38C2] cursor-pointer">Post a Job</li>
              <li className="hover:text-[#6A38C2] cursor-pointer">Help Center</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Follow Us</h3>
            <div className="flex gap-4">

              <a href="#" className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-[#6A38C2] hover:text-white transition">
                <Facebook size={18} />
              </a>

              <a href="#" className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-[#6A38C2] hover:text-white transition">
                <Twitter size={18} />
              </a>

              <a href="#" className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-[#6A38C2] hover:text-white transition">
                <Linkedin size={18} />
              </a>

              <a href="#" className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-[#6A38C2] hover:text-white transition">
                <Github size={18} />
              </a>

            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 border-t pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 dark:text-gray-400">

          <p>© {new Date().getFullYear()} JobPortal. All rights reserved.</p>

          <div className="flex gap-4 mt-3 md:mt-0">
            <span className="hover:text-[#6A38C2] cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#6A38C2] cursor-pointer">Terms of Service</span>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
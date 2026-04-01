import React from 'react';
import { Twitter, Linkedin, Facebook, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-slate-400 py-20 mt-20 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 text-sm leading-relaxed">
          {/* Logo & Description */}
          <aside className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-2xl font-bold tracking-tight text-white">CS — <span className="text-slate-200">Ticket System</span></span>
            </div>
            <p className="max-w-xs opacity-80 text-sm leading-loose">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
            </p>
          </aside>

          {/* Links 1 */}
          <nav>
            <h3 className="text-white opacity-100 mb-8 font-bold text-lg">Company</h3> 
            <ul className="space-y-4">
              <li><a className="hover:text-white transition-colors cursor-pointer">About Us</a></li>
              <li><a className="hover:text-white transition-colors cursor-pointer">Our Mission</a></li>
              <li><a className="hover:text-white transition-colors cursor-pointer">Contact Sales</a></li>
            </ul>
          </nav>

          {/* Links 2 */}
          <nav>
            <h3 className="text-white opacity-100 mb-8 font-bold text-lg">Services</h3> 
            <ul className="space-y-4">
              <li><a className="hover:text-white transition-colors cursor-pointer">Products & Services</a></li>
              <li><a className="hover:text-white transition-colors cursor-pointer">Customer Stories</a></li>
              <li><a className="hover:text-white transition-colors cursor-pointer">Download Apps</a></li>
            </ul>
          </nav>

          {/* Links 3 */}
          <nav>
            <h3 className="text-white opacity-100 mb-8 font-bold text-lg">Information</h3> 
            <ul className="space-y-4">
              <li><a className="hover:text-white transition-colors cursor-pointer">Privacy Policy</a></li>
              <li><a className="hover:text-white transition-colors cursor-pointer">Terms & Conditions</a></li>
              <li><a className="hover:text-white transition-colors cursor-pointer">Join Us</a></li>
            </ul>
          </nav>

          {/* Socials */}
          <nav>
            <h3 className="text-white opacity-100 mb-8 font-bold text-lg">Social Links</h3> 
            <div className="flex flex-col gap-5">
              <a className="flex items-center gap-3 hover:text-white transition-colors group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-indigo-500 transition-all">
                  <Twitter size={16} />
                </div>
                <span className="font-medium text-sm">@CS — Ticket System</span>
              </a>
              <a className="flex items-center gap-3 hover:text-white transition-colors group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-indigo-500 transition-all">
                  <Linkedin size={16} />
                </div>
                <span className="font-medium text-sm">@CS — Ticket System</span>
              </a>
              <a className="flex items-center gap-3 hover:text-white transition-colors group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-indigo-500 transition-all">
                  <Facebook size={16} />
                </div>
                <span className="font-medium text-sm">@CS — Ticket System</span>
              </a>
              <a className="flex items-center gap-3 hover:text-white transition-colors group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-indigo-500 transition-all">
                  <Mail size={16} />
                </div>
                <span className="font-medium text-sm">support@cst.com</span>
              </a>
            </div>
          </nav>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 text-center text-xs opacity-50 font-medium tracking-wider uppercase">
          © 2025 CS — Ticket System. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

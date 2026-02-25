import React from 'react';
import { Dumbbell, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary rounded-xl overflow-hidden flex items-center justify-center">
                <img 
                  src="/genzgym.jpeg" 
                  alt="GenZ Fitness Logo" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = '<svg class="text-black w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.7 6.7l10.6 10.6"/><path d="M6.7 17.3L17.3 6.7"/><circle cx="12" cy="12" r="10"/></svg>';
                  }}
                />
              </div>
              <span className="text-xl font-display font-bold tracking-tighter uppercase">
                GenZ <span className="text-primary">Fitness</span>
              </span>
            </div>
            <p className="text-white/40 mb-8 leading-relaxed">
              Elevating the fitness experience for the next generation. Join the movement and transform your life today.
            </p>
            <div className="space-y-2 text-sm text-white/40 mb-8">
              <p><strong>Address:</strong> TOWER SECTOR, springs, BAHRIA SPRINGS COMMERCIAL, PLOT NO 11, STREET EIFFLE Bahria, PHASE 7 Rawalpindi, 46220</p>
              <p><strong>Phone:</strong> 0327 7766229</p>
            </div>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-black transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Explore</h4>
            <ul className="space-y-4">
              {['Home', 'Programs', 'Trainers', 'Schedule', 'Pricing'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 hover:text-primary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Support</h4>
            <ul className="space-y-4">
              {['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'Membership'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 hover:text-primary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Newsletter</h4>
            <p className="text-white/40 mb-6">Get the latest fitness tips and club updates.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 w-full focus:outline-none focus:border-primary"
              />
              <button className="bg-primary text-black px-4 py-2 rounded-xl font-bold hover:bg-white transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-sm">
            © 2024 GenZ Fitness Club. All rights reserved.
          </p>
          <div className="flex gap-8 text-white/20 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

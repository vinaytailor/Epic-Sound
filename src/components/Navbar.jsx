import React, { useState, useEffect } from 'react';
import { Search, User, ShoppingCart, Menu, X } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const navLinks = ['Home', 'Features', 'Product', 'About'];

  return (
    <nav className="fixed top-6 left-0 w-full z-50 flex justify-center px-4" data-aos="fade-down">
      <div className="w-full max-w-[90%] glass-card rounded-full px-8 py-4 flex items-center justify-between animate-nav-float relative">
        
        {/* Left: Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <h1 className="text-xl md:text-2xl font-bold tracking-tighter">
            Epic<span className="text-[#facc15]">-Sound</span>
          </h1>
        </div>

        {/* Center: Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link, index) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setActiveLink(link)}
              data-aos="fade-down"
              data-aos-delay={index * 100}
              className={`relative text-sm font-semibold transition-colors duration-300 group
                ${activeLink === link ? 'text-white' : 'text-white/60 hover:text-[#facc15]'}
              `}
            >
              <span className="relative z-10">{link}</span>
              
              {/* Active Indicator (Orange Pill) */}
              {activeLink === link && (
                <div className="absolute -inset-x-4 -inset-y-1 bg-[#facc15] rounded-full -z-10 shadow-lg shadow-[#facc15]/20 transition-all" />
              )}

              {/* Hover Underline */}
              {activeLink !== link && (
                <span className="absolute left-0 bottom-0 w-0 h-2px bg-[#facc15] transition-all duration-300 group-hover:w-full" />
              )}
            </a>
          ))}
        </div>

        {/* Right: Icons */}
        <div className="hidden md:flex items-center gap-6">
          <IconButton icon={<Search size={20} />} />
          <IconButton icon={<User size={20} />} />
          <div className="relative group">
            <IconButton icon={<ShoppingCart size={20} />} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#facc15] rounded-full text-[10px] flex items-center justify-center font-bold">3</span>
          </div>
        </div>

        {/* Mobile: Hamburger Button */}
        <button 
          className="lg:hidden p-2 text-white/80 hover:text-white transition"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full mt-4 p-6 glass-card rounded-2rem flex flex-col gap-6 lg:hidden animate-in fade-in slide-in-from-top-4 duration-300">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => {
                  setActiveLink(link);
                  setIsOpen(false);
                }}
                className={`text-lg font-bold transition-colors ${activeLink === link ? 'text-[#facc15]' : 'text-white/60'}`}
              >
                {link}
              </a>
            ))}
            <div className="h-px bg-white/10 w-full" />
            <div className="flex justify-around py-2">
              <IconButton icon={<Search size={22} />} />
              <IconButton icon={<User size={22} />} />
              <IconButton icon={<ShoppingCart size={22} />} />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

const IconButton = ({ icon }) => (
  <button className="text-white/60 hover:text-white hover:scale-110 hover:shadow-[0_0_15px_rgba(255,90,31,0.3)] transition-all duration-300 p-2 rounded-full hover:bg-white/5">
    {icon}
  </button>
);

export default Navbar;

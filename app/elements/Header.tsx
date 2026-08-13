'use client'
import React, { useState, useEffect } from 'react';
import { HOSPITAL_DATA } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { 

  Menu, 
  X,  
  UserRound,

} from 'lucide-react';
import Link from 'next/link';



const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-xl border-b border-gray-100 py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-[1400px] mx-auto px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">

          <div className="hidden sm:block">
          <img src='/logo.png' alt='logo' className='w-full h-12' />
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-10">
          <Link href="/about-us" className="text-[13px] font-bold uppercase tracking-widest hover:text-hospital-primary transition-colors">About</Link>
          <Link href="/departments" className="text-[13px] font-bold uppercase tracking-widest hover:text-hospital-primary transition-colors">Departments</Link>
          <Link href="/doctors" className="text-[13px] font-bold uppercase tracking-widest hover:text-hospital-primary transition-colors">Doctors</Link>
          <Link href="/blogs" className="text-[13px] font-bold uppercase tracking-widest hover:text-hospital-primary transition-colors">Blogs</Link>
          <Link href="/contact-us" className="text-[13px] font-bold uppercase tracking-widest hover:text-hospital-primary transition-colors">Contact</Link>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden xl:flex flex-col items-end">
            <span className="micro-label">Emergency</span>
            <a href="tel:+919416708092" className="text-sm font-bold">{HOSPITAL_DATA.phones[0]}</a>
          </div>
          <Link href='/doctors'>
          <button className="pill-button cursor-pointer bg-hospital-ink text-white hover:bg-hospital-primary">
            Find Doctor
            <UserRound size={16} />
          </button>
          <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-2 text-hospital-ink">
            <Menu size={28} />
          </button>
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white z-[60] p-10 flex flex-col"
          >
            <div className="flex justify-between items-center">
              <div className="w-12 h-12 bg-hospital-primary rounded-xl flex items-center justify-center text-white font-black text-2xl">SH</div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-10 mt-20">
              <Link href="/#about" onClick={() => setIsMobileMenuOpen(false)} className="text-6xl font-serif italic font-black hover:text-hospital-primary transition-colors">About</Link>
              <Link href="/departments" onClick={() => setIsMobileMenuOpen(false)} className="text-6xl font-serif italic font-black hover:text-hospital-primary transition-colors">Departments</Link>
              <Link href="/doctors" onClick={() => setIsMobileMenuOpen(false)} className="text-6xl font-serif italic font-black hover:text-hospital-primary transition-colors">Doctors</Link>
              <Link href="/blogs" onClick={() => setIsMobileMenuOpen(false)} className="text-6xl font-serif italic font-black hover:text-hospital-primary transition-colors">Blogs</Link>
              <Link href="/contact-us" onClick={() => setIsMobileMenuOpen(false)} className="text-6xl font-serif italic font-black hover:text-hospital-primary transition-colors">Contact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};


export default Header

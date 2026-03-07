'use client'
import React, { useState, useEffect } from 'react';
import { HOSPITAL_DATA } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, HeartPulse, Phone, ShieldCheck, Stethoscope } from 'lucide-react';
import Link from 'next/link';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-32 pb-20 overflow-hidden bg-white">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[55%] h-full bg-hospital-accent/5 -z-10 hidden lg:block rounded-bl-[20rem]" />
      <div className="absolute top-[15%] right-[5%] w-96 h-96 bg-hospital-primary/5 rounded-full blur-[100px] -z-10 animate-pulse" />
      
      <div className="max-w-[1400px] mx-auto px-8 w-full">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-hospital-primary/10 text-hospital-primary mb-10 border border-hospital-primary/20">
              <ShieldCheck size={20} className="animate-bounce" />
              <span className="text-xs font-black uppercase tracking-[0.2em]">Full NABH Accredited Hospital</span>
            </div>
            
            <h1 className="editorial-heading text-[10vw] lg:text-[8.5vw] mb-10 text-hospital-accent leading-[0.85] tracking-tighter">
              Care <br />
              <span className="text-hospital-primary italic lowercase font-serif">with Heart</span>
            </h1>
            
            <div className="max-w-xl">
              <p className="text-2xl text-gray-500 mb-14 leading-relaxed font-medium">
                Dedicated to providing <span className="text-hospital-accent font-black underline decoration-hospital-primary/30 underline-offset-8">compassionate care</span> and advanced medical treatments in Karnal.
              </p>
              
              <div className="flex flex-wrap items-center gap-8">
                <Link href='/contact-us'>
                <button className="pill-button bg-hospital-primary text-white px-10 py-6 text-lg shadow-[0_20px_50px_rgba(227,66,38,0.3)] hover:scale-105 active:scale-95 transition-all cursor-pointer">
                  Book Appointment
                  <Calendar size={20} />
                </button>
                </Link>
                <a href="tel:+919416708092" className="flex items-center gap-5 group">
                  <div className="w-16 h-16 rounded-full border-2 border-gray-100 flex items-center justify-center group-hover:bg-hospital-primary group-hover:border-hospital-primary group-hover:text-white transition-all duration-500 shadow-xl group-hover:shadow-hospital-primary/40">
                    <Phone size={24} />
                  </div>
                  <div className="text-left">
                    <div className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">Emergency 24/7</div>
                    <div className="text-xl font-black text-hospital-accent group-hover:text-hospital-primary transition-colors">+91 94167 08092</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="mt-24 grid grid-cols-3 gap-12 border-t border-gray-100 pt-12">
              {[
                { label: "Patients Served", val: "50,000+" },
                { label: "Medical Experts", val: "25+" },
                { label: "Success Rate", val: "99.9%" }
              ].map(stat => (
                <div key={stat.label} className="group cursor-default">
                  <div className="text-4xl font-serif italic font-black text-hospital-primary group-hover:scale-110 transition-transform origin-left">{stat.val}</div>
                  <div className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/5.5] rounded-[5rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.1)] border-[20px] border-white">
              <img 
                src="/hospital.jpeg" 
                alt="Shree Hari Hospital Excellence" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-hospital-accent/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-12 left-12 right-12 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-hospital-primary flex items-center justify-center">
                    <ShieldCheck size={20} />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest">Certified Excellence</span>
                </div>
                <h3 className="text-4xl font-serif italic font-black leading-tight">Trusted by thousands <br /> in Haryana.</h3>
              </div>
            </div>
            
            {/* Dynamic Floating Elements */}
            <motion.div 
              animate={{ y: [0, -20, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-12 -right-12 bg-white p-8 rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.1)] z-20 border border-gray-50 flex items-center gap-5"
            >
              <div className="w-14 h-14 rounded-2xl bg-hospital-primary/10 text-hospital-primary flex items-center justify-center shadow-inner">
                <HeartPulse size={32} />
              </div>
              <div>
                <div className="text-lg font-black text-hospital-accent leading-none mb-1">24/7 Care</div>
                <div className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Emergency Services</div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 20, 0], rotate: [0, -2, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-12 -left-12 bg-hospital-accent p-8 rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.2)] z-20 flex items-center gap-5 text-white"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                <Stethoscope size={32} className="text-hospital-primary" />
              </div>
              <div>
                <div className="text-lg font-black leading-none mb-1">Expert Doctors</div>
                <div className="text-[10px] text-white/40 font-black uppercase tracking-widest">Top Specialists</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection
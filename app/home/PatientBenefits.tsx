
'use client'
import React, { useState, useEffect } from 'react';
import { HOSPITAL_DATA } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { HeartPulse, Microscope, ShieldCheck, Users, Zap } from 'lucide-react';



const PatientBenefits = () => {
  const benefits = [
    {
      title: "Advanced Diagnostics",
      desc: "Equipped with the latest digital imaging and laboratory technology for precise diagnosis.",
      icon: <Microscope size={32} />
    },
    {
      title: "Expert Specialists",
      desc: "Our team consists of highly qualified consultants from top medical institutions.",
      icon: <Users size={32} />
    },
    {
      title: "24/7 Emergency",
      desc: "Round-the-clock emergency services with a dedicated trauma care unit.",
      icon: <Zap size={32} />
    },
    {
      title: "Compassionate Care",
      desc: "We prioritize patient comfort and emotional well-being alongside clinical excellence.",
      icon: <HeartPulse size={32} />
    }
  ];

  return (
    <section className="py-32 bg-hospital-accent text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-full h-full bg-hospital-primary/5 -z-10" />
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 mb-24">
          <div className="max-w-2xl">
            <span className="micro-label !text-hospital-primary mb-6 block">Why Choose Us</span>
            <h2 className="editorial-heading text-7xl mb-8">Good for <br /> <span className="text-hospital-primary italic lowercase">our patients</span></h2>
            <p className="text-xl text-white/50 leading-relaxed">
              We combine medical expertise with a patient-first approach to ensure the best possible outcomes for every individual who walks through our doors.
            </p>
          </div>
          <div className="lg:pt-20">
            <div className="w-32 h-32 rounded-full border border-white/10 flex items-center justify-center text-hospital-primary animate-spin-slow">
              <ShieldCheck size={64} />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-10 rounded-[3rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
            >
              <div className="w-16 h-16 rounded-2xl bg-hospital-primary/20 text-hospital-primary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                {benefit.icon}
              </div>
              <h4 className="text-xl font-bold mb-4">{benefit.title}</h4>
              <p className="text-sm text-white/40 leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


export default PatientBenefits
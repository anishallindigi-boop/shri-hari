
'use client'
import React, { useState, useEffect } from 'react';
import { HOSPITAL_DATA } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { Activity } from 'lucide-react';

const Services = () => {
  const services = [
    { id: 'brain-spine', title: "Brain & Spine Surgery", desc: "Expert neurosurgical care for complex brain and spinal conditions.", price: "Consultation" },
    { id: 'orthopedic', title: "Orthopedic Care", desc: "Advanced bone and joint treatments including robotic surgery.", price: "Consultation" },
    { id: 'urology', title: "Urology Department", desc: "Specialized care for urinary tract and reproductive health.", price: "Consultation" },
    { id: 'cardiology', title: "Cardiology", desc: "Comprehensive heart care and diagnostic services.", price: "Consultation" },
    { id: 'dental', title: "Dental Department", desc: "Complete oral healthcare and restorative dentistry.", price: "Consultation" },
  ];

  return (
    <section id="services" className="py-32 bg-hospital-bg rounded-[5rem]">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <h2 className="editorial-heading text-6xl mb-4">Our medical <br /> <span className="text-hospital-primary italic lowercase">services</span> <span className="text-sm font-sans font-normal normal-case text-gray-400 tracking-normal ml-4">{`{What you get}`}</span></h2>
          </div>
          <Link href="/departments" className="text-sm font-bold uppercase tracking-widest text-hospital-primary border-b-2 border-hospital-primary pb-1">See all departments</Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, idx) => (
            <motion.div 
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="service-card group"
            >
              <div className="flex justify-between items-start mb-8">
                <span className="number-label">0{idx + 1}</span>
                <Activity className="text-hospital-primary opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
              </div>
              <h4 className="text-2xl font-bold mb-4">{s.title}</h4>
              <p className="text-gray-500 mb-8 leading-relaxed text-sm">{s.desc}</p>
              <div className="flex justify-between items-center pt-6 border-t border-gray-50">
                <Link href={`/departments/${s.id}`} className="text-xs font-bold uppercase tracking-widest text-hospital-primary hover:underline">View Department</Link>
                <span className="text-xs font-bold text-gray-400">{s.price}</span>
              </div>
            </motion.div>
          ))}
          
          <div className="service-card bg-hospital-primary text-white flex flex-col justify-center items-center text-center">
            <h4 className="text-2xl font-serif italic mb-4">Need help choosing?</h4>
            <p className="text-white/70 text-sm mb-8">Contact our manager for a free consultation</p>
            <button className="pill-button bg-white text-hospital-primary">Contact us</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
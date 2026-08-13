'use client';

import React, { useEffect } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowLeft, Activity, Stethoscope, HeartPulse, ChevronRight, Plus } from 'lucide-react';
import { HOSPITAL_DATA } from '../../constants';

const page = () => {
  const params = useParams();
  const id = params?.id as string;

  // Department mapping
  const deptMap: Record<string, { title: string; icon: React.ReactNode; color: string;image:string; facilities: string[] }> = {
    'brain-spine': {
      title: "Brain & Spine Surgery",
      
      icon: <Stethoscope size={40} />,
      color: "hospital-primary",
      facilities: HOSPITAL_DATA.facilities.brainSpine,
           image: "/brain.jpeg"
    },
    'orthopedic': {
      title: "Orthopedic Care",
      icon: <HeartPulse size={40} />,
      color: "hospital-red",
         image: "/orthopedic.jpeg",
      facilities: HOSPITAL_DATA.facilities.orthopedic
    },
    'urology': {
      title: "Urology",
      icon: <Activity size={40} />,
      color: "hospital-primary",
      facilities: HOSPITAL_DATA.facilities.urology,
          image: "/urology.jpeg"
    },
    'cardiology': {
      title: "Cardiology",
      icon: <HeartPulse size={40} />,
      color: "hospital-red",
      facilities: HOSPITAL_DATA.facilities.cardiology,
         image: "/cardiology.jpeg"
    },
    'dental': {
      title: "Dental",
      icon: <Plus size={40} />,
      color: "hospital-primary",
      facilities: HOSPITAL_DATA.facilities.dental,
            image: "/dental.jpeg"
    },
    'gynae': {
      title: "Gynae & Infertility",
      icon: <HeartPulse size={40} />,
      color: "hospital-accent",
      facilities: HOSPITAL_DATA.facilities.gynae,
         image: "/gynae.png"
    },
    'pediatrics': {
      title: "Pediatrics",
      icon: <Activity size={40} />,
      color: "hospital-primary",
      facilities: HOSPITAL_DATA.facilities.pediatrics,
          image: "/pediatrics.jpeg"
    }
  };

  const dept = deptMap[id || ''] || deptMap['brain-spine'];
  const { title, icon, color, facilities,image } = dept;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Handle invalid department IDs
  if (!deptMap[id || '']) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-hospital-bg pt-32 pb-20 relative overflow-hidden">
      {/* Vertical Rail Text */}
      <div className="absolute top-1/2 -right-12 -translate-y-1/2 hidden xl:block">
        <span className="vertical-text text-[10rem] font-serif italic font-black text-hospital-primary/5 select-none uppercase tracking-tighter">
          {id?.replace(/-/g, ' ')}
        </span>
      </div>

      <div className="max-w-[1200px] mx-auto px-8 relative z-10">
        <Link 
          href="/departments" 
          className="inline-flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-hospital-primary mb-12 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <div className="grid lg:grid-cols-[0.6fr_0.4fr] gap-20 items-start">
          <div>
            <div className={`w-20 h-20 rounded-3xl bg-${color}/10 text-${color} flex items-center justify-center mb-10`}>
              {icon}
            </div>
            <h1 className="editorial-heading text-7xl mb-8">{title}</h1>
            <p className="text-2xl text-gray-500 leading-relaxed mb-12">
              Our {title} department is equipped with the latest diagnostic and surgical technologies, providing world-class care for complex conditions.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-16">
              {facilities.map((item, idx) => (
                <motion.div 
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-gray-50 group hover:border-hospital-primary/30 transition-all"
                >
                  <div className={`w-2 h-2 rounded-full bg-${color}`} />
                  <span className="font-bold text-sm group-hover:text-hospital-primary transition-colors">{item}</span>
                </motion.div>
              ))}
            </div>

            <div className="p-10 rounded-[3rem] bg-hospital-primary text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 -skew-x-12 transform origin-top-right" />
              <div className="relative z-10">
                <h3 className="text-3xl font-serif italic mb-6">Need a consultation?</h3>
                <p className="text-white/70 mb-10 max-w-md">Our specialists are available for in-depth consultations and second opinions.</p>
              <Link href='/contact-us'>
                <button className="pill-button bg-white text-hospital-primary cursor-pointer">
                  Book an Appointment
                  <ChevronRight size={18} />
                </button>
                </Link>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src={image} 
                alt={title} 
                className="w-full h-auto object-cover" 
                referrerPolicy="no-referrer" 
              />
            </div>
            
            <div className="p-10 rounded-[3rem] bg-white border border-gray-100">
              <h4 className="text-xl font-bold mb-6">Department Stats</h4>
              <div className="space-y-6">
                {[
                  { label: "Success Rate", value: "99.2%" },
                  { label: "Annual Procedures", value: "1,200+" },
                  { label: "Specialists", value: "5+" },
                ].map(stat => (
                  <div key={stat.label} className="flex justify-between items-end border-b border-gray-50 pb-4">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</span>
                    <span className="text-2xl font-serif italic font-black text-hospital-primary">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;

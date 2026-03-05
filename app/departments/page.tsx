'use client'
import React, { useEffect } from 'react';

import { motion } from 'motion/react';
import { Activity, ArrowRight, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const page = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const departments = [
    { 
      id: 'brain-spine', 
      title: "Brain & Spine Surgery", 
      desc: "Advanced neurosurgical care for complex brain and spinal conditions using state-of-the-art technology.",
      image: "https://picsum.photos/seed/neuro/800/600"
    },
    { 
      id: 'orthopedic', 
      title: "Orthopedic Care", 
      desc: "Comprehensive bone and joint care, including robotic joint replacements and sports medicine.",
      image: "https://picsum.photos/seed/ortho/800/600"
    },
    { 
      id: 'urology', 
      title: "Urology Department", 
      desc: "Expert diagnosis and treatment for urinary tract and male reproductive system conditions.",
      image: "https://picsum.photos/seed/uro/800/600"
    },
    { 
      id: 'cardiology', 
      title: "Cardiology", 
      desc: "Heart care excellence, from preventive screenings to advanced cardiovascular treatments.",
      image: "https://picsum.photos/seed/cardio/800/600"
    },
    { 
      id: 'dental', 
      title: "Dental Department", 
      desc: "Specialized dental care including periodontics, restorative dentistry, and oral hygiene.",
      image: "https://picsum.photos/seed/dental/800/600"
    },
    { 
      id: 'gynae', 
      title: "Gynae & Infertility", 
      desc: "Compassionate care for women's health, maternity, and advanced infertility treatments.",
      image: "https://picsum.photos/seed/gynae/800/600"
    },
    { 
      id: 'pediatrics', 
      title: "Pediatrics", 
      desc: "Dedicated healthcare for infants, children, and adolescents in a child-friendly environment.",
      image: "https://picsum.photos/seed/peds/800/600"
    }
  ];

  return (
    <div className="min-h-screen bg-hospital-bg pt-32 pb-20">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="mb-20">
          <span className="micro-label !text-hospital-primary mb-4 block">Our Expertise</span>
          <h1 className="editorial-heading text-7xl mb-4">Medical <br /> <span className="text-hospital-primary italic lowercase">Departments</span></h1>
          <p className="text-xl text-gray-500 max-w-2xl leading-relaxed">
            We offer specialized care across a wide range of medical disciplines, each led by experienced consultants and supported by modern infrastructure.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {departments.map((dept, idx) => (
            <motion.div 
              key={dept.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <Link href={`/departments/${dept.id}`} className="block">
                <div className="relative aspect-[16/9] rounded-[3rem] overflow-hidden mb-8 shadow-sm group-hover:shadow-2xl transition-all duration-700">
                  <img 
                    src={dept.image} 
                    alt={dept.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-hospital-ink/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute bottom-10 left-10 right-10">
                    <div className="flex items-center gap-4 text-white mb-2">
                      <div className="w-10 h-10 rounded-xl bg-hospital-primary flex items-center justify-center">
                        <Activity size={20} />
                      </div>
                      <h3 className="text-3xl font-serif italic font-black">{dept.title}</h3>
                    </div>
                  </div>
                </div>
                <div className="px-4 flex justify-between items-start gap-10">
                  <p className="text-gray-500 leading-relaxed max-w-md">{dept.desc}</p>
                  <div className="w-14 h-14 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-hospital-primary group-hover:text-white transition-all duration-500 shrink-0">
                    <ArrowRight size={24} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default page;

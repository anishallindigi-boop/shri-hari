'use client'
import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Plus, Search, Filter } from 'lucide-react';
import { HOSPITAL_DATA } from '../constants';
import Link from 'next/link';

const page = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-hospital-bg pt-32 pb-20">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <span className="micro-label !text-hospital-primary mb-4 block">Our Team</span>
            <h1 className="editorial-heading text-7xl mb-4">World-Class <br /> <span className="text-hospital-primary italic lowercase">Specialists</span></h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search doctors..." 
                className="pl-12 pr-6 py-3 rounded-full bg-white border border-gray-100 outline-none focus:border-hospital-primary transition-all w-64"
              />
            </div>
            <button className="p-3 rounded-full bg-white border border-gray-100 text-gray-400 hover:text-hospital-primary transition-colors">
              <Filter size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {HOSPITAL_DATA.doctors.map((doc, idx) => (
            <motion.div 
              key={doc.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="group relative"
            >
              {/* <Link href={`/doctors/${doc.name.toLowerCase().replace(/\s+/g, '-')}`}> */}
                <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden mb-6 relative shadow-sm group-hover:shadow-xl transition-all duration-500">
                  <img 
                    src={doc.image} 
                    alt={doc.name} 
                    className="w-full h-full object-cover group-hover:scale-105 object-top transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-hospital-ink/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <button className="w-full py-3 bg-white text-hospital-primary font-bold rounded-xl text-xs uppercase tracking-widest">
                      View Profile
                    </button>
                  </div>
                  <div className="absolute top-6 right-6">
                    <div className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center text-hospital-primary shadow-lg">
                      <Plus size={20} />
                    </div>
                  </div>
                </div>
                <div className="px-2">
                  <h4 className="text-xl font-bold mb-1 group-hover:text-hospital-primary transition-colors">{doc.name}</h4>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-hospital-primary mb-2">{doc.specialty}</p>
                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-1">{doc.qualifications}</p>
                </div>
              {/* </Link> */}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default page;

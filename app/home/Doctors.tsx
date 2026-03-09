
'use client'
import React, { useState, useEffect } from 'react';
import { HOSPITAL_DATA } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';


const Doctors = () => {
  return (
    <section id="doctors" className="py-32 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="text-left">
            <h2 className="editorial-heading text-8xl mb-6">Meet our <span className="text-hospital-primary italic lowercase">doctors</span></h2>
            <p className="text-gray-400 max-w-2xl text-lg">
              Medicine <span className="text-hospital-ink font-bold italic">starts with science</span> — but true healing <span className="text-hospital-ink font-bold italic">begins with trust</span>.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-3 mr-4">
              <button className="doctor-prev w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-hospital-primary hover:text-white transition-all">
                <ChevronLeft size={20} />
              </button>
              <button className="doctor-next w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-hospital-primary hover:text-white transition-all">
                <ChevronRight size={20} />
              </button>
            </div>
            <Link href="/doctors" className="pill-button border border-hospital-primary text-hospital-primary hover:bg-hospital-primary hover:text-white">
              View All Doctors
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          navigation={{
            prevEl: '.doctor-prev',
            nextEl: '.doctor-next',
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="!pb-12 min-h-[400px]"
        >
          {HOSPITAL_DATA.doctors.map((doc) => (
            <SwiperSlide key={doc.name}>
              <motion.div 
                className="group relative h-full"
              >
                {/* <Link href={`/doctor/${doc.name.toLowerCase().replace(/\s+/g, '-')}`}> */}
                  <div className="aspect-[3/4] rounded-[3rem] overflow-hidden mb-8 relative">
                    <img 
                      src={doc.image} 
                      alt={doc.name} 
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-6 right-6">
                      <div className="w-12 h-12 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center text-hospital-primary shadow-lg">
                        <Plus size={24} />
                      </div>
                    </div>
                  </div>
                  <div className="px-4">
                    <h4 className="text-2xl font-bold mb-2 group-hover:text-hospital-primary transition-colors">{doc.name}</h4>
                    <p className="micro-label !text-hospital-primary mb-4">{doc.specialty}</p>
                    <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">{doc.qualifications}</p>
                  </div>
                {/* </Link> */}
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};


export default Doctors
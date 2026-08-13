'use client';

import React, { useEffect } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowLeft, Phone, Calendar, Award, ShieldCheck, Star } from 'lucide-react';
import { HOSPITAL_DATA } from '../../constants';

const page = () => {
  const params = useParams();
  const id = params?.id as string;
  console.log(id);
  
  const doctor = HOSPITAL_DATA.doctors.find(
    d => d.name.toLowerCase().replace(/\s+/g, '-') === id
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!doctor) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-hospital-bg pt-32 pb-20 relative overflow-hidden">
      {/* Vertical Rail Text */}
      <div className="absolute top-1/2 -right-12 -translate-y-1/2 hidden xl:block">
        <span className="vertical-text text-[10rem] font-serif italic font-black text-hospital-primary/5 select-none uppercase tracking-tighter">
          {doctor.name.split(' ')[0]}
        </span>
      </div>

      <div className="max-w-[1200px] mx-auto px-8 relative z-10">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-hospital-primary mb-12 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to all doctors
        </Link>

        <div className="grid lg:grid-cols-[0.4fr_0.6fr] gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white">
              <img 
                src={doctor.image} 
                alt={doctor.name} 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer" 
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-hospital-accent text-white p-6 rounded-2xl shadow-xl">
              <div className="text-2xl font-serif italic font-black">15+</div>
              <div className="text-[10px] font-bold uppercase tracking-widest">Years of Exp.</div>
            </div>
          </motion.div>

          <div>
            <span className="micro-label !text-hospital-primary mb-4 block">{doctor.specialty}</span>
            <h1 className="editorial-heading text-7xl mb-6">{doctor.name}</h1>
            <p className="text-xl text-gray-500 mb-10 leading-relaxed font-medium italic">
              &ldquo;{doctor.qualifications}&rdquo;
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              <div className="p-6 rounded-2xl bg-white border border-gray-100 flex items-center gap-4">
                <div className="w-12 h-12 bg-hospital-primary/10 text-hospital-primary rounded-xl flex items-center justify-center">
                  <Award size={24} />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Accreditation</div>
                  <div className="font-bold">Gold Medalist</div>
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-gray-100 flex items-center gap-4">
                <div className="w-12 h-12 bg-hospital-primary/10 text-hospital-primary rounded-xl flex items-center justify-center">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Verification</div>
                  <div className="font-bold">Verified Specialist</div>
                </div>
              </div>
            </div>

            <div className="prose prose-gray max-w-none mb-12">
              <h3 className="text-2xl font-serif mb-4">Professional Biography</h3>
              <p className="text-gray-600 leading-relaxed">
                {doctor.name} is a renowned specialist in {doctor.specialty.toLowerCase()}. With extensive training and a commitment to patient-centered care, they have successfully performed thousands of procedures. Their approach combines the latest clinical research with a compassionate understanding of each patient&apos;s unique needs.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="pill-button bg-hospital-primary text-white shadow-xl shadow-hospital-primary/30">
                Book Appointment
                <Calendar size={18} />
              </button>
              <button className="pill-button border border-hospital-primary text-hospital-primary hover:bg-hospital-primary hover:text-white">
                Contact Office
                <Phone size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-32">
          <h2 className="editorial-heading text-4xl mb-12">
            Patient <span className="text-hospital-primary italic lowercase">Reviews</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2].map(i => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-50">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex text-hospital-accent">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-xs text-gray-300 font-bold">2 weeks ago</span>
                </div>
                <p className="text-gray-600 italic mb-6">
                  &ldquo;The care I received from {doctor.name} was exceptional. They took the time to explain every detail of my treatment plan, which made me feel very comfortable.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100" />
                  <span className="font-bold text-sm">Verified Patient</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;

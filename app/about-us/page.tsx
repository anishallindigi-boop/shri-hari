'use client'
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

import { ShieldCheck, Target, Heart, Award, Users, Building2, Microscope, Stethoscope } from 'lucide-react';
import Link from 'next/link';

const page = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const stats = [
    { label: "Years of Excellence", value: "25+" },
    { label: "Expert Doctors", value: "50+" },
    { label: "Successful Surgeries", value: "10,000+" },
    { label: "Happy Patients", value: "50,000+" }
  ];

  const values = [
    {
      icon: <Heart className="text-hospital-primary" size={32} />,
      title: "Patient Centricity",
      desc: "Putting patients at the heart of everything we do, ensuring compassionate and personalized care."
    },
    {
      icon: <ShieldCheck className="text-hospital-primary" size={32} />,
      title: "Integrity & Trust",
      desc: "Maintaining the highest ethical standards and transparency in all our medical practices."
    },
    {
      icon: <Target className="text-hospital-primary" size={32} />,
      title: "Clinical Excellence",
      desc: "Striving for the best clinical outcomes through advanced technology and expert medical staff."
    },
    {
      icon: <Microscope className="text-hospital-primary" size={32} />,
      title: "Innovation",
      desc: "Continuously adopting the latest medical advancements and surgical techniques."
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-hospital-accent text-white rounded-b-[5rem]">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-hospital-primary/10 -skew-x-12 transform origin-top-right" />
        <div className="max-w-[1400px] mx-auto px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="micro-label !text-hospital-primary mb-6 block">Our Legacy</span>
            <h1 className="editorial-heading text-8xl mb-8">Healing with <br /> <span className="text-hospital-primary italic lowercase">compassion</span></h1>
            <p className="text-white/60 text-xl leading-relaxed">
              For over two decades, Shree Hari Multi-Specialty Hospital has been a beacon of hope and healing in Karnal, providing world-class healthcare with a human touch.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-6xl font-serif italic font-black text-hospital-primary mb-4">{stat.value}</div>
                <div className="text-xs font-black uppercase tracking-widest text-hospital-accent">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-hospital-bg rounded-[5rem] mx-4">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-[4rem] overflow-hidden shadow-2xl">
                <img 
                  src="/about-us.png" 
                  alt="Hospital Building" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100 hidden md:block">
                <div className="flex items-center gap-4 mb-4">
                  <Award className="text-hospital-primary" size={32} />
                  <div className="text-sm font-black text-hospital-accent uppercase tracking-widest">NABH Accredited</div>
                </div>
                <p className="text-xs text-gray-400 font-bold max-w-[200px]">Recognized for excellence in patient safety and quality of care.</p>
              </div>
            </motion.div>

            <div className="space-y-12">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="editorial-heading text-6xl mb-6">Our <span className="text-hospital-primary italic lowercase">Mission</span></h2>
                <p className="text-gray-500 text-lg leading-relaxed">
                  To provide accessible, affordable, and high-quality healthcare services to the community through clinical excellence, advanced technology, and compassionate care.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h2 className="editorial-heading text-6xl mb-6">Our <span className="text-hospital-primary italic lowercase">Vision</span></h2>
                <p className="text-gray-500 text-lg leading-relaxed">
                  To be the most trusted healthcare provider in the region, recognized for our commitment to medical innovation and patient-centric healing.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-20">
            <span className="micro-label !text-hospital-primary mb-4 block">What Drives Us</span>
            <h2 className="editorial-heading text-7xl">Our Core <span className="text-hospital-primary italic lowercase">Values</span></h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-10 rounded-[3rem] bg-white border border-gray-100 hover:border-hospital-primary transition-all group shadow-sm hover:shadow-xl"
              >
                <div className="w-16 h-16 rounded-2xl bg-hospital-bg flex items-center justify-center mb-8 group-hover:bg-hospital-primary group-hover:text-white transition-all">
                  {value.icon}
                </div>
                <h3 className="text-xl font-black text-hospital-accent mb-4">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="py-20 bg-hospital-accent text-white rounded-[5rem] mx-4 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 bg-hospital-primary rounded-full blur-[100px]" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-hospital-primary rounded-full blur-[100px]" />
        </div>
        
        <div className="max-w-[1400px] mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="editorial-heading text-6xl mb-8">World-Class <br /> <span className="text-hospital-primary italic lowercase">Infrastructure</span></h2>
              <div className="space-y-8">
                {[
                  { icon: <Building2 size={24} />, title: "Modern ICU & NICU", desc: "Equipped with advanced life support systems and 24/7 monitoring." },
                  { icon: <Microscope size={24} />, title: "Advanced Diagnostics", desc: "In-house pathology, radiology, and high-end imaging services." },
                  { icon: <Stethoscope size={24} />, title: "Modular OTs", desc: "State-of-the-art operation theaters with laminar airflow for zero infection." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-hospital-primary">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-black mb-2">{item.title}</h4>
                      <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden">
                  <img src="/icu.jpeg" alt="ICU" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="aspect-square rounded-[3rem] overflow-hidden">
                  <img src="/ad-diagnostics.jpeg" alt="Lab" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="space-y-6 pt-12">
                <div className="aspect-square rounded-[3rem] overflow-hidden">
                  <img src="/nicu.jpeg" alt="OT" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden">
                  <img src="/ot.jpeg" alt="Ward" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <Users className="text-hospital-primary mx-auto mb-8" size={64} />
            <h2 className="editorial-heading text-7xl mb-8">Meet our <br /> <span className="text-hospital-primary italic lowercase">medical experts</span></h2>
            <p className="text-gray-500 text-xl leading-relaxed mb-12">
              Our team of highly qualified and experienced doctors is dedicated to providing you with the best possible care.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/doctors" className="pill-button bg-hospital-accent text-white px-12 py-6">
                Our Doctors
              </Link>
              <Link href="/contact-us" className="pill-button border-2 border-hospital-accent text-hospital-accent px-12 py-6 hover:bg-hospital-accent hover:text-white transition-all">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default page;

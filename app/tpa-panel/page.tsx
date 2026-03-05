'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, CreditCard, CheckCircle2, Info, ArrowRight, Building2, HeartPulse, Phone } from 'lucide-react';

const page = () => {
  const tpaPartners = [
    { name: "Star Health", type: "Insurance" },
    { name: "HDFC ERGO", type: "Insurance" },
    { name: "ICICI Lombard", type: "Insurance" },
    { name: "Niva Bupa", type: "Insurance" },
    { name: "Care Health", type: "Insurance" },
    { name: "Aditya Birla", type: "Insurance" },
    { name: "Reliance General", type: "Insurance" },
    { name: "Bajaj Allianz", type: "Insurance" },
    { name: "SBI General", type: "Insurance" },
    { name: "TATA AIG", type: "Insurance" },
    { name: "United India", type: "Govt. PSU" },
    { name: "New India Assurance", type: "Govt. PSU" },
    { name: "National Insurance", type: "Govt. PSU" },
    { name: "Oriental Insurance", type: "Govt. PSU" },
    { name: "Medi Assist", type: "TPA" },
    { name: "MD India", type: "TPA" },
    { name: "Heritage Health", type: "TPA" },
    { name: "Family Health Plan", type: "TPA" },
    { name: "Raksha TPA", type: "TPA" },
    { name: "Vidal Health", type: "TPA" }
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
            <span className="micro-label !text-hospital-primary mb-6 block">Cashless Treatment</span>
            <h1 className="editorial-heading text-8xl mb-8">TPA & <br /> <span className="text-hospital-primary italic lowercase">Insurance Panel</span></h1>
            <p className="text-white/60 text-xl leading-relaxed">
              We are empaneled with major insurance companies and TPAs to provide seamless cashless treatment to our patients.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: <ShieldCheck size={32} />,
                title: "Cashless Facility",
                desc: "Get treated without immediate out-of-pocket expenses through our extensive network of partners."
              },
              {
                icon: <CreditCard size={32} />,
                title: "Hassle-free Claims",
                desc: "Our dedicated TPA desk handles all the paperwork and coordination with your insurance provider."
              },
              {
                icon: <HeartPulse size={32} />,
                title: "Priority Care",
                desc: "Quick approval processes ensure that your treatment starts without any administrative delays."
              }
            ].map((benefit, i) => (
              <div key={i} className="flex gap-6">
                <div className="w-16 h-16 rounded-2xl bg-hospital-primary/10 text-hospital-primary flex items-center justify-center shrink-0">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="text-xl font-black text-hospital-accent mb-3">{benefit.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-20 bg-hospital-bg rounded-[5rem] mx-4">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="editorial-heading text-6xl mb-6">Our Empaneled <br /> <span className="text-hospital-primary italic lowercase">Partners</span></h2>
              <p className="text-gray-500 text-lg">We work with the leading insurance providers in India to ensure you get the best coverage.</p>
            </div>
            <div className="flex items-center gap-4 p-6 rounded-3xl bg-white shadow-xl">
              <Building2 size={24} className="text-hospital-primary" />
              <p className="text-xs font-black uppercase tracking-widest text-hospital-accent">20+ Active Partnerships</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {tpaPartners.map((partner, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-gray-50 group text-center"
              >
                <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto mb-6 group-hover:bg-hospital-primary group-hover:text-white transition-all">
                  <CheckCircle2 size={24} />
                </div>
                <h4 className="text-sm font-black text-hospital-accent mb-2 group-hover:text-hospital-primary transition-colors">{partner.name}</h4>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">{partner.type}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Info */}
      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="bg-white border-2 border-hospital-primary/20 rounded-[4rem] p-12 lg:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 text-hospital-primary/5">
              <Info size={200} />
            </div>
            <div className="grid lg:grid-cols-2 gap-20 relative z-10">
              <div>
                <h2 className="text-4xl font-black text-hospital-accent mb-8">Important <span className="text-hospital-primary italic font-serif">Information</span></h2>
                <ul className="space-y-6">
                  {[
                    "Please bring your original Insurance ID card and a valid Photo ID proof.",
                    "Cashless facility is subject to approval from the respective TPA/Insurance company.",
                    "Co-payment or non-medical expenses as per policy terms must be settled by the patient.",
                    "In case of emergency, the TPA desk must be notified within 24 hours of admission."
                  ].map((info, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-hospital-primary text-white flex items-center justify-center shrink-0 mt-1">
                        <ArrowRight size={14} />
                      </div>
                      <p className="text-gray-600 font-medium">{info}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-center">
                <div className="bg-hospital-bg p-10 rounded-[3rem] border border-gray-100">
                  <h3 className="text-2xl font-black text-hospital-accent mb-4">Need Help?</h3>
                  <p className="text-gray-500 mb-8">Our dedicated TPA desk is available to assist you with your insurance queries and claim process.</p>
                  <div className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-sm">
                    <div className="w-12 h-12 rounded-xl bg-hospital-primary text-white flex items-center justify-center">
                      <Phone size={24} />
                    </div>
                    <div>
                      <div className="text-xs font-black text-gray-400 uppercase tracking-widest">TPA Desk Hotline</div>
                      <div className="text-xl font-black text-hospital-accent">+91 94167 08092</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default page;

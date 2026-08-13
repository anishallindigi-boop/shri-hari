'use client'
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, Mail, Clock, MessageSquare, Send, ArrowRight, ShieldCheck, Globe } from 'lucide-react';

const ContactUsPage = () => {
  const [status, setStatus] = useState("");

  async function handleSubmit(
  event: React.FormEvent<HTMLFormElement>
) {
  event.preventDefault();

  // Save form reference BEFORE await
  const form = event.currentTarget;

  setStatus("Sending...");

  const formData = new FormData(form);

  try {
    const response = await fetch("/api/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(Object.fromEntries(formData)),
    });

    if (response.ok) {
      form.reset();
      setStatus("Message sent successfully.");
    } else {
      const data = await response.json();
      setStatus(data.error || "Unable to send message.");
    }
  } catch (error) {
    console.error(error);
    setStatus("Something went wrong. Please try again.");
  }
}

  return (
    <div className="pt-32 pb-20 bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-hospital-primary/5 -skew-x-12 transform origin-top-right" />
        <div className="max-w-[1400px] mx-auto px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="micro-label !text-hospital-primary mb-6 block">Get in Touch</span>
            <h1 className="editorial-heading text-8xl mb-8">Contact <br /> <span className="text-hospital-primary italic lowercase">our team</span></h1>
            <p className="text-gray-500 text-xl leading-relaxed">
              Have questions or need to schedule a visit? We&apos;re here to help you 24/7. Reach out to us through any of the channels below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Phone size={32} />, 
                title: "Call Us", 
                details: ["+91 94167 08092", "+91 99919 88809"],
                label: "24/7 Emergency Support",
                color: "bg-hospital-primary"
              },
              { 
                icon: <MapPin size={32} />, 
                title: "Visit Us", 
                details: ["31, Ashoka Colony, Dyal Singh Colony, Karnal, Haryana 132001"],
                label: "Main Hospital Campus",
                color: "bg-hospital-accent"
              },
              { 
                icon: <Mail size={32} />, 
                title: "Email Us", 
                details: ["mktshreehari@gmail.com"],
                label: "General Inquiries",
                color: "bg-blue-600"
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-12 rounded-[4rem] bg-gray-50 border border-gray-100 hover:border-hospital-primary transition-all group"
              >
                <div className={`w-16 h-16 rounded-2xl ${item.color} text-white flex items-center justify-center mb-10 shadow-lg group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <h3 className="text-2xl font-black text-hospital-accent mb-6">{item.title}</h3>
                <div className="space-y-2 mb-8">
                  {item.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600 font-medium">{detail}</p>
                  ))}
                </div>
                <div className="pt-6 border-t border-gray-200">
                  <span className="text-[10px] font-black uppercase tracking-widest text-hospital-primary">{item.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map & Form Section */}
      <section className="py-20 bg-hospital-bg rounded-[5rem] mx-4">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-20">
            {/* Form */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 lg:p-16 rounded-[4rem] shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-12 text-hospital-primary/5">
                <MessageSquare size={120} />
              </div>
              <h2 className="text-4xl font-black text-hospital-accent mb-10 relative z-10">Send us a <span className="text-hospital-primary italic font-serif">message</span></h2>
              
              <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="micro-label">Full Name</label>
                    <input name="name" type="text" required className="w-full border-b border-gray-100 py-4 outline-none focus:border-hospital-primary transition-colors bg-transparent" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="micro-label">Email Address</label>
                    <input name="email" type="email" required className="w-full border-b border-gray-100 py-4 outline-none focus:border-hospital-primary transition-colors bg-transparent" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="micro-label">Phone Number</label>
                    <input name="phone" type="tel" required className="w-full border-b border-gray-100 py-4 outline-none focus:border-hospital-primary transition-colors bg-transparent" placeholder="+91 00000 00000" />
                  </div>
                  <div className="space-y-2">
                    <label className="micro-label">Subject</label>
                    <select name="subject" required className="w-full border-b border-gray-100 py-4 outline-none focus:border-hospital-primary transition-colors bg-transparent">
                      <option>General Inquiry</option>
                      <option>Appointment Request</option>
                      <option>Feedback</option>
                      <option>Medical Record Request</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="micro-label">Your Message</label>
                  <textarea name="message" rows={4} required className="w-full border-b border-gray-100 py-4 outline-none focus:border-hospital-primary transition-colors bg-transparent resize-none" placeholder="How can we help you today?" />
                </div>
                <button className="pill-button bg-hospital-accent text-white w-full justify-center py-6 group">
                  Send Message
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
                {status && <p className="text-sm font-semibold text-hospital-accent">{status}</p>}
              </form>
            </motion.div>

            {/* Map Placeholder / Info */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col justify-center"
            >
              <div className="mb-12">
                <h2 className="editorial-heading text-6xl mb-8">Find us in <br /> <span className="text-hospital-primary italic lowercase">Karnal</span></h2>
                <p className="text-gray-500 text-lg leading-relaxed mb-10">
                  Located at the heart of Karnal, our hospital is easily accessible from all parts of the city. We are situated near Namaste Chowk, a prominent landmark.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4 text-hospital-accent font-bold">
                    <Clock className="text-hospital-primary" />
                    <span>Open 24 Hours, 7 Days a Week</span>
                  </div>
                  <div className="flex items-center gap-4 text-hospital-accent font-bold">
                    <ShieldCheck className="text-hospital-primary" />
                    <span>Full NABH Accredited Facility</span>
                  </div>
                  <div className="flex items-center gap-4 text-hospital-accent font-bold">
                    <Globe className="text-hospital-primary" />
                    <span>Serving patients across Haryana</span>
                  </div>
                </div>
              </div>

              {/* Styled Map Placeholder */}
              <div className="aspect-video rounded-[4rem] bg-gray-200 overflow-hidden relative group cursor-pointer shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/map/1200/800?grayscale" 
                  alt="Map Location" 
                  className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white p-8 rounded-[3rem] shadow-2xl flex items-center gap-4 border border-gray-100">
                    <div className="w-12 h-12 rounded-2xl bg-hospital-primary text-white flex items-center justify-center">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <div className="text-sm font-black text-hospital-accent">Open in Google Maps</div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Namaste Chowk, Karnal</div>
                    </div>
                    <ArrowRight size={20} className="text-hospital-primary ml-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUsPage;

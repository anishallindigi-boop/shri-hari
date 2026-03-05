'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, Clock, ArrowRight, Search, Mail } from 'lucide-react';
import { BLOG_POSTS } from '../constants';
import Link from 'next/link';

const page = () => {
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
            <span className="micro-label !text-hospital-primary mb-6 block">Health Insights</span>
            <h1 className="editorial-heading text-8xl mb-8">Medical <br /> <span className="text-hospital-primary italic lowercase">knowledge base</span></h1>
            <p className="text-gray-500 text-xl leading-relaxed">
              Stay informed with the latest medical advancements, health tips, and hospital news from our expert medical team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filter (Simplified) */}
      <section className="pb-12">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between border-b border-gray-100 pb-12">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Search articles..." 
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-hospital-primary transition-all"
              />
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 w-full md:w-auto">
              {["All", "Neurology", "Orthopedics", "Cardiology", "Pediatrics"].map((cat, i) => (
                <button 
                  key={i} 
                  className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${i === 0 ? 'bg-hospital-primary text-white shadow-lg shadow-hospital-primary/20' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-12">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {BLOG_POSTS.map((post, i) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group flex flex-col h-full"
              >
                <Link href={`/s/${post.id}`} className="block aspect-[16/10] rounded-[3rem] overflow-hidden mb-8 relative">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6">
                    <span className="px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-hospital-primary shadow-sm">
                      {post.category}
                    </span>
                  </div>
                </Link>
                
                <div className="flex items-center gap-6 mb-6 text-[10px] font-black uppercase tracking-widest text-gray-400">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-hospital-primary" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-hospital-primary" />
                    {post.readTime}
                  </div>
                </div>

                <h3 className="text-2xl font-black text-hospital-accent mb-6 group-hover:text-hospital-primary transition-colors leading-tight">
                  <Link href={`/blogs/${post.id}`}>{post.title}</Link>
                </h3>
                
                <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-1">
                  {post.excerpt}
                </p>

                <div className="pt-8 border-t border-gray-50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-hospital-primary/10 text-hospital-primary flex items-center justify-center">
                      <User size={14} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-hospital-accent">{post.author}</span>
                  </div>
                  <Link href={`/blogs/${post.id}`} className="text-hospital-primary hover:translate-x-2 transition-transform">
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 mt-20">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="bg-hospital-accent rounded-[4rem] p-12 lg:p-20 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 text-white opacity-5">
              <Mail size={200} />
            </div>
            <div className="relative z-10 max-w-2xl">
              <h2 className="editorial-heading text-6xl mb-8">Subscribe to our <br /> <span className="text-hospital-primary italic lowercase">newsletter</span></h2>
              <p className="text-white/60 text-lg mb-10">Get the latest health tips and hospital updates delivered directly to your inbox every month.</p>
              <form className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="flex-1 px-8 py-5 rounded-full bg-white/10 border border-white/10 focus:outline-none focus:border-hospital-primary transition-colors text-white placeholder:text-white/30"
                />
                <button className="pill-button bg-hospital-primary text-white justify-center py-5">
                  Subscribe Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default page;

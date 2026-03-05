'use client';

import React from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, User, Clock, ArrowLeft, Share2, Facebook, Twitter, MessageSquare } from 'lucide-react';
import { BLOG_POSTS } from '../../constants';

const BlogPostPage = () => {
  const params = useParams();
  const id = params?.id as string;
  const post = BLOG_POSTS.find(p => p.id === id);

  if (!post) {
    notFound();
  }

  return (
    <div className="pt-32 pb-20 bg-white min-h-screen">
      {/* Article Header */}
      <header className="py-20 bg-hospital-bg rounded-b-[5rem]">
        <div className="max-w-[1000px] mx-auto px-8">
          <Link 
            href="/blogs" 
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-hospital-primary mb-12 hover:-translate-x-2 transition-transform w-fit"
          >
            <ArrowLeft size={16} />
            Back to Health Insights
          </Link>
          
          <div className="flex items-center gap-4 mb-8">
            <span className="px-4 py-1.5 rounded-full bg-hospital-primary/10 text-[10px] font-black uppercase tracking-widest text-hospital-primary">
              {post.category}
            </span>
            <div className="h-px w-12 bg-gray-200" />
            <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-gray-400">
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-hospital-primary" />
                {post.date}
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-hospital-primary" />
                {post.readTime}
              </div>
            </div>
          </div>

          <h1 className="editorial-heading text-6xl lg:text-7xl mb-12 leading-tight text-hospital-accent">
            {post.title}
          </h1>

          <div className="flex items-center justify-between py-8 border-y border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-hospital-primary/10 text-hospital-primary flex items-center justify-center">
                <User size={24} />
              </div>
              <div>
                <div className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Written by</div>
                <div className="text-lg font-black text-hospital-accent">{post.author}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-hospital-primary hover:text-white hover:border-hospital-primary transition-all">
                <Facebook size={18} />
              </button>
              <button className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-hospital-primary hover:text-white hover:border-hospital-primary transition-all">
                <Twitter size={18} />
              </button>
              <button className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-hospital-primary hover:text-white hover:border-hospital-primary transition-all">
                <Share2 size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="max-w-[1200px] mx-auto px-8 -mt-20">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="aspect-[21/9] rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-white"
        >
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>

      {/* Article Content */}
      <article className="max-w-[1000px] mx-auto px-8 py-24">
        <div 
          className="prose prose-xl prose-hospital max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Article Footer */}
        <div className="mt-24 pt-12 border-t border-gray-100">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-gray-50 p-12 rounded-[3rem]">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-3xl bg-hospital-primary/10 text-hospital-primary flex items-center justify-center">
                <MessageSquare size={32} />
              </div>
              <div>
                <h4 className="text-2xl font-black text-hospital-accent mb-2">Have questions about this?</h4>
                <p className="text-gray-500">Our medical experts are here to provide more details.</p>
              </div>
            </div>
            <Link href="/contact-us" className="pill-button bg-hospital-accent text-white">
              Consult Our Experts
            </Link>
          </div>
        </div>
      </article>

      {/* Related Posts (Simplified) */}
      <section className="py-20 bg-hospital-bg rounded-[5rem] mx-4">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="flex items-center justify-between mb-16">
            <h2 className="text-4xl font-black text-hospital-accent">Related <span className="text-hospital-primary italic font-serif">Articles</span></h2>
            <Link href="/blogs" className="text-sm font-black uppercase tracking-widest text-hospital-primary hover:underline">View All</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {BLOG_POSTS.filter(p => p.id !== post.id).slice(0, 3).map((related) => (
              <div key={related.id} className="bg-white p-8 rounded-[3rem] shadow-sm hover:shadow-xl transition-all border border-gray-50">
                <span className="text-[10px] font-black uppercase tracking-widest text-hospital-primary mb-4 block">{related.category}</span>
                <h4 className="text-xl font-black text-hospital-accent mb-6 leading-tight hover:text-hospital-primary transition-colors">
                  <Link href={`/blogs/${related.id}`}>{related.title}</Link>
                </h4>
                <Link href={`/blogs/${related.id}`} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-hospital-primary transition-colors">
                  Read Article <ArrowLeft size={14} className="rotate-180" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPostPage;
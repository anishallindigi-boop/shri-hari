'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, ShieldCheck, Star } from "lucide-react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Reviews = () => {
  const reviews = [
    {
      name: "Anna Smith",
      date: "20.04.2025",
      text: "I felt calm and cared for from the first step inside. The doctor took time to explain everything clearly - I've never felt more confident in a diagnosis.",
      image: "https://picsum.photos/seed/p1/100/100",
      department: "General Medicine"
    },
    {
      name: "Rajesh Kumar",
      date: "15.03.2025",
      text: "Excellent facilities and very professional staff. The brain surgery department is top-notch. My father recovered remarkably well after his complex spine surgery.",
      image: "https://picsum.photos/seed/p2/100/100",
      department: "Neuro Surgery"
    },
    {
      name: "Priya Sharma",
      date: "02.05.2025",
      text: "The best pediatric care in Karnal. Dr. Gurmeet is very patient with children and explains everything in detail. The nursing staff is also very supportive.",
      image: "https://picsum.photos/seed/p3/100/100",
      department: "Pediatrics"
    },
    {
      name: "Vikram Singh",
      date: "10.02.2025",
      text: "Had my knee replacement surgery here. The robotic joint replacement technology is amazing. I was back on my feet much faster than expected. Truly world-class.",
      image: "https://picsum.photos/seed/p4/100/100",
      department: "Orthopedics"
    },
    {
      name: "Sunita Devi",
      date: "12.01.2025",
      text: "The maternity department is wonderful. The doctors and midwives made my delivery experience so smooth and comfortable. Highly recommend Shree Hari!",
      image: "https://picsum.photos/seed/p5/100/100",
      department: "Gynae & Infertility"
    },
    {
      name: "Amit Verma",
      date: "28.12.2024",
      text: "Very impressed with the cardiology department. The diagnostic tests were quick, and the consultant was very thorough in explaining my heart health.",
      image: "https://picsum.photos/seed/p6/100/100",
      department: "Cardiology"
    }
  ];

  return (
    <section className="py-32 bg-hospital-bg rounded-[5rem] overflow-hidden relative">
      {/* Decorative Quote Icon */}
      <div className="absolute top-20 right-20 text-hospital-primary/5 -z-0">
        <Play size={300} fill="currentColor" className="rotate-90 opacity-10" />
      </div>

      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="micro-label !text-hospital-primary mb-6 block">Testimonials</span>
            <h2 className="editorial-heading text-7xl mb-8">What our <br /> <span className="text-hospital-primary italic lowercase">patients say</span></h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              We take pride in the trust our patients place in us. Read about their experiences with our specialized medical teams.
            </p>
          </div>
          <div className="flex gap-4">
            <button className="review-prev w-16 h-16 rounded-full border-2 border-gray-200 flex items-center justify-center hover:bg-hospital-primary hover:border-hospital-primary hover:text-white transition-all shadow-lg hover:shadow-hospital-primary/30">
              <ChevronLeft size={28} />
            </button>
            <button className="review-next w-16 h-16 rounded-full border-2 border-gray-200 flex items-center justify-center hover:bg-hospital-primary hover:border-hospital-primary hover:text-white transition-all shadow-lg hover:shadow-hospital-primary/30">
              <ChevronRight size={28} />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          navigation={{
            prevEl: '.review-prev',
            nextEl: '.review-next',
          }}
          pagination={{ 
            clickable: true,
            renderBullet: (index, className) => {
              return `<span class="${className} !w-3 !h-3 !bg-hospital-primary"></span>`;
            }
          }}
          breakpoints={{
            1024: {
              slidesPerView: 2,
              spaceBetween: 40
            }
          }}
          className="!pb-20 !px-4 min-h-[450px]"
        >
          {reviews.map((review, idx) => (
            <SwiperSlide key={idx} className="h-auto">
              <div className="bg-white p-12 rounded-[4rem] shadow-[0_40px_80px_rgba(0,0,0,0.05)] relative h-full border border-gray-50 flex flex-col">
                <div className="flex items-center gap-6 mb-10">
                  <div className="w-20 h-20 rounded-3xl overflow-hidden shadow-xl border-4 border-gray-50 shrink-0">
                    <img src={review.image} alt={review.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h5 className="text-2xl font-black text-hospital-accent">{review.name}</h5>
                    <div className="flex items-center gap-3">
                      <div className="flex text-hospital-primary">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                      </div>
                      <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{review.date}</span>
                    </div>
                  </div>
                  <div className="ml-auto hidden xl:block">
                    <div className="px-4 py-1.5 rounded-full bg-hospital-primary/10 text-hospital-primary text-[10px] font-black uppercase tracking-widest">
                      {review.department}
                    </div>
                  </div>
                </div>
                
                <div className="relative flex-1">
                  <span className="absolute -top-6 -left-4 text-8xl font-serif text-hospital-primary/10 leading-none">“</span>
                  <p className="text-xl text-gray-600 leading-relaxed italic relative z-10 pl-4">
                    {review.text}
                  </p>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-black text-hospital-accent uppercase tracking-[0.2em]">Verified Patient Experience</span>
                  </div>
                  <ShieldCheck size={24} className="text-hospital-primary/20" />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Reviews;
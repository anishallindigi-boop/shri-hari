'use client'
import React, { useState, useEffect, } from 'react';
import { HOSPITAL_DATA } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Scale,Activity, ShieldCheck } from 'lucide-react';


const HealthCalculator = () => {
  const [weight, setWeight] = useState<string>('');
  const [feet, setFeet] = useState<string>('');
  const [inches, setInches] = useState<string>('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [status, setStatus] = useState<string>('');
  const [color, setColor] = useState<string>('');
  const [advice, setAdvice] = useState<string>('');

  // Convert feet and inches to centimeters for BMI calculation
  const getHeightInCm = () => {
    const ft = parseFloat(feet) || 0;
    const inVal = parseFloat(inches) || 0;
    return (ft * 30.48) + (inVal * 2.54);
  };

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const heightInCm = getHeightInCm();
    const h = heightInCm / 100; // convert to meters
    
    if (w > 0 && h > 0) {
      const result = w / (h * h);
      const roundedBmi = parseFloat(result.toFixed(1));
      setBmi(roundedBmi);
      
      if (result < 18.5) {
        setStatus('Underweight');
        setColor('text-blue-500');
        setAdvice('Consider consulting a nutritionist to reach a healthy weight.');
      } else if (result < 25) {
        setStatus('Healthy Weight');
        setColor('text-green-600');
        setAdvice('Great job! Maintain your balanced diet and regular exercise.');
      } else if (result < 30) {
        setStatus('Overweight');
        setColor('text-orange-500');
        setAdvice('Try increasing physical activity and monitoring calorie intake.');
      } else {
        setStatus('Obese');
        setColor('text-red-600');
        setAdvice('We recommend speaking with our specialists for a health plan.');
      }
    }
  };

  const getMeterPosition = () => {
    if (!bmi) return 0;
    // Map BMI 15-40 to 0-100%
    const pos = ((bmi - 15) / (40 - 15)) * 100;
    return Math.min(Math.max(pos, 0), 100);
  };

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-square rounded-[4rem] overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/health-calc/1000/1000 " 
                alt="Health Monitoring" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-hospital-primary text-white p-10 rounded-[3rem] shadow-2xl z-10">
              <Scale size={48} className="mb-4" />
              <div className="text-2xl font-serif italic font-black">Health Check</div>
              <div className="text-xs font-bold uppercase tracking-widest opacity-60">Monitor your vitals</div>
            </div>
          </div>

          <div>
            <span className="micro-label !text-hospital-primary mb-6 block">Interactive Tools</span>
            <h2 className="editorial-heading text-6xl mb-8 text-hospital-accent">BMI <span className="text-hospital-primary italic lowercase">Calculator</span></h2>
            <p className="text-gray-500 text-lg mb-12 leading-relaxed">
              Quickly check if you are at a healthy weight. Just enter your details below.
            </p>

            <form onSubmit={calculateBMI} className="bg-gray-50 p-10 rounded-[3rem] space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Weight (kg)</label>
                  <input 
                    type="number" 
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full bg-transparent border-b-2 border-gray-200 py-3 outline-none focus:border-hospital-primary transition-colors text-xl font-bold"
                    placeholder="70"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Height</label>
                  <div className="flex gap-2">
                    <input 
                      type="number" 
                      value={feet}
                      onChange={(e) => setFeet(e.target.value)}
                      className="w-full bg-transparent border-b-2 border-gray-200 py-3 outline-none focus:border-hospital-primary transition-colors text-xl font-bold"
                      placeholder="5"
                      min="0"
                      max="8"
                    />
                    <span className="text-gray-400 py-3 font-bold">ft</span>
                    <input 
                      type="number" 
                      value={inches}
                      onChange={(e) => setInches(e.target.value)}
                      className="w-full bg-transparent border-b-2 border-gray-200 py-3 outline-none focus:border-hospital-primary transition-colors text-xl font-bold"
                      placeholder="9"
                      min="0"
                      max="11"
                    />
                    <span className="text-gray-400 py-3 font-bold">in</span>
                  </div>
                </div>
              </div>
              <button type="submit" className="w-full pill-button bg-hospital-accent text-white justify-center py-6 text-lg hover:bg-hospital-primary transition-colors">
                Check My Health
                <Activity size={20} />
              </button>
            </form>

            {bmi !== null && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-10 p-10 rounded-[3rem] bg-white border border-gray-100 shadow-xl"
              >
                <div className="flex justify-between items-end mb-8">
                  <div>
                    <div className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Your Status</div>
                    <div className={`text-4xl font-serif italic font-black ${color}`}>{status}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">BMI Score</div>
                    <div className="text-3xl font-bold text-hospital-accent">{bmi}</div>
                  </div>
                </div>

                {/* Simple Visual Meter */}
                <div className="relative h-4 bg-gray-100 rounded-full mb-8 overflow-hidden">
                  <div className="absolute inset-0 flex">
                    <div className="h-full w-[18.5%] bg-blue-200" />
                    <div className="h-full w-[25%] bg-green-200" />
                    <div className="h-full w-[20%] bg-orange-200" />
                    <div className="h-full flex-1 bg-red-200" />
                  </div>
                  <motion.div 
                    initial={{ left: 0 }}
                    animate={{ left: `${getMeterPosition()}%` }}
                    className="absolute top-0 w-1 h-full bg-hospital-accent shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10"
                  />
                </div>

                <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color.replace('text', 'bg')}/10 ${color}`}>
                    <ShieldCheck size={24} />
                  </div>
                  <p className="text-gray-600 font-medium leading-relaxed">
                    {advice}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthCalculator;
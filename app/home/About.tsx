import { Award,Play, ShieldCheck } from "lucide-react";




const About = () => {
  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div>
            <h2 className="editorial-heading text-6xl mb-4 text-hospital-accent">About the <br /> <span className="text-hospital-primary italic lowercase">Hospital</span> <span className="text-sm font-sans font-normal normal-case text-gray-400 tracking-normal ml-4">{`{Details}`}</span></h2>
            <div className="w-20 h-1 bg-hospital-primary/20 mb-10" />
            <span className="micro-label">Modern medical care</span>
          </div>
          
          <div className="lg:pt-4">
            <p className="text-2xl font-medium leading-snug text-gray-600">
              <span className="text-hospital-accent font-bold">ShreeHari</span> is a premier multi-specialty hospital in Karnal, dedicated to excellence in patient care. <span className="text-hospital-accent font-bold">Our mission</span> is to provide high-quality, compassionate healthcare using the latest medical advancements.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 mt-24">
          <div className="bg-hospital-accent p-12 rounded-[3rem] relative overflow-hidden group text-white">
            <div className="absolute top-0 right-0 p-8 text-white opacity-5 group-hover:opacity-10 transition-opacity">
              <ShieldCheck size={120} />
            </div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-hospital-primary" />
              <span className="micro-label !text-white">Our Promise</span>
            </div>
            <p className="text-xl font-serif italic leading-relaxed mb-8">
              "We don't just treat symptoms; we care for <span className="text-hospital-primary font-black">people</span>. Our promise is to provide a sanctuary of healing where every patient is treated with the same dignity and precision we would give our own family."
            </p>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-hospital-accent overflow-hidden">
                    <img src={`https://picsum.photos/seed/doc${i+10}/100/100`} alt="Doctor" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div className="text-xs font-bold uppercase tracking-widest text-white/60">Backed by 25+ Experts</div>
            </div>
          </div>

          <div className="relative rounded-[3rem] overflow-hidden group">
            <img src="https://picsum.photos/seed/interior/800/500" alt="Hospital Interior" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-hospital-primary/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <button className="pill-button bg-white text-hospital-primary">
                Take a look inside
                <Play size={16} fill="currentColor" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About
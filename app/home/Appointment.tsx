'use client';
import { useState } from "react";
import { Phone, MapPin, Calendar, ArrowRight } from "lucide-react";


const Appointment = () => {
  const [status, setStatus] = useState("");

 async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    // Save form reference BEFORE the await
    const form = event.currentTarget;

    setStatus("Submitting...");

    const formData = new FormData(form);

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      });

      const data = await response.json();

      if (response.ok) {
        form.reset();
        setStatus("Appointment request sent successfully.");
      } else {
        setStatus(
          data.error || "Unable to submit appointment."
        );
      }
    } catch (error) {
      console.error("Appointment submission error:", error);
      setStatus("Something went wrong. Please try again.");
    }
  }


  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="bg-hospital-accent rounded-[4rem] p-12 lg:p-24 text-white overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-hospital-primary/10 -skew-x-12 transform origin-top-right" />
          
          <div className="grid lg:grid-cols-2 gap-20 relative z-10">
            <div>
              <h2 className="editorial-heading text-7xl mb-8">Ready to <br /> <span className="text-hospital-primary italic lowercase">help you</span></h2>
              <p className="text-white/60 text-lg mb-12 leading-relaxed">Our team of specialists is ready to provide you with the best medical care. Book your visit in just a minute.</p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-hospital-primary flex items-center justify-center text-white shadow-lg shadow-hospital-primary/30 group-hover:scale-110 transition-transform">
                    <Phone size={28} />
                  </div>
                  <div>
                    <div className="micro-label !text-white/40">Emergency Line</div>
                    <div className="text-2xl font-bold">+91 94167 08092</div>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white group-hover:bg-hospital-primary transition-colors">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <div className="micro-label !text-white/40">Our Location</div>
                    <div className="font-bold">31, Ashoka Colony, Dyal Singh Colony, Karnal, Haryana 132001</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[3rem] p-10 text-hospital-ink shadow-2xl relative">
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-hospital-primary rounded-3xl flex items-center justify-center text-white shadow-xl">
                <Calendar size={32} />
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="micro-label">Full Name</label>
                  <input name="name" type="text" required className="w-full border-b border-gray-100 py-3 outline-none focus:border-hospital-primary transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="micro-label">Phone Number</label>
                  <input name="phone" type="tel" required className="w-full border-b border-gray-100 py-3 outline-none focus:border-hospital-primary transition-colors" placeholder="+91 00000 00000" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="micro-label">Date</label>
                    <input name="date" type="date" required className="w-full border-b border-gray-100 py-3 outline-none focus:border-hospital-primary transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="micro-label">Department</label>
                    <select name="department" required className="w-full border-b border-gray-100 py-3 outline-none focus:border-hospital-primary transition-colors bg-transparent">
                      <option>General Medicine</option>
                      <option>Brain & Spine</option>
                      <option>Orthopedic</option>
                    </select>
                  </div>
                </div>
                <button className="w-full pill-button bg-hospital-primary text-white justify-center mt-8 hover:scale-[1.02] active:scale-[0.98]">
                  Schedule Appointment
                  <ArrowRight size={18} />
                </button>
                {status && <p className="text-sm font-semibold text-hospital-accent">{status}</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default Appointment;

'use client'

import { FacebookIcon, InstagramIcon, MapPin, Phone } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer id="contact" className="bg-hospital-accent text-white pt-32 pb-12">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-16 mb-32">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-hospital-primary rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-hospital-primary/20">SH</div>
              <div>
                <h1 className="text-lg font-black leading-none tracking-tighter">SHREE HARI</h1>
                <p className="micro-label !text-[8px] !text-white/50">Multi-Specialty Hospital</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">Leading the way in medical excellence and compassionate care in Karnal.</p>
          </div>
          
          <div>
            <h5 className="micro-label !text-white mb-8">Quick Links</h5>
            <ul className="space-y-4 text-sm text-white/50">
              <li><Link href="/#about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/departments" className="hover:text-white transition-colors">Departments</Link></li>
              <li><Link href="/doctors" className="hover:text-white transition-colors">Our Doctors</Link></li>
              <li><Link href="/#contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="micro-label !text-white mb-8">Contact Info</h5>
            <ul className="space-y-4 text-sm text-white/50">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-hospital-primary shrink-0" />
                <span>31, Ashoka Colony, Dyal Singh Colony, Karnal, Haryana 132001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-hospital-primary shrink-0" />
                <span>+91 94167 08092</span>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="micro-label !text-white mb-8">Social</h5>
            <div className="flex gap-4">
<Link href='https://www.facebook.com/profile.php?id=61588277657773#'>  <FacebookIcon/> </Link>
<Link href='https://www.instagram.com/shreeharihospitalkarnal/?fbclid=IwY2xjawQY6E5leHRuA2FlbQIxMQBicmlkETFlSmVrdnhuQXRGenVXRVdXc3J0YwZhcHBfaWQBMAABHut_3-We7sNn6JRDsorZR7adestCL_I-2Q7W5QkJqFzqlK8Io0O58ecdL8FH_aem_W2nySwH3T3bt6HonRCAhTQ'>  <InstagramIcon/>
 </Link>
 </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-white/20">
          <span>© 2026 Shree Hari Multi-Specialty Hospital. All rights reserved.</span>
          {/* <div className="flex gap-8">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer
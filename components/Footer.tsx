import React from 'react';
import { CONTACT_INFO, COMPANY_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] text-stone-400 py-24 border-t border-stone-900 overflow-hidden relative">
      {/* Giant Footer Text */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-[0.03] pointer-events-none select-none">
        <span className="text-[20vw] font-black font-oswald leading-none text-white whitespace-nowrap">
          DAISAN CO.
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          
          <div className="max-w-md">
            <h2 className="text-4xl font-bold text-white font-serif mb-8">{COMPANY_NAME}</h2>
            <p className="mb-8 leading-loose text-sm font-light">
              伝統と信頼、そして革新。<br/>
              100年先の未来を見据えた、揺るぎない経営を。<br/>
              友岡家が守り抜く、日本の心。
            </p>
            <button className="group relative px-8 py-3 border border-stone-700 overflow-hidden">
               <span className="relative z-10 text-xs font-bold tracking-widest uppercase group-hover:text-black transition-colors">Contact Us</span>
               <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></div>
            </button>
          </div>

          <div className="text-right">
             <div className="mb-6">
                <p className="text-xs font-oswald tracking-widest mb-1 text-stone-600">ADDRESS</p>
                <p className="text-white">{CONTACT_INFO.address}</p>
             </div>
             <div className="mb-6">
                <p className="text-xs font-oswald tracking-widest mb-1 text-stone-600">TEL</p>
                <p className="text-white text-xl font-oswald">{CONTACT_INFO.phone}</p>
             </div>
             <div className="mb-0">
                <p className="text-xs font-oswald tracking-widest mb-1 text-stone-600">EMAIL</p>
                <p className="text-white">{CONTACT_INFO.email}</p>
             </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-stone-900 text-xs text-stone-700 flex flex-col md:flex-row justify-between items-center font-oswald tracking-widest">
          <p>&copy; {new Date().getFullYear()} DAISAN CO., LTD.</p>
          <p className="mt-2 md:mt-0">DESIGNED WITH PRIDE.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
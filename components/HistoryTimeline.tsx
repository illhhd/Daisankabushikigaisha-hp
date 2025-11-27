import React from 'react';
import { motion } from 'framer-motion';
import { HISTORY_DATA } from '../constants';

const HistoryTimeline: React.FC = () => {
  return (
    <section className="py-32 bg-stone-950 text-white relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 border-b border-stone-800 pb-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black font-oswald uppercase tracking-tighter"
          >
            History<span className="text-amber-600">.</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-right mt-4 md:mt-0"
          >
            <p className="font-serif text-stone-400 text-lg">大黒屋から始まる、<br/>挑戦と継承の軌跡。</p>
          </motion.div>
        </div>

        <div className="relative">
          {HISTORY_DATA.map((item, index) => (
            <div key={index} className="group relative border-b border-stone-800 last:border-0 hover:bg-stone-900/40 transition-colors duration-500">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                className="flex flex-col md:flex-row py-12 md:py-16 items-start md:items-center gap-6 md:gap-12"
              >
                <div className="w-full md:w-1/4">
                  <span className="block text-amber-600 font-oswald text-4xl font-bold tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
                    {item.year}
                  </span>
                </div>
                
                <div className="w-full md:w-1/3">
                  <h3 className="text-2xl md:text-3xl font-bold font-serif group-hover:text-amber-500 transition-colors duration-300">
                    {item.title}
                  </h3>
                </div>

                <div className="w-full md:w-5/12">
                  <p className="text-stone-400 leading-relaxed font-light text-sm md:text-base">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HistoryTimeline;
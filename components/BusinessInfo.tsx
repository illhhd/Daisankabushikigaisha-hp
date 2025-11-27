import React from 'react';
import { motion } from 'framer-motion';
import { BUSINESS_DATA } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const BusinessInfo: React.FC = () => {
  return (
    <section className="py-32 bg-stone-100 text-stone-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-6xl md:text-9xl font-black font-oswald text-stone-900 leading-none">
              BUSINESS<br/>
              <span className="text-stone-300">ASSETS</span>
            </h2>
          </motion.div>
          <p className="text-stone-600 font-bold mt-6 md:mt-0 max-w-md text-right">
            信頼という礎の上に築く、都市の風景。<br/>
            揺るがない資産価値を創造する。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-stone-300">
          {BUSINESS_DATA.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative h-[600px] border-r border-b border-stone-300 bg-white overflow-hidden cursor-pointer"
            >
              {/* Image Layer */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-110 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-stone-900/60 group-hover:bg-stone-900/20 transition-colors duration-500"></div>
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 z-10 p-8 flex flex-col justify-between text-white transition-all duration-300">
                <div className="flex justify-between items-start">
                  <span className="font-oswald text-xs tracking-widest border border-white/30 px-3 py-1 uppercase backdrop-blur-md">
                    {item.category}
                  </span>
                  <ArrowUpRight className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-amber-400" />
                </div>

                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-3xl font-bold font-serif mb-4 leading-tight">{item.title}</h3>
                  <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-500">
                    <p className="text-stone-200 text-sm mb-6 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.features.map((feature, i) => (
                        <span key={i} className="bg-amber-600 text-white px-2 py-1 text-[10px] font-bold tracking-wider">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessInfo;
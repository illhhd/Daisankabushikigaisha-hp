import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { COMPANY_NAME, CATCHPHRASE } from '../constants';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      {/* Dynamic Background with Noise and Image */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/40 z-10 mix-blend-multiply"></div>
        <img 
          src="https://picsum.photos/id/1028/1920/1080?grayscale" 
          alt="Atmosphere" 
          className="w-full h-full object-cover scale-110 opacity-60"
        />
        {/* Animated Noise Overlay */}
        <div className="absolute inset-0 opacity-[0.15] z-20 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat brightness-100 contrast-150 mix-blend-overlay"></div>
      </motion.div>

      {/* Main Content Container */}
      <div className="relative z-30 w-full h-full max-w-[1920px] mx-auto px-6 md:px-12 flex flex-col justify-center">
        
        {/* Massive Typography - Mixed Horizontal & Vertical */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full h-full pt-20 pb-10">
          
          {/* Left Side: English / Catchphrase */}
          <div className="flex flex-col gap-6 md:w-1/2">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-white font-oswald text-xl md:text-3xl tracking-[0.3em] font-light mb-2">
                SINCE THE EDO PERIOD
              </h2>
              <div className="w-24 h-[2px] bg-amber-600"></div>
            </motion.div>
            
            <motion.h1
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 1, delay: 0.2 }}
               className="text-4xl md:text-7xl lg:text-8xl font-black text-transparent text-stroke-white tracking-tighter leading-[0.9] font-oswald uppercase"
               style={{ WebkitTextStroke: '1px white' }}
            >
              Tradition<br/>
              <span className="text-white">Is Not The Worship</span><br/>
              Of Ashes
            </motion.h1>
          </div>

          {/* Right Side: Japanese Vertical Identity */}
          <div className="absolute right-6 top-0 h-full flex flex-row-reverse items-center justify-center gap-8 md:gap-16 pointer-events-none">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "100%" }}
              transition={{ duration: 1.5, ease: "circOut" }}
              className="w-[1px] bg-stone-700 h-full relative overflow-hidden"
            >
               <motion.div 
                 animate={{ y: ["100%", "-100%"] }}
                 transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                 className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-amber-600 to-transparent"
               ></motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="vertical-text text-6xl md:text-8xl lg:text-9xl font-black text-white drop-shadow-2xl tracking-widest"
            >
              {COMPANY_NAME}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="vertical-text text-lg md:text-2xl font-bold text-amber-500 tracking-wider hidden md:block"
            >
              {CATCHPHRASE}
            </motion.div>
          </div>

        </div>
      </div>

      {/* Decorative Elements */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-10 z-40 hidden md:block"
      >
        <div className="font-oswald text-xs tracking-[0.2em] text-stone-400 rotate-90 origin-bottom-left absolute bottom-0 left-0">
          SCROLL TO EXPLORE
        </div>
      </motion.div>
      
      {/* Hero Seal */}
      <motion.div
        initial={{ scale: 0, rotate: 180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, delay: 1.5, type: "spring" }}
        className="absolute bottom-10 right-10 z-40 md:right-32 md:bottom-20"
      >
        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border border-amber-600/30 flex items-center justify-center relative animate-spin-slow">
            <div className="absolute inset-0 border border-dashed border-stone-500 rounded-full animate-[spin_10s_linear_infinite]"></div>
            <span className="font-serif font-bold text-amber-600 text-xl">大黒屋</span>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
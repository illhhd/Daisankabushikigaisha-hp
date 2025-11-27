import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const IntroSection: React.FC = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const xMove = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} className="py-32 bg-[#0c0a09] relative overflow-hidden flex items-center min-h-[80vh]">
      {/* Giant Moving Background Text */}
      <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 z-0 pointer-events-none select-none opacity-5">
        <motion.div style={{ x: xMove }} className="whitespace-nowrap">
          <span className="text-[15vw] font-black font-oswald text-white leading-none">
            INTEGRITY & CHIVALRY
          </span>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          
          <div className="md:w-5/12 pt-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="border-l-2 border-amber-600 pl-8"
            >
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight font-serif">
                <span className="text-amber-600 block text-2xl mb-2 font-oswald tracking-widest font-medium">PHILOSOPHY</span>
                三方よしの精神、<br />
                任侠の心意気。
              </h2>
            </motion.div>
          </div>

          <div className="md:w-7/12">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-stone-900/50 backdrop-blur-sm p-8 md:p-12 border border-stone-800"
            >
              <p className="text-xl md:text-2xl text-white font-bold mb-8 leading-relaxed">
                商売とは、単なる利益の追求ではない。<br/>
                それは「義」を通し、「情」を交わす生き様である。
              </p>
              <div className="text-stone-400 space-y-6 leading-loose font-light">
                <p>
                  大三株式会社の根底に流れるのは、創業以来変わらぬ「商い」への真摯な姿勢です。
                  近江商人の「三方よし」に加え、私たちは「義理」と「人情」を重んじる任侠の美学を大切にしています。
                </p>
                <p>
                  それは、弱きを助け強きを挫く、筋を通し、約束を守り抜くという、男気の精神。
                  時代が変わろうとも、人と人との繋がりこそが最大の資産であると、私たちは信じて疑いません。
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
      
      {/* Decorative vertical line */}
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-stone-800 hidden md:block"></div>
    </section>
  );
};

export default IntroSection;
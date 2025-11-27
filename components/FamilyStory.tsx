import React from 'react';
import { motion } from 'framer-motion';
import { FAMILY_DATA } from '../constants';
import { Award, GraduationCap } from 'lucide-react';

const FamilyStory: React.FC = () => {
  return (
    <section className="py-32 bg-[#080808] relative overflow-hidden">
       {/* Abstract Keio Colors background shape */}
       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
       <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-red-900/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-8xl font-black text-stone-100 font-serif mb-4"
          >
            友岡家の<br />
            <span className="text-amber-700 ml-12 md:ml-32">血脈と誇り</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {FAMILY_DATA.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`bg-stone-900 border border-stone-800 p-8 md:p-10 relative overflow-hidden group hover:border-amber-800/50 transition-all duration-500 flex flex-col justify-between min-h-[400px] ${index === 1 ? 'md:-mt-12 z-10 shadow-2xl shadow-black' : ''}`}
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className="inline-block px-2 py-1 border border-stone-700 text-stone-400 text-[10px] font-oswald tracking-widest uppercase">
                    {member.role}
                  </span>
                  {member.keioAlumni && (
                    <GraduationCap className="text-blue-800 w-6 h-6" />
                  )}
                </div>
                
                <h3 className="text-3xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-amber-700 text-sm font-bold tracking-wide mb-8">{member.generation}</p>
                
                <p className="text-stone-400 leading-relaxed text-sm font-light">
                  {member.description}
                </p>
              </div>

              {/* Number BG */}
              <div className="absolute -bottom-4 -right-4 text-[120px] font-black font-oswald text-stone-800/30 leading-none select-none group-hover:text-amber-900/20 transition-colors">
                0{index + 1}
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Philosophy Block */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-32 border-t border-stone-800 pt-16 flex flex-col md:flex-row gap-12 items-center"
        >
          <div className="md:w-1/3 text-center md:text-left">
             <div className="inline-flex items-center justify-center w-20 h-20 border border-amber-600/50 rounded-full mb-6">
               <Award className="w-10 h-10 text-amber-600" />
             </div>
             <h3 className="text-2xl font-bold font-oswald text-white tracking-wider">INDEPENDENCE<br/>& SELF-RESPECT</h3>
          </div>
          <div className="md:w-2/3">
             <p className="text-stone-300 text-lg leading-loose font-light">
               <span className="text-amber-500 font-bold">「独立自尊」</span> — 他人に頼らず、自らの力で事を行い、自らの人格の尊厳を保つこと。
               友岡家は親子三代にわたり慶應義塾で学び、福澤諭吉先生の「実学」の精神を経営の羅針盤としています。
               伝統を盲信するのではなく、科学的な合理性と人間的な温かみを両立させる。
               それが、私たちの目指す<span className="text-white border-b border-white pb-1">「現代の任侠」</span>経営です。
             </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FamilyStory;
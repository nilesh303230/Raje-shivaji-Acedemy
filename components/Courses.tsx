import React from 'react';
import { motion } from 'framer-motion';
import { COURSES, UI_TEXT } from '../constants';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';

interface CoursesProps {
  lang: Language;
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeOut"
    }
  })
};

export const Courses: React.FC<CoursesProps> = ({ lang }) => {
  const t = (key: string) => UI_TEXT[key] ? UI_TEXT[key][lang] : key;

  return (
    <section id="courses" className="py-24 relative bg-slate-900 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mr-64 -mt-64 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 -ml-64 -mb-64 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-amber-500 tracking-[0.2em] uppercase mb-3">
             {lang === 'en' ? 'Our Programs' : lang === 'mr' ? 'आमचे कार्यक्रम' : 'हमारे कार्यक्रम'}
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            {lang === 'en' ? 'Designed for ' : lang === 'mr' ? 'यशासाठी ' : 'सफलता के लिए '} 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
               {lang === 'en' ? 'Success' : lang === 'mr' ? 'रचलेले' : 'निर्मित'}
            </span>
          </h3>
          <p className="max-w-2xl mx-auto text-lg text-slate-400">
             {lang === 'en' 
               ? 'Comprehensive courses crafted by industry experts to help you crack competitive exams.' 
               : lang === 'mr' 
                 ? 'स्पर्धा परीक्षा उत्तीर्ण होण्यासाठी तज्ज्ञांनी तयार केलेले सर्वसमावेशक अभ्यासक्रम.'
                 : 'प्रतियोगी परीक्षाओं को क्रैक करने में मदद करने के लिए उद्योग विशेषज्ञों द्वारा तैयार किए गए व्यापक पाठ्यक्रम।'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {COURSES.map((course, index) => (
            <motion.div
              key={course.id}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative bg-slate-800/40 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 hover:border-amber-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/10"
            >
              <div className={`absolute -top-6 left-6 p-4 rounded-xl ${course.color} shadow-lg shadow-${course.color.split('-')[1]}-500/30 transform group-hover:scale-110 transition-transform duration-300`}>
                <course.icon className="h-6 w-6 text-white" />
              </div>

              <div className="mt-8">
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                  {course.title[lang]}
                </h4>
                <p className="text-slate-400 text-sm mb-6 line-clamp-3 leading-relaxed">
                  {course.description[lang]}
                </p>
                
                <div className="mb-6 space-y-3">
                  {course.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-xs text-slate-300 bg-slate-700/30 p-2 rounded-lg">
                      <CheckCircle2 className="h-3.5 w-3.5 text-amber-500 mr-2 flex-shrink-0" />
                      <span>{feature[lang]}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-700 pt-4 mt-auto">
                <span className="text-amber-500 font-bold text-sm bg-amber-500/10 px-2 py-1 rounded">{course.duration[lang]}</span>
                <button className="flex items-center text-sm font-semibold text-white group-hover:text-amber-500 transition-colors">
                  {lang === 'en' ? 'Details' : 'तपशील'} <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

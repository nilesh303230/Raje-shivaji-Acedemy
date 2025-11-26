import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube, CheckCircle2, Lock } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ThreeBackground } from './components/ThreeBackground';
import { Courses } from './components/Courses';
import { IntroAnimation } from './components/IntroAnimation';
import { AdminPanel } from './components/AdminPanel';
import { FEATURES, STATS, TESTIMONIALS, UI_TEXT } from './constants';
import { Language } from './types';

const Footer: React.FC<{ lang: Language, onAdminClick: () => void }> = ({ lang, onAdminClick }) => {
  const t = (key: string) => UI_TEXT[key] ? UI_TEXT[key][lang] : key;
  
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-4 tracking-wide">RAJESHIVAJI</h3>
            <p className="text-sm leading-relaxed mb-6 text-slate-400">
               {lang === 'en' 
                ? "Empowering students to serve the nation through excellence in competitive exams. Your success is our mission."
                : lang === 'mr'
                  ? "स्पर्धा परीक्षांमधील उत्कृष्टतेद्वारे देशसेवा करण्यासाठी विद्यार्थ्यांना सक्षम करणे. तुमचे यश हेच आमचे ध्येय."
                  : "प्रतियोगी परीक्षाओं में उत्कृष्टता के माध्यम से राष्ट्र की सेवा करने के लिए छात्रों को सशक्त बनाना। आपकी सफलता ही हमारा मिशन है।"
               }
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-amber-500 transition-colors p-2 bg-slate-900 rounded-full"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-amber-500 transition-colors p-2 bg-slate-900 rounded-full"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-amber-500 transition-colors p-2 bg-slate-900 rounded-full"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-amber-500 transition-colors p-2 bg-slate-900 rounded-full"><Youtube className="h-5 w-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-white mb-6 border-b border-amber-500/30 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#about" className="hover:text-amber-500 transition-colors flex items-center"><span className="w-1 h-1 bg-amber-500 rounded-full mr-2"></span>{t('about')}</a></li>
              <li><a href="#courses" className="hover:text-amber-500 transition-colors flex items-center"><span className="w-1 h-1 bg-amber-500 rounded-full mr-2"></span>{t('courses')}</a></li>
              <li><a href="#results" className="hover:text-amber-500 transition-colors flex items-center"><span className="w-1 h-1 bg-amber-500 rounded-full mr-2"></span>{t('results')}</a></li>
              <li><a href="#contact" className="hover:text-amber-500 transition-colors flex items-center"><span className="w-1 h-1 bg-amber-500 rounded-full mr-2"></span>{t('contact')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6 border-b border-amber-500/30 pb-2 inline-block">Programs</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors">MPSC State Services</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">UPSC Civil Services</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Police Bharti</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Banking & SSC</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6 border-b border-amber-500/30 pb-2 inline-block">{t('contact')}</h4>
            <ul className="space-y-5 text-sm">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-amber-500 mr-3 shrink-0" />
                <span className="text-slate-400">123, Shivaji Chowk, Near Central Library, Pune, Maharashtra - 411002</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-amber-500 mr-3 shrink-0" />
                <span className="text-slate-400">+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-amber-500 mr-3 shrink-0" />
                <span className="text-slate-400">info@rajeshivajiacademy.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Rajeshivaji Career Academy. All rights reserved.</p>
          <button 
            onClick={onAdminClick}
            className="flex items-center space-x-2 text-slate-600 hover:text-amber-500 mt-4 md:mt-0 transition-colors"
          >
            <Lock size={14} />
            <span>{t('adminLogin')}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState<Language>('en');
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ user: '', pass: '' });

  const t = (key: string) => UI_TEXT[key] ? UI_TEXT[key][lang] : key;

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    if (loginForm.user === 'admin' && loginForm.pass === 'admin') {
      setIsAdminLoggedIn(true);
      setShowAdminLogin(false);
    } else {
      alert('Invalid credentials (Try: admin/admin)');
    }
  };

  if (loading) {
    return <IntroAnimation onComplete={() => setLoading(false)} />;
  }

  if (isAdminLoggedIn) {
    return <AdminPanel onLogout={() => setIsAdminLoggedIn(false)} />;
  }

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 font-sans selection:bg-amber-500 selection:text-white overflow-x-hidden">
      
      {/* Admin Login Modal */}
      {showAdminLogin && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-300">
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-900">Admin Login</h2>
                <button onClick={() => setShowAdminLogin(false)} className="text-slate-500 hover:text-slate-900"><div className="p-1"><CheckCircle2 className="w-6 h-6 rotate-45" /></div></button> 
             </div>
             <form onSubmit={handleAdminLogin} className="space-y-4">
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Username</label>
                 <input 
                    type="text" 
                    className="w-full px-4 py-2 border rounded-lg text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none" 
                    value={loginForm.user}
                    onChange={e => setLoginForm({...loginForm, user: e.target.value})}
                  />
               </div>
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                 <input 
                    type="password" 
                    className="w-full px-4 py-2 border rounded-lg text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none" 
                    value={loginForm.pass}
                    onChange={e => setLoginForm({...loginForm, pass: e.target.value})}
                  />
               </div>
               <button type="submit" className="w-full bg-slate-900 text-white font-bold py-3 rounded-lg hover:bg-slate-800 transition-colors">
                 Login to Dashboard
               </button>
               <p className="text-center text-xs text-slate-400 mt-4">Hint: admin / admin</p>
             </form>
          </div>
        </div>
      )}

      <Navbar lang={lang} setLang={setLang} setShowAdminLogin={setShowAdminLogin} />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <ThreeBackground />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-6 py-2 mb-8 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-md shadow-[0_0_15px_rgba(245,158,11,0.2)]">
              <span className="text-amber-400 text-sm font-bold tracking-widest uppercase flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                {t('newBatch')}
              </span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-white leading-tight mb-8 tracking-tighter">
              <span className="block mb-2">{t('heroTitle').split(',')[0]}</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 filter drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]">
                 {t('heroTitle').split(',')[1] || "Serve The Nation"}
              </span>
            </h1>
            <p className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              {t('heroSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 font-bold rounded-xl text-lg transition-all transform hover:scale-105 shadow-[0_10px_30px_rgba(245,158,11,0.3)]">
                {t('startJourney')}
              </button>
              <button className="w-full sm:w-auto px-10 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl text-lg backdrop-blur-sm border border-white/10 transition-all hover:border-amber-500/50">
                {t('successStories')}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <div className="w-6 h-10 border-2 border-slate-500 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-3 bg-amber-500 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-slate-950/80 backdrop-blur-sm border-b border-slate-800 relative z-20 -mt-20 mx-4 md:mx-auto max-w-7xl rounded-2xl shadow-2xl">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-800">
            {STATS.map((stat) => (
              <div key={stat.id} className="text-center px-4">
                <div className="text-3xl md:text-5xl font-black text-white mb-2">{stat.value}<span className="text-amber-500">{stat.suffix}</span></div>
                <div className="text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">{stat.label[lang]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Features Section */}
      <section id="about" className="py-24 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-amber-500 font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
                <span className="w-10 h-1 bg-amber-500"></span>
                {t('whyChooseUs')}
              </h2>
              <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">Excellence in <br />Education & Training</h3>
              <p className="text-slate-400 text-lg mb-10 leading-relaxed border-l-4 border-slate-700 pl-6">
                 {lang === 'en' 
                    ? "At Rajeshivaji Career Academy, we don't just teach; we mentor. Our unique blend of academic rigor and physical training ensures comprehensive development for every aspirant."
                    : lang === 'mr'
                      ? "राजेशिवाजी करिअर अकादमीमध्ये आम्ही केवळ शिकवत नाही; आम्ही घडवतो. आमचे शैक्षणिक आणि शारीरिक प्रशिक्षणाचे अद्वितीय संयोजन प्रत्येक विद्यार्थ्याचा सर्वांगीण विकास सुनिश्चित करते."
                      : "राजेशिवाजी करियर अकादमी में, हम सिर्फ पढ़ाते नहीं हैं; हम मार्गदर्शन करते हैं। शैक्षणिक कठोरता और शारीरिक प्रशिक्षण का हमारा अनूठा मिश्रण हर उम्मीदवार के लिए व्यापक विकास सुनिश्चित करता है।"}
              </p>
              
              <div className="space-y-8">
                {FEATURES.map((feature, idx) => (
                  <div key={idx} className="flex group">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-slate-800 border border-slate-700 text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-900 transition-all duration-300">
                        <feature.icon className="h-7 w-7" />
                      </div>
                    </div>
                    <div className="ml-6">
                      <h4 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">{feature.title[lang]}</h4>
                      <p className="mt-2 text-slate-400">{feature.description[lang]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-600 to-amber-400 rounded-3xl opacity-20 blur-2xl"></div>
              <div className="relative rounded-3xl overflow-hidden border border-slate-700 shadow-2xl group">
                 <img 
                   src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                   alt="Classroom" 
                   className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                 <div className="absolute bottom-0 left-0 p-8 w-full">
                    <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                      <p className="text-white font-medium italic text-lg">"Discipline is the bridge between goals and accomplishment."</p>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <Courses lang={lang} />

      {/* Testimonials */}
      <section id="results" className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">{t('hallOfFame')}</h2>
            <div className="w-24 h-1.5 bg-amber-500 mx-auto rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)]"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/50 p-8 rounded-2xl hover:border-amber-500/50 transition-all hover:-translate-y-2 shadow-xl"
              >
                <div className="flex items-center mb-6">
                  <div className="relative">
                     <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover ring-2 ring-amber-500 mr-4" />
                     <div className="absolute -bottom-1 -right-1 bg-amber-500 rounded-full p-1 border-2 border-slate-900">
                        <CheckCircle2 size={10} className="text-slate-900" />
                     </div>
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">{t.name}</h4>
                    <p className="text-amber-500 text-sm font-medium">{t.role[lang]}</p>
                  </div>
                </div>
                <div className="relative">
                   <span className="absolute -top-2 -left-2 text-4xl text-slate-700 font-serif opacity-50">"</span>
                   <p className="text-slate-300 italic leading-relaxed pl-2 relative z-10">{t.text[lang]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-amber-500 rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden shadow-2xl">
            {/* Abstract Shapes */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-slate-900 rounded-full mix-blend-overlay filter blur-3xl opacity-30"></div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">{t('contactTitle')}</h2>
                <p className="text-slate-900 text-lg font-medium mb-10 opacity-90 max-w-md">
                   {lang === 'en' 
                     ? "Book a free counseling session with our experts and get a roadmap for your success."
                     : lang === 'mr'
                       ? "आमच्या तज्ज्ञांशी मोफत समुपदेशन सत्र बुक करा आणि आपल्या यशाचा रोडमॅप मिळवा."
                       : "हमारे विशेषज्ञों के साथ नि:शुल्क परामर्श सत्र बुक करें और अपनी सफलता का रोडमैप प्राप्त करें।"}
                </p>
                <ul className="space-y-4 text-slate-900 font-bold text-lg">
                  <li className="flex items-center"><span className="bg-slate-900 text-amber-500 rounded-full p-1 mr-3"><CheckCircle2 className="w-5 h-5" /></span> Free Syllabus Breakdown</li>
                  <li className="flex items-center"><span className="bg-slate-900 text-amber-500 rounded-full p-1 mr-3"><CheckCircle2 className="w-5 h-5" /></span> One-on-One Mentoring</li>
                  <li className="flex items-center"><span className="bg-slate-900 text-amber-500 rounded-full p-1 mr-3"><CheckCircle2 className="w-5 h-5" /></span> Campus Tour</li>
                </ul>
              </div>
              
              <form className="bg-slate-900 p-8 rounded-3xl shadow-2xl border border-slate-700/50" onSubmit={(e) => e.preventDefault()}>
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
                   {lang === 'en' ? "Get a Call Back" : lang === 'mr' ? "संपर्क साधा" : "कॉल बैक प्राप्त करें"}
                   <div className="ml-auto w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
                </h3>
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-amber-500 uppercase tracking-wider mb-2">{t('fullName')}</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-amber-500 uppercase tracking-wider mb-2">{t('phone')}</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all" placeholder="+91 98765 43210" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-amber-500 uppercase tracking-wider mb-2">Target Exam</label>
                    <div className="relative">
                      <select className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none appearance-none cursor-pointer">
                        <option>MPSC State Services</option>
                        <option>UPSC Civil Services</option>
                        <option>Police Bharti</option>
                        <option>Banking / SSC</option>
                      </select>
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>
                  <button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 font-black uppercase tracking-wider py-4 rounded-xl transition-all transform hover:-translate-y-1 shadow-lg mt-4">
                    {t('submit')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer lang={lang} onAdminClick={() => setShowAdminLogin(true)} />
    </div>
  );
};

export default App;

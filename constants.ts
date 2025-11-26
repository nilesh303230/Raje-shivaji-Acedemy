import { BookOpen, Target, Award, Users, Shield, Zap, FileText, Calendar, PenTool } from 'lucide-react';
import { Course, Stat, Feature, Testimonial, LocalizedString } from './types';

export const APP_NAME = "Rajeshivaji Career Academy";

export const UI_TEXT: Record<string, LocalizedString> = {
  home: { en: "Home", mr: "मुख्य पृष्ठ", hi: "मुख्य पृष्ठ" },
  about: { en: "About", mr: "आमच्याबद्दल", hi: "हमारे बारे में" },
  courses: { en: "Courses", mr: "अभ्यासक्रम", hi: "पाठ्यक्रम" },
  results: { en: "Results", mr: "निकाल", hi: "परिणाम" },
  contact: { en: "Contact", mr: "संपर्क", hi: "संपर्क" },
  enroll: { en: "Enroll Now", mr: "प्रवेश घ्या", hi: "अभी नामांकन करें" },
  startJourney: { en: "Start Your Journey", mr: "तुमचा प्रवास सुरू करा", hi: "अपनी यात्रा शुरू करें" },
  successStories: { en: "Success Stories", mr: "यशस्वी विद्यार्थी", hi: "सफलता की कहानियां" },
  newBatch: { en: "New Batch Starts Soon", mr: "नवीन बॅच लवकरच सुरू होत आहे", hi: "नया बैच जल्द शुरू होगा" },
  heroTitle: { en: "Shape Your Destiny, Serve The Nation", mr: "आपले भविष्य घडवा, देश सेवा करा", hi: "अपना भविष्य संवारें, देश की सेवा करें" },
  heroSubtitle: { en: "Maharashtra's premier institute for MPSC, UPSC and Police Bharti.", mr: "MPSC, UPSC आणि पोलीस भरतीसाठी महाराष्ट्रातील अग्रगण्य संस्था.", hi: "MPSC, UPSC और पुलिस भर्ती के लिए महाराष्ट्र का प्रमुख संस्थान।" },
  adminLogin: { en: "Staff Login", mr: "कर्मचारी लॉगिन", hi: "कर्मचारी लॉगिन" },
  whyChooseUs: { en: "Why Choose Us", mr: "आम्हाला का निवडावे", hi: "हमें क्यों चुनें" },
  hallOfFame: { en: "Hall of Fame", mr: "यशवंत दालन", hi: "प्रसिद्धि का हॉल" },
  contactTitle: { en: "Ready to Serve?", mr: "देशसेवेसाठी तयार आहात?", hi: "सेवा के लिए तैयार?" },
  submit: { en: "Submit Request", mr: "विनंती सादर करा", hi: "अनुरोध जमा करें" },
  fullName: { en: "Full Name", mr: "पूर्ण नाव", hi: "पूरा नाम" },
  phone: { en: "Phone Number", mr: "मोबाईल नंबर", hi: "फ़ोन नंबर" },
};

export const COURSES: Course[] = [
  {
    id: 'mpsc',
    title: { en: 'MPSC Foundation', mr: 'MPSC फाउंडेशन', hi: 'MPSC फाउंडेशन' },
    description: { 
      en: 'Comprehensive preparation for Maharashtra Public Service Commission exams with focus on conceptual clarity.',
      mr: 'संकल्पनात्मक स्पष्टतेवर लक्ष केंद्रित करून महाराष्ट्र लोकसेवा आयोग परीक्षांची संपूर्ण तयारी.',
      hi: 'वैचारिक स्पष्टता पर ध्यान देने के साथ महाराष्ट्र लोक सेवा आयोग परीक्षाओं की व्यापक तैयारी।'
    },
    duration: { en: '12 Months', mr: '१२ महिने', hi: '१२ महीने' },
    features: [
      { en: 'Prelims + Mains', mr: 'पूर्व + मुख्य परीक्षा', hi: 'प्रारंभिक + मुख्य परीक्षा' },
      { en: 'Daily Answer Writing', mr: 'रोजचे उत्तर लेखन', hi: 'दैनिक उत्तर लेखन' },
      { en: 'Interview Prep', mr: 'मुलाखत तयारी', hi: 'साक्षात्कार तैयारी' }
    ],
    icon: BookOpen,
    color: 'bg-blue-600'
  },
  {
    id: 'upsc',
    title: { en: 'UPSC Civil Services', mr: 'UPSC नागरी सेवा', hi: 'UPSC सिविल सेवा' },
    description: { 
      en: 'Elite coaching for the toughest exam in the country. Integrated approach for Prelims, Mains and Interview.',
      mr: 'देशातील सर्वात कठीण परीक्षेसाठी सर्वोत्तम मार्गदर्शन. पूर्व, मुख्य आणि मुलाखतीसाठी एकात्मिक दृष्टिकोन.',
      hi: 'देश की सबसे कठिन परीक्षा के लिए एलीट कोचिंग। प्रारंभिक, मुख्य और साक्षात्कार के लिए एकीकृत दृष्टिकोण।'
    },
    duration: { en: '18 Months', mr: '१८ महिने', hi: '१८ महीने' },
    features: [
      { en: 'NCERT Mastery', mr: 'NCERT प्रभुत्व', hi: 'NCERT महारत' },
      { en: 'Current Affairs', mr: 'चालू घडामोडी', hi: 'सामयिक मामले' },
      { en: 'Ethics Module', mr: 'एथिक्स मॉड्युल', hi: 'नीतिशास्त्र मॉड्यूल' }
    ],
    icon: Target,
    color: 'bg-orange-600'
  },
  {
    id: 'police',
    title: { en: 'Police Bharti', mr: 'पोलीस भरती', hi: 'पुलिस भर्ती' },
    description: { 
      en: 'Dedicated batch for Police recruitment with physical training guidance and written exam strategy.',
      mr: 'शारीरिक प्रशिक्षण आणि लेखी परीक्षा रणनीतीसह पोलीस भरतीसाठी खास बॅच.',
      hi: 'शारीरिक प्रशिक्षण मार्गदर्शन और लिखित परीक्षा रणनीति के साथ पुलिस भर्ती के लिए समर्पित बैच।'
    },
    duration: { en: '6 Months', mr: '६ महिने', hi: '६ महीने' },
    features: [
      { en: 'Ground Training', mr: 'मैदानी प्रशिक्षण', hi: 'मैदानी प्रशिक्षण' },
      { en: 'Mock Tests', mr: 'सराव चाचण्या', hi: 'मॉक टेस्ट' },
      { en: 'GK Special', mr: 'सामान्य ज्ञान विशेष', hi: 'सामान्य ज्ञान विशेष' }
    ],
    icon: Shield,
    color: 'bg-green-600'
  },
  {
    id: 'combined',
    title: { en: 'Combined Group B & C', mr: 'संयुक्त गट ब आणि क', hi: 'संयुक्त समूह बी और सी' },
    description: { 
      en: 'Targeted preparation for PSI, STI, and ASO posts with a strategic exam-oriented approach.',
      mr: 'PSI, STI आणि ASO पदांसाठी परीक्षेभिमुख दृष्टिकोनातून लक्ष्यित तयारी.',
      hi: 'PSI, STI और ASO पदों के लिए रणनीतिक परीक्षा-उन्मुख दृष्टिकोण के साथ तैयारी।'
    },
    duration: { en: '8 Months', mr: '८ महिने', hi: '८ महीने' },
    features: [
      { en: 'Subject Wise Tests', mr: 'विषयवार चाचण्या', hi: 'विषयवार टेस्ट' },
      { en: 'Revision Batches', mr: 'उजळणी वर्ग', hi: 'संशोधन बैच' },
      { en: 'Expert Faculty', mr: 'तज्ज्ञ मार्गदर्शक', hi: 'विशेषज्ञ संकाय' }
    ],
    icon: Zap,
    color: 'bg-purple-600'
  }
];

export const STATS: Stat[] = [
  { id: 1, label: { en: 'Students Selected', mr: 'निवड झालेले विद्यार्थी', hi: 'चयनित छात्र' }, value: '2500', suffix: '+' },
  { id: 2, label: { en: 'Years of Excellence', mr: 'वर्षांचा अनुभव', hi: 'उत्कृष्टता के वर्ष' }, value: '12', suffix: '+' },
  { id: 3, label: { en: 'Expert Faculty', mr: 'तज्ज्ञ शिक्षक', hi: 'विशेषज्ञ संकाय' }, value: '50', suffix: '+' },
  { id: 4, label: { en: 'Success Rate', mr: 'यशाचे प्रमाण', hi: 'सफलता दर' }, value: '95', suffix: '%' },
];

export const FEATURES: Feature[] = [
  {
    title: { en: "Expert Mentorship", mr: "तज्ज्ञ मार्गदर्शन", hi: "विशेषज्ञ परामर्श" },
    description: { en: "Learn from retired officers and subject matter experts.", mr: "निवृत्त अधिकारी आणि विषय तज्ज्ञांकडून शिका.", hi: "सेवानिवृत्त अधिकारियों और विषय विशेषज्ञों से सीखें।" },
    icon: Award
  },
  {
    title: { en: "Modern Library", mr: "आधुनिक वाचनालय", hi: "आधुनिक पुस्तकालय" },
    description: { en: "24/7 access to digital and physical library.", mr: "डिजिटल आणि भौतिक वाचनालयाची २४/७ सुविधा.", hi: "डिजिटल और भौतिक पुस्तकालय के लिए २४/७ पहुंच।" },
    icon: BookOpen
  },
  {
    title: { en: "Personalized Attention", mr: "वैयक्तिक लक्ष", hi: "व्यक्तिगत ध्यान" },
    description: { en: "Small batch sizes ensure guidance for everyone.", mr: "लहान बॅचमुळे प्रत्येकाकडे लक्ष देणे शक्य.", hi: "छोटे बैच आकार सभी के लिए मार्गदर्शन सुनिश्चित करते हैं।" },
    icon: Users
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Rahul Patil",
    role: { en: "PSI (2022 Batch)", mr: "PSI (२०२२ बॅच)", hi: "PSI (२०२२ बैच)" },
    text: { 
      en: "Rajeshivaji Academy transformed my approach to studies. The discipline is unmatched.",
      mr: "राजेशिवाजी अकादमीने माझा अभ्यासाचा दृष्टिकोन बदलला. शिस्त अतुलनीय आहे.",
      hi: "राजेशिवाजी अकादमी ने पढ़ाई के प्रति मेरा दृष्टिकोण बदल दिया। अनुशासन बेजोड़ है।"
    },
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "Sneha Deshmukh",
    role: { en: "Deputy Collector", mr: "उपजिल्हाधिकारी", hi: "उप कलेक्टर" },
    text: { 
      en: "The conceptual clarity I gained here helped me crack MPSC in my very first attempt.",
      mr: "येथे मिळालेल्या संकल्पनात्मक स्पष्टतेमुळे मी पहिल्याच प्रयत्नात MPSC उत्तीर्ण झाले.",
      hi: "यहाँ मिली वैचारिक स्पष्टता ने मुझे अपने पहले ही प्रयास में MPSC क्रैक करने में मदद की।"
    },
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    name: "Amit Shinde",
    role: { en: "Police Constable", mr: "पोलीस कॉन्स्टेबल", hi: "पुलिस कांस्टेबल" },
    text: { 
      en: "The physical training guidance combined with written exam prep is the best feature.",
      mr: "लेखी परीक्षेच्या तयारीसह शारीरिक प्रशिक्षणाचे मार्गदर्शन हे सर्वोत्तम वैशिष्ट्य आहे.",
      hi: "लिखित परीक्षा की तैयारी के साथ शारीरिक प्रशिक्षण मार्गदर्शन सबसे अच्छी विशेषता है।"
    },
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  }
];

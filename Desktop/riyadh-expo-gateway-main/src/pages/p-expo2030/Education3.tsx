import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { useLanguage } from "@/context/LanguageContext";

// صور المشاريع
import metaverseUni from "@/assets/2030/metaverseUni.jpg";
import smartClass from "@/assets/2030/smartClass.jpg";
import digitalLibrary from "@/assets/2030/digitalLibrary.jpg";
import aiLearning from "@/assets/2030/aiLearning.jpg";
import greenSchool from "@/assets/2030/greenSchool.jpg";
import innovationHub from "@/assets/2030/innovationHub.jpg";
import pattern from "@/assets/patternBg.jpg";

const Education3 = () => {
  const { currentLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const isArabic = currentLang === "ar";

  const content = {
    ar: {
      title: "التعليم والمعرفة – إكسبو 2030",
      desc: "هذه الصفحة تعرض مشاريع تعليمية مبتكرة ضمن إكسبو 2030 بالرياض، حيث يجتمع الذكاء الاصطناعي، التكنولوجيا، والاستدامة لإحداث ثورة في التعليم.",
      items: [
        { image: metaverseUni, title: "🕶️ جامعة الميتافيرس", desc: "جامعة افتراضية تستخدم تقنيات الميتافيرس لتمكين الطلاب من حضور محاضرات عالمية تفاعلية." },
        { image: smartClass, title: "📱 الفصول الذكية", desc: "قاعات تعليمية تعتمد على الذكاء الاصطناعي لتخصيص المناهج وفق مستوى كل طالب." },
        { image: digitalLibrary, title: "📚 مكتبة رقمية عالمية", desc: "مكتبة توفر ملايين الكتب والأبحاث بلغات مختلفة مع ترجمة ذكية بالذكاء الاصطناعي." },
        { image: aiLearning, title: "🤖 التعليم بالذكاء الاصطناعي", desc: "أنظمة تعليمية ذكية تقدم دروسًا تفاعلية ومخصصة حسب سرعة الطالب." },
        { image: greenSchool, title: "🌱 المدارس المستدامة", desc: "مدارس تعمل بالطاقة النظيفة وتعتمد الاستدامة كجزء من بيئة التعلم." },
        { image: innovationHub, title: "💡 مراكز الابتكار الطلابي", desc: "مختبرات مفتوحة لتطوير ابتكارات الطلاب باستخدام الروبوتات والتقنيات الحديثة." },
      ],
    },
    en: {
      title: "Education & Knowledge – Expo 2030",
      desc: "This page highlights innovative education projects at Expo 2030 Riyadh, combining AI, technology, and sustainability to revolutionize learning.",
      items: [
        { image: metaverseUni, title: "🕶️ Metaverse University", desc: "A virtual university leveraging metaverse technologies to allow global interactive learning." },
        { image: smartClass, title: "📱 Smart Classrooms", desc: "AI-powered classrooms offering personalized learning experiences tailored to each student." },
        { image: digitalLibrary, title: "📚 Global Digital Library", desc: "A platform providing millions of books and research papers with AI-based translation." },
        { image: aiLearning, title: "🤖 AI-Powered Learning", desc: "Intelligent systems delivering personalized lessons based on student progress." },
        { image: greenSchool, title: "🌱 Sustainable Schools", desc: "Eco-friendly schools powered by renewable energy, integrating sustainability in learning." },
        { image: innovationHub, title: "💡 Student Innovation Hubs", desc: "Open labs encouraging students to create innovations using robotics and AI." },
      ],
    },
  };

  const t = content[currentLang];

  return (
    <section className="py-20 min-h-screen relative bg-[#fdf6ec]" dir={isArabic ? "rtl" : "ltr"}>
      <h2 className="text-3xl font-bold text-center mb-4">{t.title}</h2>
      <p className="text-center text-expo-gold mb-10 max-w-3xl mx-auto text-lg">{t.desc}</p>
 {/* ✅ طبقة الباترن المتحرك باستخدام <img> */}
      <div className="fixed inset-0 opacity-30 animate-pan bg-repeat z-0 pointer-events-none">
        <img
          src={pattern}
          alt="pattern"
          className="w-full h-full object-cover"
          style={{ opacity: 0.5 }}
        />
      </div>
      <Swiper
        spaceBetween={30}
        slidesPerView={3}
        dir={isArabic ? "rtl" : "ltr"}
        onSlideChange={(swiper) => { setIsBeginning(swiper.isBeginning); setIsEnd(swiper.isEnd); }}
        onAfterInit={(swiper) => { setIsBeginning(swiper.isBeginning); setIsEnd(swiper.isEnd); }}
        navigation={{ nextEl: ".custom-next", prevEl: ".custom-prev" }}
modules={[Navigation]}
      >
        {t.items.map((item, index) => (
          <SwiperSlide key={index}>
            <Card className="w-full bg-white shadow-lg rounded-xl hover:shadow-[0_0_20px_rgba(201,162,71,0.6)] transition-all duration-300 overflow-hidden">
              <img src={item.image} alt={item.title} className="w-full h-48 object-cover rounded-t-xl" />
              <div className="flex justify-between items-center p-4">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <button onClick={() => setOpenIndex(openIndex === index ? null : index)} className="text-expo-gold hover:scale-110 transition">
                  {openIndex === index ? <ChevronUp /> : <ChevronDown />}
                </button>
              </div>
              <div className={`transition-all duration-500 ease-in-out overflow-hidden ${openIndex === index ? "max-h-40" : "max-h-0"}`}>
                <div className="bg-black/40 text-white p-4 text-sm leading-relaxed">{item.desc}</div>
              </div>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* الأسهم */}
      {isArabic ? (
        <>
          <div className="custom-prev fixed right-6 top-[60%] -translate-y-1/2 cursor-pointer z-50"><ChevronRight size={70} className="text-black hover:text-expo-gold" /></div>
          <div className="custom-next fixed left-6 top-[60%] -translate-y-1/2 cursor-pointer z-50"><ChevronLeft size={70} className="text-black hover:text-expo-gold" /></div>
        </>
      ) : (
        <>
          <div className="custom-prev fixed left-6 top-[60%] -translate-y-1/2 cursor-pointer z-50"><ChevronLeft size={70} className="text-black hover:text-expo-gold" /></div>
          <div className="custom-next fixed right-6 top-[60%] -translate-y-1/2 cursor-pointer z-50"><ChevronRight size={70} className="text-black hover:text-expo-gold" /></div>
        </>
      )}
    </section>
  );
};

export default Education3;
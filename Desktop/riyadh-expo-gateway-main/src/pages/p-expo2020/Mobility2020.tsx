import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useLanguage } from "@/context/LanguageContext";

// 🎥 فيديو التنقل
import mobilityVideo from "@/assets/2020/mobility.mp4";

const Mobility2020 = () => {
  const { currentLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const isArabic = currentLang === "ar";

  const content = {
    ar: {
      title: "التنقل – إكسبو 2020",
      desc: "قدم جناح التنقل حلولًا مبتكرة للنقل والمواصلات، مثل المركبات الكهربائية، الطائرات المسيرة، والذكاء الاصطناعي لإدارة المرور.",
      items: [
        { title: "🚗 السيارات الكهربائية", desc: "عرض أحدث السيارات الكهربائية الصديقة للبيئة بتقنيات متطورة للشحن السريع." },
        { title: "🛩️ الطائرات المسيرة", desc: "حلول طيران مبتكرة لنقل الركاب والبضائع بكفاءة عالية." },
        { title: "🚉 أنظمة النقل الذكية", desc: "إدارة مرورية قائمة على الذكاء الاصطناعي لتقليل الازدحام وتحسين السلامة." },
        { title: "🚀 النقل فائق السرعة", desc: "نماذج أولية لمشاريع نقل مستقبلي تعتمد على القطارات المغناطيسية والهايبرلوب." },
        { title: "🛰️ الأقمار الصناعية", desc: "استخدام الأقمار الصناعية لمراقبة وإدارة شبكات النقل عالميًا." },
      ],
    },
    en: {
      title: "Mobility – Expo 2020",
      desc: "The Mobility Pavilion introduced innovations like electric cars, autonomous drones, and AI-driven transport systems.",
      items: [
        { title: "🚗 Electric Cars", desc: "Showcased futuristic EVs with ultra-fast charging solutions." },
        { title: "🛩️ Autonomous Drones", desc: "Cutting-edge drone technology for cargo and passenger mobility." },
        { title: "🚉 Smart Transport Systems", desc: "AI-powered traffic management to enhance safety and reduce congestion." },
        { title: "🚀 High-Speed Mobility", desc: "Hyperloop and maglev prototypes for future ultra-fast transport." },
        { title: "🛰️ Satellites", desc: "Satellite technology to monitor and optimize transportation networks globally." },
      ],
    },
  };

  const t = content[currentLang];

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center text-white" dir={isArabic ? "rtl" : "ltr"}>
      {/* 🎥 الفيديو */}
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src={mobilityVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-expo-gold mb-6">{t.title}</h1>
        <p className="text-lg md:text-xl mb-10">{t.desc}</p>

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
              <Card className="w-full bg-white/90 text-black shadow-lg rounded-xl hover:shadow-xl transition-all duration-300 overflow-hidden">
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
            <div className="custom-prev fixed right-6 top-[60%] -translate-y-1/2 cursor-pointer z-50"><ChevronRight size={60} className={isBeginning ? "text-gray-400" : "text-white hover:text-expo-gold"} /></div>
            <div className="custom-next fixed left-6 top-[60%] -translate-y-1/2 cursor-pointer z-50"><ChevronLeft size={60} className={isEnd ? "text-gray-400" : "text-black hover:text-expo-gold"} /></div>
          </>
        ) : (
          <>
            <div className="custom-prev fixed left-6 top-[60%] -translate-y-1/2 cursor-pointer z-50"><ChevronLeft size={60} className={isBeginning ? "text-gray-400" : "text-white hover:text-expo-gold"} /></div>
            <div className="custom-next fixed right-6 top-[60%] -translate-y-1/2 cursor-pointer z-50"><ChevronRight size={60} className={isEnd ? "text-gray-400" : "text-black hover:text-expo-gold"} /></div>
          </>
        )}
      </div>
    </section>
  );
};

export default Mobility2020;

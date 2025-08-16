import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useLanguage } from "@/context/LanguageContext";

// 🎥 فيديو الاستدامة
import sustainabilityVideo from "@/assets/2020/sustainability.mp4";

const Sustainability2020 = () => {
  const { currentLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const isArabic = currentLang === "ar";

  const content = {
    ar: {
      title: "الاستدامة – إكسبو 2020",
      desc: "استعرض جناح الاستدامة حلولًا مبتكرة للطاقة النظيفة، المياه، وإعادة التدوير، مركّزًا على مسؤوليتنا تجاه الكوكب.",
      items: [
        { title: "♻️ إعادة التدوير", desc: "تقنيات متقدمة لإعادة التدوير وتقليل النفايات باستخدام حلول مبتكرة." },
        { title: "🌞 الطاقة الشمسية", desc: "مشاريع تعتمد على الألواح الشمسية لتوليد طاقة نظيفة ومستدامة." },
        { title: "💧 إدارة المياه", desc: "أنظمة متطورة لإعادة استخدام المياه وترشيد استهلاكها." },
        { title: "🌱 الزراعة المستدامة", desc: "عرض حلول الزراعة الذكية للحفاظ على الموارد الطبيعية." },
        { title: "🏡 مدن خضراء", desc: "تصاميم عمرانية حديثة تراعي البيئة وتقلل الانبعاثات." },
      ],
    },
    en: {
      title: "Sustainability – Expo 2020",
      desc: "The Sustainability Pavilion showcased innovative solutions in clean energy, water reuse, and recycling for a greener future.",
      items: [
        { title: "♻️ Recycling", desc: "Advanced recycling solutions reducing waste and promoting circular economy." },
        { title: "🌞 Solar Energy", desc: "Solar-powered projects ensuring clean and sustainable energy." },
        { title: "💧 Water Management", desc: "Smart systems for water reuse and efficient consumption." },
        { title: "🌱 Sustainable Farming", desc: "Agritech solutions to optimize food production sustainably." },
        { title: "🏡 Green Cities", desc: "Eco‑friendly urban design reducing emissions and conserving nature." },
      ],
    },
  };

  const t = content[currentLang];

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center text-white" dir={isArabic ? "rtl" : "ltr"}>
      {/* 🎥 الفيديو */}
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src={sustainabilityVideo} type="video/mp4" />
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

export default Sustainability2020;

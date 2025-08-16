import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css"; 
import "swiper/css/navigation";
import { useLanguage } from "@/context/LanguageContext";

import digitalCity from "@/assets/2010/digitalCity.jpg";
import verticalUrban from "@/assets/2010/verticalUrban.jpg";
import socialInnovation from "@/assets/2010/socialInnovation.jpg";
import pattern from "@/assets/patternBg.jpg";

const Innovation2010 = () => {
  const { currentLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const isArabic = currentLang === "ar";

  const content = {
    ar: {
      title: "الابتكار الحضري – إكسبو 2010",
      desc: "هذه الصفحة تعرض المشاريع الابتكارية التي تناولت مستقبل المدن من خلال الرقمنة، الهندسة العمودية، والابتكار الاجتماعي.",
      items: [
        { image: digitalCity, title: "🌐 المدينة الرقمية", desc: "عرض تفاعلي للشبكات الذكية، الاتصالات، وإدارة المدن عبر الحلول الرقمية." },
        { image: verticalUrban, title: "🏢 التصميم الحضري العمودي", desc: "نموذج لمدن ذات أبراج مستدامة متعددة الوظائف تقلل استهلاك الأراضي وتدمج الطبيعة." },
        { image: socialInnovation, title: "🌀 الابتكار الاجتماعي", desc: "مشاريع هدفت إلى تقليل الفجوة بين المدن والريف من خلال حلول رقمية وخدمات مبتكرة." },
      ],
    },
    en: {
      title: "Urban Innovation – Expo 2010",
      desc: "This page presents innovative projects addressing the future of cities through digitalization, vertical design, and social innovation.",
      items: [
        { image: digitalCity, title: "🌐 Digital City", desc: "Interactive showcase of smart networks, communications, and digital city management." },
        { image: verticalUrban, title: "🏢 Vertical Urban Design", desc: "A model for vertical multifunctional skyscrapers that save land and integrate nature." },
        { image: socialInnovation, title: "🌀 Social Innovation", desc: "Projects aimed to bridge the gap between urban and rural areas with digital and innovative services." },
      ],
    },
  };

  const t = content[currentLang];

  return (
    <section className="py-20 min-h-screen relative bg-[#fdf6ec]" dir={isArabic ? "rtl" : "ltr"}>
         {/* ✅ طبقة الباترن المتحرك باستخدام <img> */}
      <div className="fixed inset-0 opacity-30 animate-pan bg-repeat z-0 pointer-events-none">
        <img
          src={pattern}
          alt="pattern"
          className="w-full h-full object-cover"
          style={{ opacity: 0.5 }}
        />
      </div>
      <h2 className="text-3xl font-bold text-center mb-4">{t.title}</h2>
      <p className="text-center text-expo-gold mb-10 max-w-3xl mx-auto text-lg">{t.desc}</p>

      <Swiper
        spaceBetween={30}
        slidesPerView={3}
        dir={isArabic ? "rtl" : "ltr"}
        onSlideChange={(swiper) => {
          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
        }}
        onAfterInit={(swiper) => {
          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
        }}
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
          {/* السابق (يمين بالعربي) */}
          <div className="custom-prev fixed right-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
            <ChevronRight
              size={70}
              className={`transition duration-300 ${
                isBeginning ? "text-gray-400 cursor-not-allowed" : "text-black hover:text-expo-gold hover:drop-shadow-[0_0_15px_rgba(201,162,71,0.9)]"
              }`}
            />
          </div>
          {/* التالي (يسار بالعربي) */}
          <div className="custom-next fixed left-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
            <ChevronLeft
              size={70}
              className={`transition duration-300 ${
                isEnd ? "text-gray-400 cursor-not-allowed" : "text-black hover:text-expo-gold hover:drop-shadow-[0_0_15px_rgba(201,162,71,0.9)]"
              }`}
            />
          </div>
        </>
      ) : (
        <>
          {/* السابق (يسار بالإنجليزي) */}
          <div className="custom-prev fixed left-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
            <ChevronLeft
              size={70}
              className={`transition duration-300 ${
                isBeginning ? "text-gray-400 cursor-not-allowed" : "text-black hover:text-expo-gold hover:drop-shadow-[0_0_15px_rgba(201,162,71,0.9)]"
              }`}
            />
          </div>
          {/* التالي (يمين بالإنجليزي) */}
          <div className="custom-next fixed right-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
            <ChevronRight
              size={70}
              className={`transition duration-300 ${
                isEnd ? "text-gray-400 cursor-not-allowed" : "text-black hover:text-expo-gold hover:drop-shadow-[0_0_15px_rgba(201,162,71,0.9)]"
              }`}
            />
          </div>
        </>
      )}
    </section>
  );
};

export default Innovation2010;
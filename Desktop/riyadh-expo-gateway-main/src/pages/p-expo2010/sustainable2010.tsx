import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useLanguage } from "@/context/LanguageContext";

import ecoCity from "@/assets/2010/ecoCity.jpg";
import germanBalancity from "@/assets/2010/germanBalancity.jpg";
import zeroEnergy from "@/assets/2010/zeroEnergy.jpg";
import pattern from "@/assets/patternBg.jpg";

const Sustainable2010 = () => {
  const { currentLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const isArabic = currentLang === "ar";

  const content = {
    ar: {
      title: "المدن المستدامة – إكسبو 2010",
      desc: "هذه الصفحة تعرض أبرز مشاريع المدن المستدامة التي قُدمت في إكسبو 2010 بشنغهاي، مع التركيز على الاستدامة البيئية وتقليل الانبعاثات.",
      items: [
        {
          image: ecoCity,
          title: "🏙️ المدينة الإيكولوجية",
          desc: "نموذج لمدن منخفضة الكربون عرض ضمن جناح أفضل الممارسات الحضرية.",
        },
        {
          image: germanBalancity,
          title: "🌱 المدينة الخضراء الألمانية",
          desc: "جناح ألمانيا (Balancity) قدّم حلولًا توازن بين النمو الحضري والاستدامة البيئية.",
        },
        {
          image: zeroEnergy,
          title: "🔋 مباني صفرية الطاقة",
          desc: "تصاميم لمبانٍ تعتمد على الطاقة المتجددة وتستهلك صفر كهرباء تقليدية.",
        },
      ],
    },
    en: {
      title: "Sustainable Cities – Expo 2010",
      desc: "This page showcases major sustainable city projects presented at Expo 2010 in Shanghai, focusing on eco-friendly development and low-carbon solutions.",
      items: [
        {
          image: ecoCity,
          title: "🏙️ Eco-City Concept",
          desc: "A low-carbon city model displayed in the Urban Best Practices Area.",
        },
        {
          image: germanBalancity,
          title: "🌱 German Pavilion – Balancity",
          desc: "Germany’s pavilion showcased a balance between urban growth and environmental sustainability.",
        },
        {
          image: zeroEnergy,
          title: "🔋 Zero-Energy Buildings",
          desc: "Innovative designs for buildings powered by renewable energy with zero conventional electricity use.",
        },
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
          <div className="custom-prev fixed right-6 top-1/2 -translate-y-1/2 cursor-pointer z-50"><ChevronRight size={70} /></div>
          <div className="custom-next fixed left-6 top-1/2 -translate-y-1/2 cursor-pointer z-50"><ChevronLeft size={70} /></div>
        </>
      ) : (
        <>
          <div className="custom-prev fixed left-6 top-1/2 -translate-y-1/2 cursor-pointer z-50"><ChevronLeft size={70} /></div>
          <div className="custom-next fixed right-6 top-1/2 -translate-y-1/2 cursor-pointer z-50"><ChevronRight size={70} /></div>
        </>
      )}
    </section>
  );
};

export default Sustainable2010;

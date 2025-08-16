import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { useLanguage } from "@/context/LanguageContext";

// صور المشاريع
import greenRiyadh from "@/assets/2030/greenRiyadh.jpg";
import neomHydrogen from "@/assets/2030/neomHydrogen.jpg";
import smartWaste from "@/assets/2030/smartWaste.jpg";
import netZero from "@/assets/2030/netZero.jpg";
import pattern from "@/assets/patternBg.jpg";

const Sustainability3 = () => {
  const { currentLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const isArabic = currentLang === "ar";

  const content = {
    ar: {
      title: "الاستدامة والبيئة – إكسبو 2030",
      desc: "هذه الصفحة تستعرض مشاريع رائدة في مجال الاستدامة والبيئة ضمن إكسبو 2030 بالرياض، حيث تدمج بين الطاقة النظيفة، المباني الخضراء، وإدارة الموارد بكفاءة.",
      items: [
        {
          image: greenRiyadh,
          title: "🌳 مدينة الرياض الخضراء",
          desc: "أكبر مشروع تشجير عالمي، يهدف إلى زراعة ملايين الأشجار لتحسين جودة الهواء وخفض درجات الحرارة.",
        },
        {
          image: neomHydrogen,
          title: "⚡ مشروع الهيدروجين الأخضر – نيوم",
          desc: "أول وأكبر مشروع لإنتاج الهيدروجين الأخضر باستخدام الطاقة المتجددة لتقليل الاعتماد على الوقود الأحفوري.",
        },
        {
          image: smartWaste,
          title: "♻️ إدارة النفايات الذكية",
          desc: "أنظمة تعتمد على إنترنت الأشياء والذكاء الاصطناعي لإعادة التدوير وتحويل النفايات إلى طاقة مستدامة.",
        },
        {
          image: netZero,
          title: "🏢 مباني كربون صفر",
          desc: "مباني ذكية صديقة للبيئة تعمل بالطاقة المتجددة لتحقيق صفر انبعاثات كربونية.",
        },
      ],
    },
    en: {
      title: "Sustainability & Environment – Expo 2030",
      desc: "This page showcases pioneering sustainability projects at Expo 2030 Riyadh, highlighting clean energy, green buildings, and efficient resource management.",
      items: [
        {
          image: greenRiyadh,
          title: "🌳 Green Riyadh",
          desc: "The world’s largest afforestation project, planting millions of trees to improve air quality and reduce temperatures.",
        },
        {
          image: neomHydrogen,
          title: "⚡ NEOM Green Hydrogen",
          desc: "The world’s first and largest green hydrogen project powered by renewable energy to cut fossil fuel dependence.",
        },
        {
          image: smartWaste,
          title: "♻️ Smart Waste Management",
          desc: "AI- and IoT-powered systems for recycling and converting waste into sustainable energy.",
        },
        {
          image: netZero,
          title: "🏢 Net-Zero Carbon Buildings",
          desc: "Smart, eco-friendly buildings powered by solar energy, designed to achieve zero carbon emissions.",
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
      <p className="text-center text-expo-gold mb-10 max-w-3xl mx-auto text-lg">
        {t.desc}
      </p>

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
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        modules={[Navigation]}
      >
        {t.items.map((item, index) => (
          <SwiperSlide key={index}>
<Card className="w-full bg-white shadow-lg rounded-xl hover:shadow-[0_0_20px_rgba(201,162,71,0.6)] transition-all duration-300 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover rounded-t-xl"
              />
              <div className="flex justify-between items-center p-4">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="text-expo-gold hover:scale-110 transition"
                >
                  {openIndex === index ? <ChevronUp /> : <ChevronDown />}
                </button>
              </div>
              <div
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  openIndex === index ? "max-h-40" : "max-h-0"
                }`}
              >
                <div className="bg-black/40 text-white p-4 text-sm leading-relaxed">
                  {item.desc}
                </div>
              </div>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* الأسهم */}
      {isArabic ? (
        <>
          <div className="custom-prev fixed right-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
            <ChevronRight size={70} className="text-black hover:text-expo-gold" />
          </div>
          <div className="custom-next fixed left-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
            <ChevronLeft size={70} className="text-black hover:text-expo-gold" />
          </div>
        </>
      ) : (
        <>
          <div className="custom-prev fixed left-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
            <ChevronLeft size={70} className="text-black hover:text-expo-gold" />
          </div>
          <div className="custom-next fixed right-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
            <ChevronRight size={70} className="text-black hover:text-expo-gold" />
          </div>
        </>
      )}
    </section>
  );
};

export default Sustainability3;
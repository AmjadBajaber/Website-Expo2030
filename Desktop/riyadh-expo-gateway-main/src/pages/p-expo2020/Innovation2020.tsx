import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useLanguage } from "@/context/LanguageContext";

// 🎥 فيديو الابتكار
import innovationVideo from "@/assets/2020/innovation.mp4";

const Innovation2020 = () => {
  const { currentLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const isArabic = currentLang === "ar";

  const content = {
    ar: {
      title: "الابتكار – إكسبو 2020",
      desc: "سلّط جناح الابتكار في إكسبو 2020 الضوء على أحدث التقنيات التي أعادت تعريف مستقبل المدن، من الذكاء الاصطناعي إلى الفضاء.",
      items: [
        { title: "🤖 الذكاء الاصطناعي", desc: "عرض تقنيات الذكاء الاصطناعي في مختلف المجالات، من التعليم إلى الطب، لتعزيز جودة الحياة." },
        { title: "🛰️ استكشاف الفضاء", desc: "تجارب ملهمة عن الفضاء والتقنيات التي طورتها وكالات عالمية لاستكشاف المريخ والقمر." },
        { title: "🏙️ المدن الذكية", desc: "نماذج عملية لمدن متصلة بالإنترنت، تعتمد على إنترنت الأشياء والبيانات الضخمة لإدارة كل شيء بذكاء." },
        { title: "🌐 الثورة الرقمية", desc: "عرض التحولات الرقمية في الاقتصاد والتعليم والصحة عبر الابتكارات التقنية." },
        { title: "🧪 البحث العلمي", desc: "إبراز دور البحث العلمي في مواجهة التحديات العالمية مثل المناخ والطاقة." },
      ],
    },
    en: {
      title: "Innovation – Expo 2020",
      desc: "The Innovation Pavilion at Expo 2020 showcased breakthrough technologies shaping the future of cities, from AI to space exploration.",
      items: [
        { title: "🤖 Artificial Intelligence", desc: "Exhibited AI applications in education, healthcare, and daily life to improve quality of living." },
        { title: "🛰️ Space Exploration", desc: "Inspired visitors with space missions, Mars exploration, and advanced space technologies." },
        { title: "🏙️ Smart Cities", desc: "Showcased connected cities using IoT and big data to manage resources efficiently." },
        { title: "🌐 Digital Revolution", desc: "Highlighted digital transformation in economy, education, and healthcare sectors." },
        { title: "🧪 Scientific Research", desc: "Displayed global research tackling climate change, energy, and sustainability." },
      ],
    },
  };

  const t = content[currentLang];

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center text-white" dir={isArabic ? "rtl" : "ltr"}>
      {/* 🎥 الفيديو */}
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src={innovationVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-expo-gold mb-6">{t.title}</h1>
        <p className="text-lg md:text-xl mb-10">{t.desc}</p>

        {/* السلايدر */}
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
            <div className="custom-prev fixed right-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
              <ChevronRight size={60} className={isBeginning ? "text-gray-400" : "text-black hover:text-expo-gold"} />
            </div>
            <div className="custom-next fixed left-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
              <ChevronLeft size={60} className={isEnd ? "text-gray-400" : "text-black hover:text-expo-gold"} />
            </div>
          </>
        ) : (
          <>
            <div className="custom-prev fixed left-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
              <ChevronLeft size={60} className={isBeginning ? "text-gray-400" : "text-black hover:text-expo-gold"} />
            </div>
            <div className="custom-next fixed right-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
              <ChevronRight size={60} className={isEnd ? "text-gray-400" : "text-black hover:text-expo-gold"} />
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Innovation2020;

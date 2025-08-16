import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useLanguage } from "@/context/LanguageContext";
import pattern from "@/assets/patternBg.jpg";

import mukaab from "@/assets/2030/mukaab.jpg";
import qiddiya from "@/assets/2030/qiddiya.jpg";
import soudah from "@/assets/2030/soudah.jpg";
import digitalCity from "@/assets/2030/digitalCity.jpg";
import airport from "@/assets/2030/airport.jpg";
import expoCorp from "@/assets/2030/expoCorp.jpg";

const Economy3 = () => {
  const { currentLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const isArabic = currentLang === "ar";

  const content = {
    ar: {
      title: "الاقتصاد والأعمال – إكسبو 2030",
      desc: "هذه الصفحة تستعرض المشاريع الاقتصادية الرائدة المرتبطة بإكسبو 2030، من بنايات عملاقة إلى مجمعات ترفيهية واستثمارات ضخمة تعزز الاقتصاد الوطني.",
      items: [
        { image: mukaab, title: "🏙️ المربع الجديد (The Mukaab)", desc: "المركز التجاري والسكني العملاق في قلب الرياض، رمز معماري جديد يدعم النمو الاقتصادي والتجارة." },
        { image: qiddiya, title: "🎢 مدينة القدية – Qiddiya", desc: "مجمع ترفيهي وسياحي ضخم يدمج الأعمال والترفيه ويعزز التنوع الاقتصادي والرؤية المستقبلية." },
        { image: soudah, title: "🏔️ قمم السودة – Soudah Peaks", desc: "وجهة جبلية سياحية ضخمة توفر فرص الاستثمار والسياحة، وتدعم التنمية الإقليمية." },
        { image: digitalCity, title: "💻 المدينة الرقمية – Digital City", desc: "حاضنة تقنية ومقر لشركات IT مستثمرة ومحفزةٍ للأعمال الرقمية واستقطاب المواهب العالمية." },
        { image: airport, title: "✈️ مطار الملك سلمان الدولي", desc: "أضخم مطار في العالم من حيث السعة المتوقع اكتماله قبل 2030، يعزز الأعمال والسياحة." },
        { image: expoCorp, title: "🏢 Expo 2030 Riyadh Co.", desc: "شركة يديرها صندوق الاستثمارات العامة، مسؤولة عن تنفيذ مشاريع Expo بقيمة 64 مليار دولار وخلق 171 ألف وظيفة." },
      ],
    },
    en: {
      title: "Economy & Business – Expo 2030",
      desc: "This page highlights major economic and business projects linked to Expo 2030 Riyadh – from landmark infrastructure to giga‑developments, driving national growth.",
      items: [
        { image: mukaab, title: "🏙️ The Mukaab", desc: "A massive cube-shaped centerpiece downtown, integrating commercial, residential and event spaces, symbolizing Riyadh’s economic ambition." },
        { image: qiddiya, title: "🎢 Qiddiya City", desc: "A mega entertainment, tourism and business hub designed to diversify the economy and attract investment." },
        { image: soudah, title: "🏔️ Soudah Peaks", desc: "A mountain tourism destination attracting global visitors and investment, unlocking regional development." },
        { image: digitalCity, title: "💻 Digital City Riyadh", desc: "An integrated tech-business ecosystem hosting multinational firms and driving digital economy growth." },
        { image: airport, title: "✈️ King Salman International Airport", desc: "One of the world’s largest airports, enabling massive passenger flow and boosting trade and tourism." },
        { image: expoCorp, title: "🏢 Expo 2030 Riyadh Co.", desc: "PIF‑run entity overseeing $64 b in Expo delivery, creating around 171K jobs before opening." },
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
      {/* العنوان */}
      <h2 className="text-3xl font-bold text-center mb-4">{t.title}</h2>

      {/* الوصف */}
      <p className="text-center text-expo-gold mb-10 max-w-3xl mx-auto text-lg">
        {t.desc}
      </p>

      {/* السلايدر */}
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
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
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

      {/* الأسهم الثابتة */}
      {isArabic ? (
        <>
          <div className="custom-prev fixed right-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
            <ChevronRight
              size={70}
              className={`transition duration-300 ${
                isBeginning
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-black hover:text-expo-gold"
              }`}
            />
          </div>
          <div className="custom-next fixed left-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
            <ChevronLeft
              size={70}
              className={`transition duration-300 ${
                isEnd
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-black hover:text-expo-gold"
              }`}
            />
          </div>
        </>
      ) : (
        <>
          <div className="custom-prev fixed left-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
            <ChevronLeft
              size={70}
              className={`transition duration-300 ${
                isBeginning
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-black hover:text-expo-gold"
              }`}
            />
          </div>
          <div className="custom-next fixed right-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
            <ChevronRight
              size={70}
              className={`transition duration-300 ${
                isEnd
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-black hover:text-expo-gold"
              }`}
            />
          </div>
        </>
      )}
    </section>
  );
};

export default Economy3;
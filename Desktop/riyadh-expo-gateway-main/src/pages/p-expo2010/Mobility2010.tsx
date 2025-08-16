import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css"; 
import "swiper/css/navigation";
import { useLanguage } from "@/context/LanguageContext";

// صور (ضيف صور حقيقية في مجلد assets/2010/mobility)
import metro from "@/assets/2010/metro.jpg";
import maglev from "@/assets/2010/maglev.jpg";
import bus from "@/assets/2010/bus.jpg";
import taxi from "@/assets/2010/taxi.jpg";
import river from "@/assets/2010/river.jpg";
import urban from "@/assets/2010/urban.jpg";
import pattern from "@/assets/patternBg.jpg";

const Mobility2010 = () => {
  const { currentLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const isArabic = currentLang === "ar";

  const content = {
    ar: {
      title: "النقل والمواصلات – إكسبو 2010",
      desc: "تستعرض هذه الصفحة ابتكارات النقل والمواصلات التي قُدمت خلال إكسبو 2010 في شنغهاي، حيث ركزت على المترو، القطارات فائقة السرعة، والنقل المستدام.",
      items: [
        { image: metro, title: "🚄 مترو شنغهاي", desc: "توسعة ضخمة في شبكة مترو شنغهاي لتخدم الملايين من الزوار بخطوط جديدة ومتطورة." },
        { image: maglev, title: "🚅 قطار ماغليف", desc: "أسرع قطار مغناطيسي في العالم آنذاك، يربط مطار بودونغ بوسط المدينة بسرعة 430 كم/س." },
        { image: bus, title: "🚌 حافلات الطاقة النظيفة", desc: "تشغيل حافلات كهربائية وهجينة صديقة للبيئة لنقل الزوار أثناء فعاليات المعرض." },
        { image: taxi, title: "🚖 سيارات الأجرة الكهربائية", desc: "إطلاق سيارات أجرة كهربائية لتقليل الانبعاثات وتعزيز النقل الحضري المستدام." },
        { image: river, title: "🚤 النقل النهري", desc: "تحسين وسائل النقل بالقوارب في نهر هوانغبو لتقليل الازدحام على الطرق." },
        { image: urban, title: "🛴 حلول التنقل الحضري", desc: "تقديم نماذج للدراجات الكهربائية والممرات الذكية وحلول المدن المستقبلية." },
      ],
    },
    en: {
      title: "Mobility – Expo 2010",
      desc: "This page showcases mobility innovations presented at Expo 2010 Shanghai, focusing on metro expansion, high-speed trains, and sustainable transport.",
      items: [
        { image: metro, title: "🚄 Shanghai Metro Expansion", desc: "Massive expansion of the Shanghai Metro network, adding new lines to serve millions of visitors." },
        { image: maglev, title: "🚅 Maglev Train", desc: "The world’s fastest magnetic levitation train, connecting Pudong Airport to downtown at 430 km/h." },
        { image: bus, title: "🚌 Clean Energy Buses", desc: "Deployment of electric and hybrid buses to provide sustainable transport during the Expo." },
        { image: taxi, title: "🚖 Electric Taxis", desc: "Introduction of electric taxis to reduce emissions and improve urban mobility." },
        { image: river, title: "🚤 River Transport", desc: "Upgraded river transport along the Huangpu River to ease traffic congestion." },
        { image: urban, title: "🛴 Urban Mobility Solutions", desc: "Interactive exhibits showcasing e-bikes, smart pedestrian paths, and futuristic parking solutions." },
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
        onSlideChange={swiper=>{setIsBeginning(swiper.isBeginning); setIsEnd(swiper.isEnd);}}
        onAfterInit={swiper=>{setIsBeginning(swiper.isBeginning); setIsEnd(swiper.isEnd);}}
        navigation={{ nextEl:".custom-next", prevEl:".custom-prev" }}
        modules={[Navigation]}
      >
        {t.items.map((item,index)=>(
          <SwiperSlide key={index}>
<Card className="w-full bg-white shadow-lg rounded-xl hover:shadow-[0_0_20px_rgba(201,162,71,0.6)] transition-all duration-300 overflow-hidden">
              <img src={item.image} alt={item.title} className="w-full h-48 object-cover rounded-t-xl" />
              <div className="flex justify-between items-center p-4">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <button onClick={()=>setOpenIndex(openIndex===index?null:index)} className="text-expo-gold hover:scale-110 transition">
                  {openIndex===index?<ChevronUp/>:<ChevronDown/>}
                </button>
              </div>
              <div className={`transition-all duration-500 ease-in-out overflow-hidden ${openIndex===index?"max-h-40":"max-h-0"}`}>
                <div className="bg-black/40 text-white p-4 text-sm leading-relaxed">{item.desc}</div>
              </div>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* الأسهم */}
      {isArabic ? (
        <>
          {/* السابق (يمين) */}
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
          {/* التالي (يسار) */}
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
          {/* السابق (يسار) */}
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
          {/* التالي (يمين) */}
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

export default Mobility2010;
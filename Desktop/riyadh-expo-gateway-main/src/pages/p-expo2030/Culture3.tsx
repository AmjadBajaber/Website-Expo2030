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

// 
import vrMuseum from "@/assets/2030/vrMuseum.jpg";
import digitalArt from "@/assets/2030/digitalArt.jpg";
import aiMusic from "@/assets/2030/aiMusic.jpg";
import virtualHeritage from "@/assets/2030/virtualHeritage.jpg";
import pattern from "@/assets/patternBg.jpg";

const Culture2030 = () => {
  const { currentLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const isArabic = currentLang === "ar";

  const content = {
    ar: {
      title: "الفنون والثقافة – إكسبو 2030",
      desc: "تستعرض هذه الصفحة مشاريع إبداعية في مجال الفنون والثقافة ضمن إكسبو 2030 بالرياض، حيث يمتزج التراث بالإبداع الحديث والتكنولوجيا.",
      items: [
        {
          image: vrMuseum,
          title: "🏛️ المتاحف الغامرة بالواقع الافتراضي",
          desc: "تجربة غامرة لزيارة متاحف افتراضية تعرض التراث والثقافة السعودية والعالمية باستخدام تقنيات VR.",
        },
        {
          image: digitalArt,
          title: "🎨 منصات الفن الرقمي",
          desc: "معارض رقمية حديثة للفنون والـNFTs تسمح للفنانين بعرض أعمالهم للعالم وربط الإبداع بالتكنولوجيا.",
        },
        {
          image: aiMusic,
          title: "🎼 الموسيقى التفاعلية بالذكاء الاصطناعي",
          desc: "حفلات موسيقية يشارك الذكاء الاصطناعي في تأليفها وعزفها بالتعاون مع الفنانين لإبراز المستقبل الإبداعي.",
        },
        {
          image: virtualHeritage,
          title: "🏰 التراث المعماري الافتراضي",
          desc: "إعادة بناء المدن التاريخية افتراضيًا باستخدام AR/VR ليعيش الزائر تجربة واقعية مع ثقافات قديمة.",
        },
      ],
    },
    en: {
      title: "Arts & Culture – Expo 2030",
      desc: "This page showcases innovative projects in Arts & Culture at Expo 2030 Riyadh, merging heritage, creativity, and modern technology.",
      items: [
        {
          image: vrMuseum,
          title: "🏛️ Immersive VR Museums",
          desc: "Virtual museums that showcase Saudi and global heritage using cutting‑edge virtual reality technology.",
        },
        {
          image: digitalArt,
          title: "🎨 Digital Art Platforms",
          desc: "Modern art exhibitions featuring NFTs and digital creativity, connecting artists with global audiences.",
        },
        {
          image: aiMusic,
          title: "🎼 AI Interactive Music",
          desc: "Live performances co‑created with AI, blending human creativity and machine intelligence in music.",
        },
        {
          image: virtualHeritage,
          title: "🏰 Virtual Architectural Heritage",
          desc: "Reconstructed historical cities and cultures using AR/VR, allowing visitors to walk through immersive heritage sites.",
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

      {/* الأسهم الثابتة */}
           {isArabic ? (
             <>
               <div className="custom-prev fixed right-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
                 <ChevronRight
                   size={70}
                   className={`font-extrabold transition duration-300 ${
                     isBeginning
                       ? "text-gray-400 cursor-not-allowed"
                       : "text-black hover:text-expo-gold hover:drop-shadow-[0_0_15px_rgba(201,162,71,0.9)]"
                   }`}
                 />
               </div>
               <div className="custom-next fixed left-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
                 <ChevronLeft
                   size={70}
                   className={`font-extrabold transition duration-300 ${
                     isEnd
                       ? "text-gray-400 cursor-not-allowed"
                       : "text-black hover:text-expo-gold hover:drop-shadow-[0_0_15px_rgba(201,162,71,0.9)]"
                   }`}
                 />
               </div>
             </>
           ) : (
             <>
               <div className="custom-prev fixed left-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
                 <ChevronLeft
                   size={70}
                   className={`font-extrabold transition duration-300 ${
                     isBeginning
                       ? "text-gray-400 cursor-not-allowed"
                       : "text-black hover:text-expo-gold hover:drop-shadow-[0_0_15px_rgba(201,162,71,0.9)]"
                   }`}
                 />
               </div>
               <div className="custom-next fixed right-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
                 <ChevronRight
                   size={70}
                   className={`font-extrabold transition duration-300 ${
                     isEnd
                       ? "text-gray-400 cursor-not-allowed"
                       : "text-black hover:text-expo-gold hover:drop-shadow-[0_0_15px_rgba(201,162,71,0.9)]"
                   }`}
                 />
               </div>
             </>
      )}
    </section>
  );
};

export default Culture2030;
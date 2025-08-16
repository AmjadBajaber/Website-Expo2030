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
import expo2000 from "@/assets/expo2000.jpg";
import i2 from "@/assets/6.jpg";
import i3 from "@/assets/5.jpg";
import i4 from "@/assets/7.jpg";
import background from "@/assets/background.jpg";
import pattern from "@/assets/patternBg.jpg"; // خلفية الباترن كصورة

const Culture = () => {
  const { currentLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const isArabic = currentLang === "ar";

  const content = {
    ar: {
      title: "الثقافة و التراث",
      desc: "هذه الصفحة تحتوي على نماذج عُرضت في مجال الثقافة والتراث ضمن إكسبو 2000، حيث قُدمت أعمال معمارية وفنية تعكس الهوية الوطنية والابتكار الثقافي للدول المشاركة.",
      items: [
        {
          image: i2,
          title: "🌿 الهوية الزراعية الهولندية",
          desc: "ضم الجناح مناظر طبيعية زراعية، مثل زهور التوليب والمزارع، كتمثيل لحياة الريف الهولندي وتراثه الزراعي.",
        },
        {
          image: i4,
          title: "🌀 الابتكار المعماري البيئي",
          desc: "جعل الجناح الطبيعة “صناعية” عبر التصميم المعماري الرأسّي، مما جعله رمزًا للاستدامة المعمارية المستقبلية.",
        },
        {
          image: i3,
          title: "المناظر الستة المكدسة",
          desc: "اعتمد جناح هولندا على فكرة 6 مناظر طبيعية رأسية تمثل الغابة والكثبان والتلال والمزارع والمياه والمدينة، ليُظهر كيف يمكن خلق المساحة بالعمارة الرأسية.",
        },
        {
          image: expo2000,
          title: "♻️ إعادة التدوير وإعادة الاستخدام",
          desc: "بعد انتهاء المعرض، أصبح الجناح رمزًا لفكرة التراث المستدام وإعادة استخدام المباني المؤقتة.",
        },
      ],
    },
    en: {
      title: "Culture and Heritage",
      desc: "This page showcases models presented in Culture & Heritage at Expo 2000, featuring architectural and artistic works reflecting national identity and cultural innovation.",
      items: [
        {
          image: i2,
          title: "🌿 Dutch Agricultural Identity",
          desc: "The pavilion included agricultural scenes—fields of tulips and rural landscape—symbolizing Dutch heritage and its strong agrarian tradition.",
        },
        {
          image: i4,
          title: "🌀 Ecological Architectural Innovation",
          desc: "By vertically constructing ‘artificial’ nature, the pavilion became an icon of sustainable architectural innovation and modern eco‑design.",
        },
        {
          image: i3,
          title: "Stacked Landscapes",
          desc: "The pavilion featured six vertically stacked Dutch landscapes—forest, dunes, hills, farms, water, and city—demonstrating vertical space creation.",
        },
        {
          image: expo2000,
          title: "♻️ Recycling & Reuse",
          desc: "After the Expo, the pavilion became a symbol of sustainable heritage and the reuse of temporary architecture.",
        },
      ],
    },
  };

  const t = content[currentLang];

  return (
    <section className="py-20 min-h-screen relative bg-[#fdf6ec]"> 
      
      {/* ✅ طبقة الباترن المتحرك باستخدام <img> */}
      <div className="fixed inset-0 opacity-30 animate-pan bg-repeat z-0 pointer-events-none">
        <img
          src={pattern}
          alt="pattern"
          className="w-full h-full object-cover"
          style={{ opacity: 0.5 }}
        />
      </div>

      {/* ✅ المحتوى */}
      <div className="relative z-10 text-center">
        <h2 className="text-3xl font-bold mb-4 text-black">{t.title}</h2>
        <p className="text-expo-black  mb-10 max-w-3xl mx-auto text-lg">{t.desc}</p>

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
                <img src={item.image} alt={item.title} className="w-full h-48 object-cover rounded-t-xl" />
                <div className="flex justify-between items-center p-4">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <button onClick={() => setOpenIndex(openIndex === index ? null : index)} className="text-expo-gold hover:scale-110 transition">
                    {openIndex === index ? <ChevronUp /> : <ChevronDown />}
                  </button>
                </div>
                <div className={`transition-all duration-500 ease-in-out overflow-hidden ${openIndex === index ? "max-h-40" : "max-h-0"}`}>
                  <div className="bg-black/40 text-white p-4 text-sm leading-relaxed">
                    {item.desc}
                  </div>
                </div>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* الأسهم حسب اللغة */}
        {isArabic ? (
          <>
            <div className="custom-prev fixed right-4 top-[55%] transform -translate-y-1/2 cursor-pointer z-10">
              <ChevronRight size={40} className={`transition duration-300 ${isBeginning ? "text-gray-400 cursor-not-allowed" : "text-black hover:text-expo-gold"}`} />
            </div>
            <div className="custom-next fixed left-4 top-[55%] transform -translate-y-1/2 cursor-pointer z-10">
              <ChevronLeft size={40} className={`transition duration-300 ${isEnd ? "text-gray-400 cursor-not-allowed" : "text-black hover:text-expo-gold"}`} />
            </div>
          </>
        ) : (
          <>
            <div className="custom-prev fixed left-6 top-[55%] -translate-y-1/2 cursor-pointer z-50">
              <ChevronLeft size={70} className={`transition duration-300 ${isBeginning ? "text-gray-400 cursor-not-allowed" : "text-black hover:text-expo-gold"}`} />
            </div>
            <div className="custom-next fixed right-6 top-[55%] -translate-y-1/2 cursor-pointer z-50">
              <ChevronRight size={70} className={`transition duration-300 ${isEnd ? "text-gray-400 cursor-not-allowed" : "text-black hover:text-expo-gold"}`} />
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Culture;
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
import Bavaria from "@/assets/Bavaria.jpg";
import Erlasee from "@/assets/Erlasee.jpg";
import paper from "@/assets/paper.jpg";
import Netherlands from "@/assets/Netherlands.jpg";
import background from "@/assets/background.jpg"; 
import pattern from "@/assets/patternBg.jpg";

const Sustainability = () => {
  const { currentLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const isArabic = currentLang === "ar";

  const content = {
    ar: {
      title: "الاستدامة والبيئة",
      desc: "هذه الصفحة تحتوي على نماذج عُرضت في مجال الاستدامة والبيئة ضمن إكسبو 2000، حيث برزت ابتكارات في الطاقة المتجددة، وإعادة التدوير، والعمارة الصديقة للبيئة التي تعكس التوجه نحو مستقبل أخضر.",
      items: [
        {
          image: Bavaria,
          title: "حديقة لاوينجن للطاقة – بافاريا",
          desc: "إحدى أبرز محطات الطاقة الشمسية في ألمانيا، أُنشئت عام 2010 بطاقة 25.7 ميغاواط وبأكثر من 300,000 لوح شمسي. توفر الكهرباء لنحو 7,500 منزل سنويًا وتقلل أكثر من 14,000 طن من انبعاثات CO₂.",
        },
        {
          image: Erlasee,
          title: "محطة إيرلازي للطاقة الشمسية – بافاريا",
          desc: "أُنشئت عام 2006 بسعة 11.4 ميغاواط. تمتد على مساحة 77 هكتارًا وتنتج نحو 14 جيجاواط/ساعة سنويًا باستخدام نظام التتبع المزدوج الذي يزيد الإنتاج بنسبة 30%.",
        },
        {
          image: paper,
          title: "أنابيب الورق – اليابان",
          desc: "صُمم من قِبل المهندس شيغيرو بان باستخدام أنابيب ورقية قابلة لإعادة التدوير. مبنى مؤقت بالكامل يمكن تفكيكه وإعادة تدويره بعد المعرض.",
        },
        {
          image: Netherlands,
          title: "جناح هولندا",
          desc: "مبنى متعدد الطوابق يمثل أنظمة بيئية مختلفة: الغابة، الكثبان، الزراعة، والمياه. جسّد فكرة دمج الطبيعة مع المدن ضمن مساحة محدودة.",
        },
      ],
    },
    en: {
      title: "Sustainability & Environment",
      desc: "This page highlights models presented in Sustainability & Environment at Expo 2000, showcasing renewable energy, recycling, and eco‑friendly architecture that reflected a global shift towards a greener future.",
      items: [
        {
          image: Bavaria,
          title: "Lauingen Energy Park – Bavaria",
          desc: "One of Germany’s most prominent solar plants, launched in 2010 with a capacity of 25.7 MW and 300,000+ panels. It powers 7,500 homes annually and reduces 14,000 tons of CO₂.",
        },
        {
          image: Erlasee,
          title: "Erlasee Solar Park – Bavaria",
          desc: "Built in 2006, capacity of 11.4 MW across 77 hectares. Produces 14 GWh annually using dual‑axis tracking boosting output by 30%.",
        },
        {
          image: paper,
          title: "Japan Pavilion – Paper Tubes",
          desc: "Designed by Shigeru Ban using recyclable paper tubes. Fully temporary architecture dismantled and recycled after Expo.",
        },
        {
          image: Netherlands,
          title: "Netherlands Pavilion",
          desc: "A multi‑level building with stacked ecosystems: forest, dunes, farming, and water. Became an icon of sustainable architecture.",
        },
      ],
    },
  };

  const t = content[currentLang];

  return (
    <section
      className="py-20 min-h-screen relative bg-[#fdf6ec]" // خلفية بيج
      dir={isArabic ? "rtl" : "ltr"}
    >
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
            <Card className="w-full bg-white shadow-lg rounded-xl hover:shadow-[0_0_25px_rgba(201,162,71,0.7)] transition-all duration-300 overflow-hidden">
              {/* الصورة */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover rounded-t-xl"
              />

              {/* العنوان + السهم */}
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

              {/* الوصف الشفاف */}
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
               {/* السابق (يمين بالعربي) */}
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
               {/* التالي (يسار بالعربي) */}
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
              className={`transition duration-300 ${
                isBeginning
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-black hover:text-expo-gold hover:drop-shadow-[0_0_20px_rgba(201,162,71,1)]"
              }`}
            />
          </div>
          <div className="custom-next fixed right-6 top-[60%] -translate-y-1/2 cursor-pointer z-50">
            <ChevronRight
              size={70}
              className={`transition duration-300 ${
                isEnd
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-black hover:text-expo-gold hover:drop-shadow-[0_0_20px_rgba(201,162,71,1)]"
              }`}
            />
          </div>
        </>
      )}
    </section>
  );
};

export default Sustainability;

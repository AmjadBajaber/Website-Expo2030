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

// صور (تقدر تبدلها بصور محفوظة عندك داخل /assets)
import smartCities from "@/assets/2030/smartCities.jpg";
import ethicalAI from "@/assets/2030/ethicalAI.jpg";
import hyperloop from "@/assets/2030/hyperloop.jpg";
import digitalTwin from "@/assets/2030/digitalTwin.jpg";
import healthRobots from "@/assets/2030/healthRobots.jpg";
import pattern from "@/assets/patternBg.jpg";

const Technology3 = () => {
  const { currentLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const isArabic = currentLang === "ar";

  const content = {
    ar: {
      title: "التقنية والابتكار – إكسبو 2030",
      desc: "هذه الصفحة تستعرض مشاريع مستقبلية في مجال التقنية والابتكار ستعرض ضمن إكسبو 2030 بالرياض، حيث تدمج بين الذكاء الاصطناعي، المدن الذكية، المواصلات المتقدمة، والابتكارات الصحية.",
      items: [
        {
          image: smartCities,
          title: "🏙️ المدن الذكية المتصلة",
          desc: "أنظمة متكاملة تعتمد على إنترنت الأشياء لإدارة المرور والطاقة والنفايات بكفاءة، مما يعزز جودة الحياة في الرياض ويجعلها مدينة ذكية عالمية.",
        },
        {
          image: ethicalAI,
          title: "🤝 الذكاء الاصطناعي الأخلاقي",
          desc: "منصات ذكاء اصطناعي توازن بين الابتكار وخصوصية الأفراد، وتهدف إلى تعزيز الشفافية والاستدامة في القرارات التقنية.",
        },
        {
          image: hyperloop,
          title: "🚄 المواصلات الفائقة – Hyperloop",
          desc: "مشروع يربط الرياض بمدن المملكة ودول المنطقة عبر كبسولات فائقة السرعة تسير في أنابيب مفرغة، لتقليل زمن الرحلات بشكل جذري.",
        },
        {
          image: digitalTwin,
          title: "🌐 التوأم الرقمي",
          desc: "محاكاة المدن والمباني رقمياً باستخدام نماذج ثلاثية الأبعاد تساعد في اتخاذ قرارات أكثر ذكاء لإدارة المدن والطاقة والنقل.",
        },
        {
          image: healthRobots,
          title: "🤖 روبوتات الرعاية الصحية",
          desc: "مساعدون طبيون مدعومون بالذكاء الاصطناعي يساعدون في التشخيص والعلاج، بما في ذلك عمليات جراحية دقيقة وزراعة أعضاء باستخدام الروبوت.",
        },
      ],
    },
    en: {
      title: "Technology & Innovation – Expo 2030",
      desc: "This page highlights futuristic projects in Technology & Innovation at Expo 2030 Riyadh, showcasing AI, smart cities, advanced transportation, digital twins, and healthcare robotics.",
      items: [
        {
          image: smartCities,
          title: "🏙️ Smart Connected Cities",
          desc: "IoT-powered systems to manage traffic, energy, and waste efficiently, transforming Riyadh into a global smart city.",
        },
        {
          image: ethicalAI,
          title: "🤝 Ethical AI",
          desc: "AI platforms designed with human-centered principles, ensuring transparency, privacy, and sustainability in technological decisions.",
        },
        {
          image: hyperloop,
          title: "🚄 Hyperloop Transportation",
          desc: "High-speed pods traveling in vacuum tubes to connect Riyadh with regional cities, cutting travel times dramatically.",
        },
        {
          image: digitalTwin,
          title: "🌐 Digital Twin",
          desc: "3D simulations of cities and buildings for smarter decision-making in traffic, energy, and urban management.",
        },
        {
          image: healthRobots,
          title: "🤖 Healthcare Robotics",
          desc: "AI-driven medical robots assisting in diagnostics, remote care, and advanced surgeries such as organ transplants.",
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

export default Technology3;
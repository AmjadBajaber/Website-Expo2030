import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css"; 
import "swiper/css/navigation";
import { useLanguage } from "@/context/LanguageContext";

import healthCity from "@/assets/2030/healthCity.jpg";
import personalized from "@/assets/2030/personalized.jpg";
import vrTherapy from "@/assets/2030/vrTherapy.jpg";
import homeRobots from "@/assets/2030/homeRobots.jpg";
import preventive from "@/assets/2030/preventive.jpg";
import pattern from "@/assets/patternBg.jpg";

const Health3 = () => {
  const { currentLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const isArabic = currentLang === "ar";

  const content = {
    ar: {
      title: "الصحة وجودة الحياة – إكسبو 2030",
      desc: "تعرض هذه الصفحة مشاريع مستقبلية في مجال الصحة وجودة الحياة بالرياض، من المدن الطبية الذكية إلى الرعاية المنزلية والطب الشخصي.",
      items: [
        { image: healthCity, title: "🏥 مدينة طبية ذكية", desc: "مراكز ومستشفيات متصلة بالذكاء الاصطناعي وإنترنت الأشياء لإدارة المرضى وتشخيص الحالات عن بُعد بكفاءة عالية." },
        { image: personalized, title: "🧬 الطب الشخصي", desc: "مشروع يعتمد على تحليل الجينات والبيانات الحيوية لتخصيص العلاج لكل فرد بشكل دقيق." },
        { image: vrTherapy, title: "🎮 العلاج بالواقع الافتراضي", desc: "مراكز علاجية تستخدم VR لإعادة التأهيل العصبي وعلاج الاكتئاب والقلق بطريقة مبتكرة." },
        { image: homeRobots, title: "🤖 روبوتات الرعاية المنزلية", desc: "روبوتات ذكية لمساعدة كبار السن وذوي الاحتياجات الخاصة مع مراقبة مؤشراتهم الصحية." },
        { image: preventive, title: "🩺 مراكز الصحة الوقائية", desc: "محطات فحص مبكر تعتمد على الذكاء الاصطناعي لاكتشاف الأمراض قبل ظهور الأعراض." },
      ],
    },
    en: {
      title: "Health & Quality of Life – Expo 2030",
      desc: "This page showcases futuristic healthcare projects at Expo 2030 Riyadh, from smart medical cities to personalized medicine and home-care robots.",
      items: [
        { image: healthCity, title: "🏥 Smart Health City", desc: "IoT-powered hospitals and AI-based management for remote diagnosis and patient monitoring." },
        { image: personalized, title: "🧬 Personalized Medicine", desc: "Using genomics and bio-data to create customized treatment plans tailored to each individual." },
        { image: vrTherapy, title: "🎮 VR Health Therapy", desc: "Therapy hubs using virtual reality for neurological rehab, anxiety, and depression treatment." },
        { image: homeRobots, title: "🤖 Home Care Robots", desc: "AI-driven robots supporting elderly and disabled people with daily tasks and health tracking." },
        { image: preventive, title: "🩺 Preventive Health Hubs", desc: "Early screening hubs powered by AI to detect diseases before symptoms appear." },
      ],
    },
  };

  const t = content[currentLang];

  return (
    <section className="py-20 min-h-screen relative bg-[#fdf6ec]" dir={isArabic ? "rtl" : "ltr"}>
      <h2 className="text-3xl font-bold text-center mb-4">{t.title}</h2>
      <p className="text-center text-expo-gold mb-10 max-w-3xl mx-auto text-lg">{t.desc}</p>
 {/* ✅ طبقة الباترن المتحرك باستخدام <img> */}
      <div className="fixed inset-0 opacity-30 animate-pan bg-repeat z-0 pointer-events-none">
        <img
          src={pattern}
          alt="pattern"
          className="w-full h-full object-cover"
          style={{ opacity: 0.5 }}
        />
      </div>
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

export default Health3;

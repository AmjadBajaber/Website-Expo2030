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
import i1 from "@/assets/1.jpg";
import i2 from "@/assets/2.jpg";
import i3 from "@/assets/3.jpg";
import i4 from "@/assets/4.jpg";
import pattern from "@/assets/patternBg.jpg";

const Technology = () => {
  const { currentLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const isArabic = currentLang === "ar";

  const content = {
    ar: {
      title: "التقنية و الابتكار",
      desc: "هذه الصفحة تحتوي على نماذج عُرضت في مجال التقنية والابتكار ضمن إكسبو 2000، حيث أظهرت أحدث الحلول الرقمية والابتكارات التي شكّلت ملامح المستقبل.",
      items: [
        {
          image: i1,
          title: "جناح الاتحاد الأوروبي",
          desc: "قدّم تجربة تفاعلية حيث تنقّل الزوار عبر Euro time‑shuttle على شكل عملة معدنية. كما وفّر Cyber Islands منصات رقمية لعرض السياسات الأوروبية والتكامل القاري.",
        },
        {
          image: i3,
          title: "الإنترنت عبر الأقمار الصناعية – جناح ألمانيا",
          desc: "قدّم تجربة فريدة عبر بث مباشر للمعلومات الرقمية باستخدام تقنيات الأقمار الصناعية والشبكات اللاسلكية. أتاح للزوّار استكشاف المعرفة والتفاعل مع المحتوى الرقمي المستقبلي.",
        },
        {
          image: i2,
          title: "قاعة مستقبل الصحة – تقنيات التشخيص الطبي",
          desc: "عرضت ابتكارات مثل الكاميرات القابلة للابتلاع للتشخيص، وأنظمة التصوير الطبي التفاعلية. كما قدّمت تجارب واقع افتراضي للذكاء الاصطناعي والطب عن بُعد.",
        },
        {
          image: i4,
          title: "الذكاء الاصطناعي والطب عن بُعد",
          desc: "قدّم المشروع تجارب تفاعلية توضّح كيف يمكن للذكاء الاصطناعي أن يساعد الأطباء في التشخيص، بالإضافة إلى أنظمة اتصال تمكّن المرضى من التواصل مع الأطباء عن بُعد. كما استُعرضت نماذج أولية لأجهزة تشخيص مستقبلية ذكية.",
        },
      ],
    },
    en: {
      title: "Technology & Innovation",
      desc: "This page showcases models presented in Technology & Innovation at Expo 2000, highlighting pioneering digital solutions and innovations that shaped the future.",
      items: [
        {
          image: i1,
          title: "European Union Pavilion – Cyber Islands & Euro Time Shuttle",
          desc: "The EU Pavilion featured the coin‑shaped Euro time‑shuttle for a futuristic journey, while Cyber Islands provided digital platforms to showcase EU policies and integration.",
        },
        {
          image: i3,
          title: "Satellite Internet – German Pavilion",
          desc: "The German Pavilion showcased live digital broadcasting using satellite internet and wireless networks. Visitors explored knowledge interactively, experiencing the future of instant communication.",
        },
        {
          image: i2,
          title: "Future of Health Pavilion – Medical Diagnostics",
          desc: "Displayed innovations such as swallowable capsule cameras and interactive imaging. Visitors experienced VR demonstrations of AI in healthcare and telemedicine solutions.",
        },
        {
          image: i4,
          title: "AI & Telemedicine",
          desc: "The pavilion showcased interactive experiences of AI in diagnostics and telemedicine, enabling remote doctor-patient communication. Prototype devices for future medical diagnostics were also presented to improve speed and accuracy.",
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

      {/* الوصف العام */}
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

              {/* الوصف بخلفية شفافة أسفل الكارد */}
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
          {/* السابق (يسار بالإنجليزي) */}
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
          {/* التالي (يمين بالإنجليزي) */}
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

export default Technology;
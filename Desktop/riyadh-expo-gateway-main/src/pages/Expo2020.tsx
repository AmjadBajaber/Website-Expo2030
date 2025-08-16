import React from "react";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext";
import { Link } from "react-router-dom";
import expo2020 from "@/assets/expo2020.jpg"; 

const Expo2020 = () => {
  const { currentLang } = useLanguage();

  const content = {
    ar: {
      title: "إكسبو 2020",
      subtitle: "دبي – الإمارات العربية المتحدة",
      description1:
        "استضافت دبي إكسبو 2020 ليكون منصة عالمية لعرض أحدث الحلول في الابتكار، الاستدامة، والتنقل.",
      theme: "تحت شعار: تواصل العقول وصنع المستقبل",

      topics: [
        { label: "الفرص", link: "/Opportunity2020" },
        { label: "التنقل", link: "/Mobility2020" },
        { label: "الاستدامة", link: "/Sustainability2020" },
        { label: "الابتكار", link: "/Innovation2020" },
      ],
    },
    en: {
      title: "Expo 2020",
      subtitle: "Dubai – United Arab Emirates",
      description1:
        "Dubai hosted Expo 2020 as a global platform to showcase innovation, sustainability, and mobility solutions.",
      theme: "Under the theme: Connecting Minds, Creating the Future",
      
      topics: [
        { label: "Opportunity", link: "/opportunity2020" },
        { label: "Mobility", link: "/mobility2020" },
        { label: "Sustainability", link: "/sustainability2020" },
        { label: "Innovation", link: "/innovation2020" },
      ],
    },
  };

  const t = content[currentLang];

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center text-white" dir={currentLang === "ar" ? "rtl" : "ltr"}>
      
     {/* الخلفية */}
      <div className="absolute inset-0">
        <img
          src={expo2020}
          alt="Expo 2020"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      <div className="absolute inset-0 bg-black/40"></div>

      {/* المحتوى */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-5xl md:text-6xl font-bold mb-2">{t.title}</h1>
        <h2 className="text-2xl md:text-3xl text-expo-gold mb-8">{t.subtitle}</h2>
        <p className="text-lg md:text-xl mb-6 leading-relaxed">{t.description1}</p>
        <h2 className="text-2xl md:text-3xl text-expo-gold mb-6">{t.theme}</h2>


        {/* الكروت */}
        <div className="flex flex-wrap justify-center gap-6">
          {t.topics.map((topic, index) => (
            <Link key={index} to={topic.link}>
              <Card className="w-64 h-28 flex items-center justify-center 
                text-lg font-semibold text-expo-dark bg-white shadow-lg 
                transform transition-all duration-300 
                hover:-translate-y-2 hover:shadow-[0_4px_20px_rgba(201,162,71,0.8)] cursor-pointer">
                {topic.label}
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expo2020;
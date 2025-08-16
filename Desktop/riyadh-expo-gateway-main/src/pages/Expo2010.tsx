import React from "react";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext"; 
import expo2010 from "@/assets/expo2010.jpg"; 
import { Link } from "react-router-dom";

const Expo2010 = () => {
  const { currentLang } = useLanguage();

  const content = {
    ar: {
      title: "إكسبو 2010",
      subtitle: "شنغهاي – الصين",
      description1:
        "انعقد إكسبو 2010 في مدينة شنغهاي الصينية من 1 مايو إلى 31 أكتوبر 2010، وكان أكبر معرض في التاريخ من حيث عدد المشاركين والزوار.",
      theme: "تحت شعار: مدينة أفضل – حياة أفضل",
      description2:
        "ركز إكسبو 2010 على قضايا المدن المستقبلية، بما في ذلك الاستدامة، التنقل الحضري، والابتكار الحضري.",
      topics: [
        { label: " المدن المستدامة", link: "/Sustainable2010" },
        { label: " التنقل الحضري", link: "/Mobility2010" },
        { label: " الابتكار الحضري", link: "/Innovation2010" },
        
      ],
    },
    en: {
      title: "Expo 2010",
      subtitle: "Shanghai – China",
      description1:
        "Expo 2010 was held in Shanghai, China from May 1 to October 31, 2010, and became the largest World Expo in history in terms of participation and visitors.",
      theme: "Under the theme: Better City, Better Life",
      description2:
        "Expo 2010 focused on the challenges and opportunities of future cities, including sustainability, urban mobility, and urban innovation.",
      topics: [
        { label: " Sustainable Cities", link: "/Sustainable2010" },
        { label: " Urban Mobility", link: "/Mobility2010" },
        { label: " Urban Innovation", link: "/Innovation2010" },
      ],
    },
  };

  const t = content[currentLang];

  return (
    <section
      className="relative min-h-screen flex items-center justify-center text-center font-arabic"
      dir={currentLang === "ar" ? "rtl" : "ltr"}
    >
      {/* الخلفية */}
      <div className="absolute inset-0">
        <img
          src={expo2010}
          alt="Expo 2010"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* المحتوى */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 text-white">
        <h1 className="text-5xl md:text-6xl font-bold mb-2">{t.title}</h1>
        <h2 className="text-2xl md:text-3xl text-expo-gold mb-8">
          {t.subtitle}
        </h2>

        <p className="text-lg md:text-xl mb-6 leading-relaxed max-w-4xl mx-auto">
          {t.description1}
        </p>
        <h2 className="text-2xl md:text-3xl text-expo-gold mb-6">{t.theme}</h2>
        <p className="text-lg md:text-xl mb-12 leading-relaxed max-w-4xl mx-auto">
          {t.description2}
        </p>

        {/* البطاقات */}
        <div className="flex flex-wrap justify-center gap-6">
          {t.topics.map((topic, index) => (
            <Link key={index} to={topic.link}>
              <Card
                className="w-64 h-28 flex items-center justify-center 
                text-lg font-semibold text-expo-dark bg-white shadow-lg 
                transform transition-all duration-300 
                hover:-translate-y-2 hover:shadow-[0_4px_20px_rgba(201,162,71,0.8)] cursor-pointer"
              >
                {topic.label}
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expo2010;
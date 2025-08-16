import React from "react";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext"; 
import expo2030 from "@/assets/expo2030.jpg"; 
import { Link } from "react-router-dom";

const Expo2030 = () => {
  const { currentLang } = useLanguage();

  const content = {
    ar: {
      title: "إكسبو 2030",
      subtitle: "الرياض – المملكة العربية السعودية",
      description1:
        "سيُقام إكسبو 2030 في مدينة الرياض، ليكون منصة عالمية تجمع الابتكار والثقافة والاستدامة في قلب المملكة.",
      theme: "تحت شعار: حقبة التغيير – معًا من أجل غدٍ مشرق",
      description2:
        "يمثل إكسبو 2030 رؤية المملكة نحو المستقبل من خلال التركيز على التكنولوجيا، الصحة، البيئة، الثقافة، التعليم، والاقتصاد، بما يتماشى مع رؤية السعودية 2030.",
      highlight:
        "هذه الصفحة تحتوي على نظرة شاملة حول المجالات التي سيغطيها إكسبو 2030، من التقنية إلى التعليم، بما يعكس دور المملكة في قيادة التغيير العالمي.",
      topics: [
        { label: " التقنية والابتكار", link: "/technology3" },
        { label: " الفنون والثقافة", link: "/culture3" },
        { label: " الاقتصاد والأعمال", link: "/Economy3" },
        { label: " الصحة وجودة الحياة", link: "/Health3" },
        { label: " الاستدامة والبيئة", link: "/sustainability3" },
        { label: " التعليم و المعرفة", link: "/education3" },
      ],
    },
    en: {
      title: "Expo 2030",
      subtitle: "Riyadh – Saudi Arabia",
      description1:
        "Expo 2030 will be hosted in Riyadh, serving as a global hub that unites innovation, culture, and sustainability in the heart of the Kingdom.",
      theme: "Under the theme: The Era of Change – Together for a Bright Tomorrow",
      description2:
        "Expo 2030 represents Saudi Arabia’s vision for the future by focusing on technology, health, environment, culture, education, and business, in alignment with Saudi Vision 2030.",
      highlight:
        "This page provides an overview of the main themes of Expo 2030, from technology to education, reflecting the Kingdom’s leadership in driving global change.",
      topics: [
        { label: " Technology & Innovation", link: "/technology3" },
        { label: " Arts & Culture", link: "/culture3" },
        { label: " Economy & Business", link: "/Economy3" },
        { label: " Health & Quality of Life", link: "/Health3" },
        { label: " Sustainability & Environment", link: "/sustainability3" },
        { label: " Education & Knowledge", link: "/education3" },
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
          src={expo2030}
          alt="Expo 2030"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* المحتوى */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 text-white">
        <h1 className="text-5xl md:text-6xl font-bold mb-2">{t.title}</h1>
        <h2 className="text-2xl md:text-3xl text-expo-gold mb-6">
          {t.subtitle}
        </h2>

        {/* الوصف العام المضاف */}
        <p className="text-center text-expo-gold mb-8 max-w-3xl mx-auto text-lg">
          {t.highlight}
        </p>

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

export default Expo2030;
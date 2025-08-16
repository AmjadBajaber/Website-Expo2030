import React from "react";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext";
import opportunity from "@/assets/2020/opportunity.mp4";

const Opportunity2020 = () => {
  const { currentLang } = useLanguage();

  const content = {
    ar: {
      title: "جناح الفرص – إكسبو 2020",
      desc: "يُبرز جناح الفرص قدرة الأفراد على إحداث تغيير إيجابي في العالم عبر خطوات صغيرة تتجمع لتشكل تأثيرًا عالميًا.",
      topics: ["التمكين المجتمعي", "قصص ملهمة", "مستقبل الفرص"],
    },
    en: {
      title: "Opportunity Pavilion – Expo 2020",
      desc: "The Opportunity Pavilion highlights how individual actions can create a global impact, inspiring visitors to shape a better future.",
      topics: ["Community Empowerment", "Inspiring Stories", "Future of Opportunities"],
    },
  };

  const t = content[currentLang];

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center text-white" dir={currentLang === "ar" ? "rtl" : "ltr"}>
       {/* 🎥 الفيديو */}
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src={opportunity} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-expo-gold mb-6">{t.title}</h1>
        <p className="text-lg md:text-xl mb-10">{t.desc}</p>


        <div className="flex flex-wrap justify-center gap-6">
          {t.topics.map((topic, index) => (
            <Card key={index} className="w-64 h-28 flex items-center justify-center text-lg font-semibold text-expo-dark bg-white shadow-lg hover:-translate-y-2 hover:shadow-[0_4px_20px_rgba(201,162,71,0.8)] cursor-pointer transition">
              {topic}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Opportunity2020;

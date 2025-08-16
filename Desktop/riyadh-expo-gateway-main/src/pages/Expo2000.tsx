import React from "react";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext"; // ✅ جلب اللغة من الكونتكست
import expo2000 from "@/assets/expo2000.jpg";
import { Link } from "react-router-dom";

const Expo2000 = () => {
  const { currentLang } = useLanguage(); // ✅ اللغة من الكونتكست

  const content = {
    ar: {
      title: "إكسبو 2000",
      subtitle: "هانوفر – ألمانيا",
      description1:
        "انعقد خلال الفترة من 1 يونيو إلى 31 أكتوبر 2000، وكان حدثًا عالميًا استثنائيًا.",
      theme: "تحت شعار: الإنسان – الطبيعة – التكنولوجيا",
      description2:
        "ركز إكسبو 2000 على إبراز دور التعاون الدولي في مواجهة التحديات البيئية والاجتماعية، وتعزيز الحوار بين الشعوب من أجل مستقبل أكثر استدامة.",
      topics: [
        { label: "التقنية والابتكار", link: "/technology" },
        { label: "الاستدامة والبيئة", link: "/sustainability" },
        { label: "الثقافة و التراث", link: "/health" }, // ✅ أضفنا الرابط هنا
      ],
    },
    en: {
      title: "Expo 2000",
      subtitle: "Hanover – Germany",
      description1:
        "Held from June 1 to October 31, 2000, Expo 2000 was a remarkable global event.",
      theme: 'Under the theme: "Humankind – Nature – Technology"',
      description2:
        "Expo 2000 emphasized the importance of international cooperation to address environmental and social challenges, fostering dialogue among nations for a more sustainable future.",
      topics: [
        { label: "Technology & Innovation", link: "/technology" },
        { label: "Sustainability & Environment", link: "/sustainability" },
        { label: "Culture and Heritage", link: "/health" }, 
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
          src={expo2000}
          alt="Expo 2000"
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
          {t.topics.map((topic, index) =>
            topic.link ? (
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
            ) : (
              <Card
                key={index}
                className="p-6 text-lg font-semibold text-expo-dark bg-white shadow-lg 
                transform transition-all duration-300 w-64 
                hover:-translate-y-2 hover:shadow-[0_4px_20px_rgba(201,162,71,0.8)] cursor-pointer"
              >
                {topic.label}
              </Card>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Expo2000;
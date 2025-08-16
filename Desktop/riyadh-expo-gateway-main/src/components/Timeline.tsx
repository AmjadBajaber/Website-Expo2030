import React from "react";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";

// استيراد الصور
import expo2000 from "@/assets/expo2000.jpg";
import expo2010 from "@/assets/expo2010.jpg";
import expo2020 from "@/assets/expo2020.jpg";
import expo2030 from "@/assets/expo2030.jpg";

interface TimelineProps {
  currentLang?: "en" | "ar";
}

const Timeline: React.FC<TimelineProps> = ({ currentLang = "ar" }) => {
  const content = {
    ar: {
      title: "رحلة الدول عبر معارض إكسبو",
      expos: [
        { year: "2000", location: "هانوفر - ألمانيا", image: expo2000, link: "/expo2000" },
        { year: "2010", location: "شنغهاي - الصين", image: expo2010, link: "/expo2010" },
        { year: "2020", location: "دبي - الإمارات", image: expo2020, link: "/expo2020" },
        { year: "2030", location: "الرياض - السعودية", image: expo2030, link: "/expo2030" },
      ],
    },
    en: {
      title: "The Journey of Nations through World Expos",
      expos: [
        { year: "2000", location: "Hanover - Germany", image: expo2000, link: "/expo2000" },
        { year: "2010", location: "Shanghai - China", image: expo2010, link: "/expo2010" },
        { year: "2020", location: "Dubai - UAE", image: expo2020, link: "/expo2020" },
        { year: "2030", location: "Riyadh - Saudi Arabia", image: expo2030, link: "/expo2030" },
      ],
    },
  };

  const t = content[currentLang];

  return (
    <section id="achievements" className="py-20 bg-gray-50" dir={currentLang === "ar" ? "rtl" : "ltr"}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-expo-dark mb-12">{t.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.expos.map((expo, index) => (
            <Link key={index} to={expo.link}>
              <Card className="overflow-hidden shadow-lg hover:shadow-expo-gold transform hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                <img src={expo.image} alt={expo.location} className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h3 className="text-xl font-bold text-expo-gold mb-2">{expo.year}</h3>
                  <p className="text-expo-dark">{expo.location}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;

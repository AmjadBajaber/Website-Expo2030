import React, { useEffect } from 'react';
import { useLanguage } from "@/context/LanguageContext";  // ✅
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Riyadh from '@/components/Riyadh';
import Pavilions from '@/components/Pavilions';
import Timeline from "@/components/Timeline";
import Footer from '@/components/Footer';
import InteractiveMap from "@/components/InteractiveMap/InteractiveMap";


const Index = () => {
  const { currentLang, setCurrentLang } = useLanguage();  // ✅ أخذنا اللغة من الكونتكست

  // Smooth scroll
  useEffect(() => {
    const handleAnchorClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.hash) {
        e.preventDefault();
        const element = document.querySelector(target.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  // Document direction
  useEffect(() => {
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  return (
  <div className="min-h-screen">
    <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />

    {/* ✅ خريطة تفاعلية مباشرة تحت الهيدر */}
  {false && <InteractiveMap />}

    <main>
      <Hero currentLang={currentLang} />
      <About currentLang={currentLang} />
      <Riyadh currentLang={currentLang} />
      <Pavilions currentLang={currentLang} />
      <Timeline currentLang={currentLang} />
    </main>

    <Footer currentLang={currentLang} />
  </div>
);
};

export default Index;

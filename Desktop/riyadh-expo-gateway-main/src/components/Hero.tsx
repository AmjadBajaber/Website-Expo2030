import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Users } from 'lucide-react';
//import heroImage from '@/assets/hero-riyadh.jpg';
import heroVedio from "@/assets/heroVedio.mp4";

interface HeroProps {
  currentLang: 'en' | 'ar';
}

const Hero: React.FC<HeroProps> = ({ currentLang }) => {
  const [timeLeft, setTimeLeft] = useState({
    years: 0,
    months: 0,
    days: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date('2030-10-01T00:00:00').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance > 0) {
        const totalDays = Math.floor(distance / (1000 * 60 * 60 * 24));
        const years = Math.floor(totalDays / 365);
        const months = Math.floor((totalDays % 365) / 30);
        const days = (totalDays % 365) % 30;
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setTimeLeft({ years, months, days, seconds });
      }
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  const content = {
    en: {
      title: 'THE FUTURE',
      subtitle: 'BEGINS',
      tagline: 'Experience Tomorrow at Expo 2030 Riyadh',
      description: 'Join us for the most innovative global event, where nations unite to showcase sustainable solutions and technological breakthroughs that will shape our collective future.',
      countdown: 'Countdown to Expo 2030',
      years: 'Years',
      months: 'Months',
      days: 'Days',
      seconds: 'Seconds',
      stats: [
        { icon: Calendar, label: 'Oct 2030 - Mar 2031', value: '6 Months' },
        { icon: MapPin, label: 'Riyadh, Saudi Arabia', value: 'Host City' },
        { icon: Users, label: 'Expected Visitors', value: '40M+' },
      ],
    },
    ar: {
      title: 'المستقبل',
      subtitle: 'يبدأ',
      tagline: 'اكتشف الغد في إكسبو 2030 الرياض',
      description: 'انضم إلينا في أكثر الفعاليات العالمية ابتكاراً، حيث تتحد الأمم لعرض الحلول المستدامة والاختراقات التكنولوجية التي ستشكل مستقبلنا المشترك.',
      countdown: 'العد التنازلي لإكسبو 2030',
      years: 'سنوات',
      months: 'أشهر',
      days: 'أيام',
      seconds: 'ثواني',
      stats: [
        { icon: Calendar, label: 'أكتوبر 2030 - مارس 2031', value: '6 أشهر' },
        { icon: MapPin, label: 'الرياض، المملكة العربية السعودية', value: 'المدينة المضيفة' },
        { icon: Users, label: 'الزوار المتوقعون', value: '+40 مليون' },
      ],
    },
  };

  const t = content[currentLang];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-36">
      {/* Background */}
       {/* 🎥 الفيديو */}
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src={heroVedio} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <h1 className={`text-6xl md:text-8xl lg:text-9xl font-elegant font-bold mb-4 ${currentLang === 'ar' ? 'font-arabic' : ''}`}>
            <span className="text-white block">{t.title}</span>
            <span className="text-expo-gold block">{t.subtitle}</span>
          </h1>
          <p className={`text-xl md:text-2xl text-white/90 mb-6 max-w-3xl mx-auto ${currentLang === 'ar' ? 'font-arabic' : ''}`}>
            {t.tagline}
          </p>
          <p className={`text-lg text-white/80 mb-12 max-w-4xl mx-auto leading-relaxed ${currentLang === 'ar' ? 'font-arabic' : ''}`}>
            {t.description}
          </p>
        </div>

        {/* Countdown */}
        <div className="mb-16">
          <h3 className={`text-2xl font-semibold text-white mb-8 ${currentLang === 'ar' ? 'font-arabic' : ''}`}>
            {t.countdown}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {[
{ value: timeLeft.years, label: t.years },
              { value: timeLeft.months, label: t.months },
              { value: timeLeft.days, label: t.days },
              { value: timeLeft.seconds, label: t.seconds },
            ].map((item, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="text-3xl md:text-4xl font-bold text-expo-gold">
                  {item.value.toString().padStart(2, '0')}
                </div>
                <div className={`text-white/80 text-sm ${currentLang === 'ar' ? 'font-arabic' : ''}`}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {t.stats.map((stat, index) => (
            <div key={index} className="text-center">
              <stat.icon className="w-8 h-8 text-expo-gold mx-auto mb-3" />
              <div className={`text-lg font-semibold text-white ${currentLang === 'ar' ? 'font-arabic' : ''}`}>
                {stat.value}
              </div>
              <div className={`text-white/70 text-sm ${currentLang === 'ar' ? 'font-arabic' : ''}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
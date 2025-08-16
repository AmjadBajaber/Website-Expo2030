import React from 'react';
import { Card } from '@/components/ui/card';
import { MapPin, Building, Users, Plane } from 'lucide-react';
import heroImage from '@/assets/hero-riyadh.jpg';

interface RiyadhProps {
  currentLang: 'en' | 'ar';
}

const Riyadh: React.FC<RiyadhProps> = ({ currentLang }) => {
  const content = {
    en: {
      title: 'Riyadh: The Perfect Host',
      subtitle: 'Where Heritage Meets Innovation',
      description: 'Riyadh, the heart of Saudi Arabia and a city in transformation, offers the perfect blend of rich cultural heritage and cutting-edge modernity. As one of the fastest-growing capitals in the world, Riyadh embodies the spirit of Vision 2030.',
      features: [
        {
          icon: Building,
          title: 'Modern Infrastructure',
          description: 'State-of-the-art facilities and world-class infrastructure ready to welcome millions of visitors.',
          stat: '7M+ Population',
        },
        {
          icon: MapPin,
          title: 'Strategic Location',
          description: 'Centrally located in Saudi Arabia with excellent connectivity to the rest of the world.',
          stat: '3 Major Airports',
        },
        {
          icon: Users,
          title: 'Cultural Diversity',
          description: 'A melting pot of cultures with a young, dynamic population embracing innovation.',
          stat: '65% Under 35',
        },
        {
          icon: Plane,
          title: 'Global Connectivity',
          description: 'Direct flights to over 100 destinations worldwide, making it easily accessible for international visitors.',
          stat: '100+ Destinations',
        },
      ],
      highlights: [
        'Home to the Kingdom Centre and Burj Rafal',
        'UNESCO World Heritage site of Diriyah nearby',
        'World-class museums and cultural institutions',
        'Giga-projects including NEOM and The Line',
        'Advanced transportation network including Riyadh Metro',
        'Sustainable urban development initiatives',
      ],
      cta: 'Explore Riyadh',
    },
    ar: {
      title: 'الرياض: المضيف المثالي',
      subtitle: 'حيث يلتقي التراث بالابتكار',
      description: 'الرياض، قلب المملكة العربية السعودية ومدينة في طور التحول، تقدم المزج المثالي بين التراث الثقافي الغني والحداثة المتطورة. كواحدة من أسرع العواصم نمواً في العالم، تجسد الرياض روح رؤية 2030.',
      features: [
        {
          icon: Building,
          title: 'البنية التحتية الحديثة',
          description: 'مرافق متطورة وبنية تحتية عالمية المستوى جاهزة لاستقبال ملايين الزوار.',
          stat: '+7 مليون نسمة',
        },
        {
          icon: MapPin,
          title: 'الموقع الاستراتيجي',
          description: 'موقع مركزي في المملكة العربية السعودية مع اتصال ممتاز ببقية العالم.',
          stat: '3 مطارات رئيسية',
        },
        {
          icon: Users,
          title: 'التنوع الثقافي',
          description: 'بوتقة انصهار للثقافات مع شعب شاب وديناميكي يتبنى الابتكار.',
          stat: '65% تحت سن 35',
        },
        {
          icon: Plane,
          title: 'الاتصال العالمي',
          description: 'رحلات مباشرة إلى أكثر من 100 وجهة حول العالم، مما يجعلها سهلة الوصول للزوار الدوليين.',
          stat: '+100 وجهة',
        },
      ],
      highlights: [
        'موطن برج المملكة وبرج رافال',
        'موقع اليونسكو للتراث العالمي في الدرعية القريبة',
        'متاحف ومؤسسات ثقافية عالمية المستوى',
        'المشاريع الضخمة بما في ذلك نيوم والخط',
        'شبكة نقل متقدمة تشمل مترو الرياض',
        'مبادرات التنمية الحضرية المستدامة',
      ],
      cta: 'اكتشف الرياض',
    },
  };

  const t = content[currentLang];

  return (
    <section 
      id="riyadh" 
      className="py-20 bg-background"
      dir={currentLang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-elegant font-bold text-expo-dark mb-6 ${
            currentLang === 'ar' ? 'font-arabic' : ''
          }`}>
            {t.title}
          </h2>
          <h3 className={`text-2xl md:text-3xl text-expo-copper mb-8 ${
            currentLang === 'ar' ? 'font-arabic' : ''
          }`}>
            {t.subtitle}
          </h3>
          <p className={`text-lg text-expo-gray max-w-4xl mx-auto leading-relaxed ${
            currentLang === 'ar' ? 'font-arabic' : ''
          }`}>
            {t.description}
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image */}
          <div className="relative">
            <img
              src={heroImage}
              alt="Riyadh Skyline"
              className="w-full h-96 object-cover rounded-lg shadow-elegant"
            />
            <div className="absolute inset-0 bg-gradient-gold opacity-20 rounded-lg"></div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
  {t.features.map((feature, index) => (
    <Card key={index} className="p-6 hover:shadow-gold transition-all duration-smooth group">
      <div className="flex items-center mb-4">
        <div
          className={`w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center
            ${currentLang === 'ar' ? 'ml-6' : 'mr-6'}
            group-hover:scale-110 transition-transform duration-smooth`}
        >
          <feature.icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h4
            className={`font-semibold text-expo-dark ${
              currentLang === 'ar' ? 'font-arabic' : ''
            }`}
          >
            {feature.title}
          </h4>
          <p className="text-expo-gold font-medium text-sm">
            {feature.stat}
          </p>
        </div>
      </div>
      <p
        className={`text-expo-gray text-sm ${
          currentLang === 'ar' ? 'font-arabic' : ''
        }`}
      >
        {feature.description}
      </p>
    </Card>
  ))}
</div>
        </div>

        {/* Highlights */}
        <Card className="p-8 md:p-12 shadow-elegant">
          <h3 className={`text-2xl font-bold text-expo-dark mb-8 text-center ${
            currentLang === 'ar' ? 'font-arabic' : ''
          }`}>
            {currentLang === 'en' ? 'Why Riyadh?' : 'لماذا الرياض؟'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.highlights.map((highlight, index) => (
              <div key={index} className="flex items-center">
                <div className="w-2 h-2 bg-expo-gold rounded-full mr-3 flex-shrink-0"></div>
                <p className={`text-expo-gray ${
                  currentLang === 'ar' ? 'font-arabic' : ''
                }`}>
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Riyadh;
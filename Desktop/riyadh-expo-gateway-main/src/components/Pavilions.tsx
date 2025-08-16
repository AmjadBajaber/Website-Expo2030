import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Users, Calendar, Zap } from 'lucide-react';

// صور لكل جناح
import pavilionsImage from '@/assets/expo-pavilions.jpg';
import pavilionsImage2 from '@/assets/expo-pavilions2.jpg';
import pavilionsImage3 from '@/assets/expo-pavilions3.jpg';
import pavilionsImage4 from '@/assets/expo-pavilions4.jpg';

interface PavilionsProps {
  currentLang: 'en' | 'ar';
}

const Pavilions: React.FC<PavilionsProps> = ({ currentLang }) => {
  const [selectedZone, setSelectedZone] = useState('all');

  const content = {
    en: {
      title: 'Explore the Pavilions',
      subtitle: 'A Global Village of Innovation',
      description: 'Discover diverse exhibitions from around the world, each offering unique perspectives on sustainability, technology, and cultural heritage.',
      zones: [
        { id: 'all', name: 'All Zones' },
        { id: 'sustainability', name: 'Sustainability' },
        { id: 'technology', name: 'Technology' },
        { id: 'culture', name: 'Culture' },
        { id: 'innovation', name: 'Innovation' },
      ],
      pavilions: [
        {
          id: 1,
          name: 'Saudi Arabia Pavilion',
          zone: 'sustainability',
          description: 'Showcasing Vision 2030 and sustainable development initiatives.',
          features: ['Green Architecture', 'Virtual Reality Tours', 'Cultural Exhibitions'],
          visitors: '50,000/day',
          area: '15,000 m²',
          image: pavilionsImage, // ✅
        },
        {
          id: 2,
          name: 'Future Cities Hub',
          zone: 'technology',
          description: "Experience tomorrow's urban solutions and smart city technologies.",
          features: ['AI Demonstrations', 'Smart Infrastructure', 'Urban Planning'],
          visitors: '35,000/day',
          area: '12,000 m²',
          image: pavilionsImage2, // ✅
        },
        {
          id: 3,
          name: 'Global Heritage Center',
          zone: 'culture',
          description: 'Celebrating diverse cultural traditions and artistic expressions.',
          features: ['Art Galleries', 'Performance Spaces', 'Interactive Workshops'],
          visitors: '25,000/day',
          area: '10,000 m²',
          image: pavilionsImage3, // ✅
        },
        {
          id: 4,
          name: 'Innovation Labs',
          zone: 'innovation',
          description: 'Hands-on experiences with cutting-edge technologies and startups.',
          features: ['Tech Demos', 'Startup Showcases', 'Innovation Workshops'],
          visitors: '30,000/day',
          area: '8,000 m²',
          image: pavilionsImage4, // ✅
        },
      ],
      stats: [
        { icon: MapPin, label: 'Total Area', value: '2.5 km²' },
        { icon: Users, label: 'Daily Capacity', value: '500,000' },
        { icon: Calendar, label: 'Operating Days', value: '184 Days' },
        { icon: Zap, label: 'Pavilions', value: '150+' },
      ],
      cta: 'View Interactive Map',
    },
    ar: {
      title: 'استكشف الأجنحة',
      subtitle: 'قرية عالمية من الابتكار',
      description: 'اكتشف معارض متنوعة من جميع أنحاء العالم، كل منها يقدم وجهات نظر فريدة حول الاستدامة والتكنولوجيا والتراث الثقافي.',
      zones: [
        { id: 'all', name: 'جميع المناطق' },
        { id: 'sustainability', name: 'الاستدامة' },
        { id: 'technology', name: 'التكنولوجيا' },
        { id: 'culture', name: 'الثقافة' },
        { id: 'innovation', name: 'الابتكار' },
      ],
      pavilions: [
        {
          id: 1,
          name: 'جناح المملكة العربية السعودية',
          zone: 'sustainability',
          description: 'عرض رؤية 2030 ومبادرات التنمية المستدامة.',
          features: ['العمارة الخضراء', 'جولات الواقع الافتراضي', 'المعارض الثقافية'],
          visitors: '50,000/يوم',
          area: '15,000 م²',
          image: pavilionsImage, // ✅
        },
        {
          id: 2,
          name: 'مركز مدن المستقبل',
zone: 'technology',
          description: 'اختبر حلول الغد الحضرية وتقنيات المدن الذكية.',
          features: ['عروض الذكاء الاصطناعي', 'البنية التحتية الذكية', 'التخطيط الحضري'],
          visitors: '35,000/يوم',
          area: '12,000 م²',
          image: pavilionsImage2, // ✅
        },
        {
          id: 3,
          name: 'مركز التراث العالمي',
          zone: 'culture',
          description: 'الاحتفال بالتقاليد الثقافية المتنوعة والتعبيرات الفنية.',
          features: ['معارض فنية', 'مساحات الأداء', 'ورش تفاعلية'],
          visitors: '25,000/يوم',
          area: '10,000 م²',
          image: pavilionsImage3, // ✅
        },
        {
          id: 4,
          name: 'مختبرات الابتكار',
          zone: 'innovation',
          description: 'تجارب عملية مع التقنيات المتطورة والشركات الناشئة.',
          features: ['عروض تقنية', 'عروض الشركات الناشئة', 'ورش الابتكار'],
          visitors: '30,000/يوم',
          area: '8,000 م²',
          image: pavilionsImage4, // ✅
        },
      ],
      stats: [
        { icon: MapPin, label: 'المساحة الإجمالية', value: '2.5 كم²' },
        { icon: Users, label: 'السعة اليومية', value: '500,000' },
        { icon: Calendar, label: 'أيام التشغيل', value: '184 يوم' },
        { icon: Zap, label: 'الأجنحة', value: '+150' },
      ],

    },
  };

  const t = content[currentLang];

  const filteredPavilions =
    selectedZone === 'all'
      ? t.pavilions
      : t.pavilions.filter((pavilion) => pavilion.zone === selectedZone);

  const getZoneColor = (zone: string) => {
    const colors = {
      sustainability: 'bg-green-100 text-green-800',
      technology: 'bg-blue-100 text-blue-800',
      culture: 'bg-purple-100 text-purple-800',
      innovation: 'bg-orange-100 text-orange-800',
    };
    return colors[zone as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <section
      id="pavilions"
      className="py-20 bg-gradient-royal"
      dir={currentLang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Pavilions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {filteredPavilions.map((pavilion) => (
            <Card
              key={pavilion.id}
              className="overflow-hidden hover:shadow-gold transition-all duration-smooth group"
            >
              <div className="relative">
                <img
                  src={pavilion.image} // ✅ استخدم الصورة الخاصة بكل جناح
                  alt={pavilion.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-smooth"
                />
                <div className="absolute top-4 right-4">
                  <Badge className={getZoneColor(pavilion.zone)}>
                    {t.zones.find((z) => z.id === pavilion.zone)?.name}
                  </Badge>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-expo-dark mb-3">
                  {pavilion.name}
                </h3>
                <p className="text-expo-gray mb-4">{pavilion.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {pavilion.features.map((feature, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
                <div className="flex justify-between text-sm text-expo-gray">
                  <span>{pavilion.visitors}</span>
                  <span>{pavilion.area}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pavilions;
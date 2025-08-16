import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Lightbulb, Globe, Leaf, Rocket } from 'lucide-react';

interface AboutProps {
  currentLang: 'en' | 'ar';
}

const About: React.FC<AboutProps> = ({ currentLang }) => {
  const content = {
    en: {
      title: 'About Expo 2030 Riyadh',
      subtitle: 'The Era of Change: Together for a Foresighted Tomorrow',
      description: 'Expo 2030 Riyadh will be a transformative global event that brings together nations, organizations, and individuals to address the most pressing challenges of our time. Under the theme "The Era of Change: Together for a Foresighted Tomorrow," we will showcase innovative solutions for a sustainable future.',
      vision: {
        title: 'Our Vision',
        description: 'To create a platform where humanity comes together to envision and build a sustainable, prosperous future for all through innovation, collaboration, and shared wisdom.',
      },
      pillars: [
        {
          icon: Lightbulb,
          title: 'Innovation',
          description: 'Showcasing cutting-edge technologies and breakthrough solutions that will define tomorrow.',
        },
        {
          icon: Globe,
          title: 'Global Unity',
          description: 'Bringing together diverse cultures and perspectives to foster international cooperation.',
        },
        {
          icon: Leaf,
          title: 'Sustainability',
          description: 'Promoting environmental stewardship and sustainable development practices.',
        },
        {
          icon: Rocket,
          title: 'Future Vision',
          description: 'Inspiring bold ideas and ambitious projects that will shape the next generation.',
        },
      ],
      saudiRole: {
        title: "Saudi Arabia's Role",
        description: 'As the host nation, Saudi Arabia is committed to delivering an unprecedented expo experience that reflects our Vision 2030 goals of diversification, sustainability, and global partnership. We aim to demonstrate how tradition and innovation can coexist harmoniously.',
      },
      
    },
    ar: {
      title: 'حول إكسبو 2030 الرياض',
      subtitle: 'عصر التغيير: معاً نحو غدٍ بصير',
      description: 'سيكون إكسبو 2030 الرياض حدثاً عالمياً تحويلياً يجمع الأمم والمنظمات والأفراد لمواجهة أكثر التحديات إلحاحاً في عصرنا. تحت شعار "عصر التغيير: معاً نحو غدٍ بصير"، سنعرض حلولاً مبتكرة لمستقبل مستدام.',
      vision: {
        title: 'رؤيتنا',
        description: 'إنشاء منصة تجمع الإنسانية لتصور وبناء مستقبل مستدام ومزدهر للجميع من خلال الابتكار والتعاون والحكمة المشتركة.',
      },
      pillars: [
        {
          icon: Lightbulb,
          title: 'الابتكار',
          description: 'عرض التقنيات المتطورة والحلول الرائدة التي ستحدد الغد.',
        },
        {
          icon: Globe,
          title: 'الوحدة العالمية',
          description: 'جمع الثقافات والوجهات المتنوعة لتعزيز التعاون الدولي.',
        },
        {
          icon: Leaf,
          title: 'الاستدامة',
          description: 'تعزيز الإشراف البيئي وممارسات التنمية المستدامة.',
        },
        {
          icon: Rocket,
          title: 'رؤية المستقبل',
          description: 'إلهام أفكار جريئة ومشاريع طموحة ستشكل الجيل القادم.',
        },
      ],
      saudiRole: {
        title: 'دور المملكة العربية السعودية',
        description: 'كدولة مضيفة، تلتزم المملكة العربية السعودية بتقديم تجربة إكسبو لا مثيل لها تعكس أهداف رؤية 2030 للتنويع والاستدامة والشراكة العالمية. نهدف إلى إثبات كيف يمكن للتقاليد والابتكار أن يتعايشا بانسجام.',
      },
      
    },
  };

  const t = content[currentLang];

  return (
    <section 
      id="about" 
      className="py-20 bg-gradient-royal"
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

        {/* Vision Section */}
        <div className="mb-20">
          <Card className="p-8 md:p-12 shadow-elegant border-expo-gold/20">
            <h3 className={`text-3xl font-bold text-expo-gold mb-6 text-center ${
              currentLang === 'ar' ? 'font-arabic' : ''
            }`}>
              {t.vision.title}
            </h3>
            <p className={`text-lg text-expo-gray text-center max-w-3xl mx-auto leading-relaxed ${
              currentLang === 'ar' ? 'font-arabic' : ''
            }`}>
              {t.vision.description}
            </p>
          </Card>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {t.pillars.map((pillar, index) => (
            <Card key={index} className="p-6 text-center hover:shadow-gold transition-all duration-smooth group hover:-translate-y-2">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-gold rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-smooth">
                <pillar.icon className="w-8 h-8 text-white" />
              </div>
              <h4 className={`text-xl font-semibold text-expo-dark mb-3 ${
                currentLang === 'ar' ? 'font-arabic' : ''
              }`}>
                {pillar.title}
              </h4>
              <p className={`text-expo-gray ${
                currentLang === 'ar' ? 'font-arabic' : ''
              }`}>
                {pillar.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Saudi Arabia's Role */}
        <div className="text-center">
          <Card className="p-8 md:p-12 shadow-elegant bg-expo-dark text-white">
            <h3 className={`text-3xl font-bold text-expo-gold mb-6 ${
              currentLang === 'ar' ? 'font-arabic' : ''
            }`}>
              {t.saudiRole.title}
            </h3>
            <p className={`text-lg text-white/90 max-w-4xl mx-auto leading-relaxed mb-8 ${
              currentLang === 'ar' ? 'font-arabic' : ''
            }`}>
              {t.saudiRole.description}
            </p>
           
             
            
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
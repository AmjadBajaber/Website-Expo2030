import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

interface FooterProps {
  currentLang: 'en' | 'ar';
}

const Footer: React.FC<FooterProps> = ({ currentLang }) => {
  const content = {
    en: {
      title: 'EXPO 2030 RIYADH',
      subtitle: 'The Era of Change: Together for a Foresighted Tomorrow',
      newsletter: {
        title: 'Stay Updated',
        description: 'Subscribe to receive the latest news and updates about Expo 2030 Riyadh.',
        placeholder: 'Enter your email',
        button: 'Subscribe',
      },
      links: {
        about: {
          title: 'About Expo',
          items: ['Vision & Mission', 'Leadership', 'Partnerships', 'Sustainability', 'Legacy'],
        },
        visit: {
          title: 'Plan Your Visit',
          items: ['Tickets', 'Accommodations', 'Transportation', 'Accessibility', 'FAQ'],
        },
        participate: {
          title: 'Participate',
          items: ['Exhibitors', 'Sponsors', 'Volunteers', 'Media', 'Careers'],
        },
        resources: {
          title: 'Resources',
          items: ['Press Releases', 'Media Kit', 'Guidelines', 'Contact Us', 'Support'],
        },
      },
      contact: {
        title: 'Contact Information',
        address: 'Expo 2030 Authority, Riyadh, Saudi Arabia',
        phone: '+966 11 123 4567',
        email: 'info@expo2030riyadh.sa',
      },
      social: {
        title: 'Follow Us',
      },
      legal: {
        copyright: '© 2024 Expo 2030 Riyadh. All rights reserved.',
        links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'],
      },
    },
    ar: {
      title: 'إكسبو 2030 الرياض',
      subtitle: 'عصر التغيير: معاً نحو غدٍ بصير',
      newsletter: {
        title: 'ابق على اطلاع',
        description: 'اشترك لتلقي آخر الأخبار والتحديثات حول إكسبو 2030 الرياض.',
        placeholder: 'أدخل بريدك الإلكتروني',
        button: 'اشتراك',
      },
      links: {
        about: {
          title: 'حول إكسبو',
          items: ['الرؤية والرسالة', 'القيادة', 'الشراكات', 'الاستدامة', 'الإرث'],
        },
        visit: {
          title: 'خطط لزيارتك',
          items: ['التذاكر', 'الإقامة', 'المواصلات', 'إمكانية الوصول', 'الأسئلة الشائعة'],
        },
        participate: {
          title: 'شارك معنا',
          items: ['العارضون', 'الرعاة', 'المتطوعون', 'الإعلام', 'الوظائف'],
        },
        resources: {
          title: 'الموارد',
          items: ['البيانات الصحفية', 'الحقيبة الإعلامية', 'الإرشادات', 'اتصل بنا', 'الدعم'],
        },
      },
      contact: {
        title: 'معلومات الاتصال',
        address: 'هيئة إكسبو 2030، الرياض، المملكة العربية السعودية',
        phone: '+966 11 123 4567',
        email: 'info@expo2030riyadh.sa',
      },
      social: {
        title: 'تابعنا',
      },
      legal: {
        copyright: '© 2024 إكسبو 2030 الرياض. جميع الحقوق محفوظة.',
        links: ['سياسة الخصوصية', 'شروط الخدمة', 'سياسة ملفات تعريف الارتباط', 'إمكانية الوصول'],
      },
    },
  };

  const t = content[currentLang];

  return (
    <footer 
       id= "contact" className="bg-expo-dark text-white pt-16 pb-8"
      dir={currentLang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-1">
            <h3 className={`text-2xl font-elegant font-bold text-expo-gold mb-2 ${
              currentLang === 'ar' ? 'font-arabic' : ''
            }`}>
              {t.title}
            </h3>
            <p className={`text-white/70 text-sm mb-6 ${
              currentLang === 'ar' ? 'font-arabic' : ''
            }`}>
              {t.subtitle}
            </p>
            
            {/* Newsletter */}
            <div className="mb-6">
              <h4 className={`font-semibold text-expo-gold mb-3 ${
                currentLang === 'ar' ? 'font-arabic' : ''
              }`}>
                {t.newsletter.title}
              </h4>
              <p className={`text-white/70 text-sm mb-4 ${
                currentLang === 'ar' ? 'font-arabic' : ''
              }`}>
                {t.newsletter.description}
              </p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder={t.newsletter.placeholder}
                  className={`flex-1 bg-white/10 border-white/20 text-white placeholder-white/50 ${
                    currentLang === 'ar' ? 'font-arabic' : ''
                  }`}
                />
                <Button variant="royal" size="sm">
                  {t.newsletter.button}
                </Button>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-4 gap-8">
            {Object.entries(t.links).map(([key, section]) => (
              <div key={key}>
                <h4 className={`font-semibold text-expo-gold mb-4 ${
                  currentLang === 'ar' ? 'font-arabic' : ''
                }`}>
                  {section.title}
                </h4>
                <ul className="space-y-2">
                  {section.items.map((item, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className={`text-white/70 hover:text-expo-gold transition-colors text-sm ${
                          currentLang === 'ar' ? 'font-arabic' : ''
                        }`}
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Contact & Social */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-white/20">
          {/* Contact Info */}
          <div>
            <h4 className={`font-semibold text-expo-gold mb-4 ${
              currentLang === 'ar' ? 'font-arabic' : ''
            }`}>
              {t.contact.title}
            </h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-expo-gold mr-3 mt-0.5 flex-shrink-0" />
                <span className={`text-white/70 text-sm ${
                  currentLang === 'ar' ? 'font-arabic' : ''
                }`}>
                  {t.contact.address}
                </span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-expo-gold mr-3 flex-shrink-0" />
                <span className="text-white/70 text-sm">{t.contact.phone}</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-expo-gold mr-3 flex-shrink-0" />
                <span className="text-white/70 text-sm">{t.contact.email}</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className={`font-semibold text-expo-gold mb-4 ${
              currentLang === 'ar' ? 'font-arabic' : ''
            }`}>
              {t.social.title}
            </h4>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Instagram, href: '#' },
                { icon: Youtube, href: '#' },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-expo-gold transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8">
          <p className={`text-white/70 text-sm mb-4 md:mb-0 ${
            currentLang === 'ar' ? 'font-arabic' : ''
          }`}>
            {t.legal.copyright}
          </p>
          <div className="flex flex-wrap gap-6">
            {t.legal.links.map((link, index) => (
              <a
                key={index}
                href="#"
                className={`text-white/70 hover:text-expo-gold transition-colors text-sm ${
                  currentLang === 'ar' ? 'font-arabic' : ''
                }`}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
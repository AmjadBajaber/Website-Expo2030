import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Globe } from "lucide-react";
import LoginModal from "@/components/LoginModal";
import logo2030 from "@/assets/logo.svg"; 

interface HeaderProps {
  currentLang: 'en' | 'ar';
  onLanguageChange: (lang: 'en' | 'ar') => void;
}

const Header: React.FC<HeaderProps> = ({ currentLang, onLanguageChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = {
    en: [
      { label: 'About', href: '#about' },
      { label: 'Riyadh', href: '#riyadh' },
      { label: 'Pavilions', href: '#pavilions' },
      { label: 'Achievements', href: '#achievements' },
      { label: 'Contact', href: '#contact' },
    ],
    ar: [
      { label: 'حول المعرض', href: '#about' },
      { label: 'الرياض', href: '#riyadh' },
      { label: 'الأجنحة', href: '#pavilions' },
      { label: 'الإنجازات', href: '#achievements' },
      { label: 'اتصل بنا', href: '#contact' },
    ],
  };

  const isArabic = currentLang === 'ar';
  const textColor = scrolled ? 'text-black' : 'text-white';
  const iconColor = scrolled ? 'text-black' : 'text-white';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-smooth ${
        scrolled
          ? 'bg-white backdrop-blur-md shadow-elegant border-b border-border'
          : 'bg-transparent'
      }`}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          
          {/* ✅ Logo */}
          <div className={`flex-shrink-0 ${isArabic ? "ml-auto" : "mr-auto"}`}>
            <img
              src={logo2030}
              alt="Expo 2030"
              className="h-60 w-auto"
            />
          </div>

          {/* ✅ Navigation */}
          <nav className="hidden lg:flex items-center gap-8 flex-grow justify-center">
            {navItems[currentLang].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`${textColor} hover:text-expo-gold transition-colors duration-smooth font-medium`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* ✅ Actions */}
          <div className={`flex items-center gap-4 ${isArabic ? "mr-auto" : "ml-auto"}`}>
            {/* Language Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onLanguageChange(currentLang === 'en' ? 'ar' : 'en')}
              className={`hidden sm:flex ${textColor}`}
            >
              <Globe className={`w-4 h-4 mr-2 ${iconColor}`} />
              {currentLang === 'en' ? 'عربي' : 'EN'}
            </Button>

            {/* Login Modal Trigger */}
            <div className={textColor}>
              <LoginModal currentLang={currentLang} />
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden ${textColor}`}
            >
              {isMenuOpen
                ? <X className={iconColor} />
                : <Menu className={iconColor} />}
            </Button>
          </div>
        </div>

        {/* ✅ Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems[currentLang].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
className={`block px-3 py-2 ${textColor} hover:text-expo-gold transition-colors`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              {/* Mobile Language Button */}
              <Button variant="ghost"
                onClick={() => {
                  onLanguageChange(currentLang === 'en' ? 'ar' : 'en');
                  setIsMenuOpen(false);
                }}
                className={`w-full justify-start px-3 py-2 sm:hidden ${textColor}`}
              >
                <Globe className={`w-4 h-4 mr-2 ${iconColor}`} />
                {currentLang === 'en' ? 'عربي' : 'EN'}
              </Button>

              {/* Mobile Login Modal Trigger */}
              <div className={textColor}>
                <LoginModal currentLang={currentLang} />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

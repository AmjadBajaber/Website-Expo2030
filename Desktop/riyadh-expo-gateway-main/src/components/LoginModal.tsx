import React, { useState } from "react";
import { User, Lock, AtSign } from "lucide-react";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface LoginModalProps {
  currentLang: "en" | "ar";
}

interface FormData {
  username: string;
  email: string;
  password: string;
}

interface FormErrors {
  username?: string;
  email?: string;
  password?: string;
}

export default function LoginModal({ currentLang }: LoginModalProps) {
  const [formData, setFormData] = useState<FormData>({
    username: "",
    email: "",
    password: ""
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const content = {
    en: {
      title: "Login",
      subtitle: "Welcome ! Please sign in.",
      username: "Username",
      email: "Email Address",
      password: "Password",
      button: "Sign In",
      success: "Login successful!",
      errors: {
        username: {
          required: "Username is required",
          length: "Username must be between 3-20 characters",
          format: "Username can only contain letters, numbers, underscore, and dot",
          start: "Username cannot start with a number or symbol"
        },
        email: {
          required: "Email is required",
          format: "Please enter a valid email address",
          spaces: "Email cannot contain spaces"
        },
        password: {
          required: "Password is required",
          length: "Password must be at least 8 characters",
          uppercase: "Password must contain at least one uppercase letter",
          lowercase: "Password must contain at least one lowercase letter",
          number: "Password must contain at least one number",
          special: "Password must contain at least one special character (!@#$%^&*)"
        }
      }
    },
    ar: {
      title: "تسجيل الدخول",
      subtitle: "مرحباً بك! يرجى تسجيل الدخول.",
      username: "اسم المستخدم",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      button: "دخول",
      success: "تم تسجيل الدخول بنجاح!",
      errors: {
        username: {
          required: "اسم المستخدم مطلوب",
          length: "اسم المستخدم يجب أن يكون بين 3-20 حرف",
          format: "اسم المستخدم يمكن أن يحتوي على أحرف وأرقام والرمز _ و . فقط",
          start: "اسم المستخدم لا يمكن أن يبدأ برقم أو رمز"
        },
        email: {
          required: "البريد الإلكتروني مطلوب",
          format: "يرجى إدخال بريد إلكتروني صحيح",
          spaces: "البريد الإلكتروني لا يمكن أن يحتوي على مسافات"
        },
        password: {
          required: "كلمة المرور مطلوبة",
          length: "كلمة المرور يجب أن تكون 8 أحرف على الأقل",
          uppercase: "كلمة المرور يجب أن تحتوي على حرف كبير واحد على الأقل",
          lowercase: "كلمة المرور يجب أن تحتوي على حرف صغير واحد على الأقل",
          number: "كلمة المرور يجب أن تحتوي على رقم واحد على الأقل",
          special: "كلمة المرور يجب أن تحتوي على رمز خاص واحد على الأقل (!@#$%^&*)"
        }
      }
    },
  };

  const t = content[currentLang];

  // دوال التحقق من الحقول
  const validateUsername = (username: string): string | undefined => {
    if (!username.trim()) {
      return t.errors.username.required;
    }
    if (username.length < 3 || username.length > 20) {
      return t.errors.username.length;
    }
    if (!/^[a-zA-Z][a-zA-Z0-9_.]*$/.test(username)) {
      if (/^[0-9_.]/.test(username)) {
        return t.errors.username.start;
      }
      return t.errors.username.format;
    }
    return undefined;
  };

  const validateEmail = (email: string): string | undefined => {
    if (!email.trim()) {
      return t.errors.email.required;
    }
    if (/\s/.test(email)) {
      return t.errors.email.spaces;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return t.errors.email.format;
    }
    return undefined;
  };

  const validatePassword = (password: string): string | undefined => {
    if (!password) {
      return t.errors.password.required;
    }
    if (password.length < 8) {
      return t.errors.password.length;
    }
    if (!/[A-Z]/.test(password)) {
      return t.errors.password.uppercase;
    }
    if (!/[a-z]/.test(password)) {
      return t.errors.password.lowercase;
    }
    if (!/[0-9]/.test(password)) {
      return t.errors.password.number;
    }
    if (!/[!@#$%^&*]/.test(password)) {
      return t.errors.password.special;
    }
    return undefined;
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // إزالة الخطأ عند التعديل
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
    
    // إزالة رسالة النجاح عند التعديل
    if (isSuccess) {
      setIsSuccess(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: FormErrors = {};
    
    // التحقق من جميع الحقول
    const usernameError = validateUsername(formData.username);
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);
    
    if (usernameError) newErrors.username = usernameError;
    if (emailError) newErrors.email = emailError;
    if (passwordError) newErrors.password = passwordError;
    
    setErrors(newErrors);
    
    // إذا لم توجد أخطاء، يمكن إرسال النموذج
    if (Object.keys(newErrors).length === 0) {
      console.log("Form submitted:", formData);
      setIsSuccess(true);
      // هنا يمكن إضافة منطق إرسال البيانات
    } else {
      setIsSuccess(false);
    }
  };

  return (
    <Dialog>
      {/* أيقونة المستخدم */}
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="hover:text-expo-copper">
          <User className="w-6 h-6" />
        </Button>
      </DialogTrigger>

      {/* المودال */}
      <DialogContent dir={currentLang === "ar" ? "rtl" : "ltr"}>
        <Card className="p-6 shadow-elegant border-expo-gold/20 bg-white">
          <DialogHeader>
            <DialogTitle className={currentLang === "ar" ? "font-arabic" : ""}>
              {t.title}
            </DialogTitle>
            <p className="text-sm text-expo-gray">{t.subtitle}</p>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Username */}
            <div>
              <label className="block mb-2 text-expo-dark font-semibold">
                {t.username}
              </label>
              <div className={`flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:ring-2 ${
                errors.username ? 'border-red-500 focus-within:ring-red-500' : 'focus-within:ring-expo-gold'
              }`}>
                <AtSign className={`w-5 h-5 mr-2 ${errors.username ? 'text-red-500' : 'text-expo-gold'}`} />
                <input
                  type="text"
                  placeholder={t.username}
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className="w-full bg-transparent outline-none"
                />
              </div>
              {errors.username && (
                <p className="text-red-500 text-sm mt-1">{errors.username}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 text-expo-dark font-semibold">
                {t.email}
              </label>
              <div className={`flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:ring-2 ${
                errors.email ? 'border-red-500 focus-within:ring-red-500' : 'focus-within:ring-expo-gold'
              }`}>
                <User className={`w-5 h-5 mr-2 ${errors.email ? 'text-red-500' : 'text-expo-gold'}`} />
                <input
                  type="email"
                  placeholder={t.email}
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full bg-transparent outline-none"
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 text-expo-dark font-semibold">
                {t.password}
              </label>
              <div className={`flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:ring-2 ${
                errors.password ? 'border-red-500 focus-within:ring-red-500' : 'focus-within:ring-expo-gold'
              }`}>
                <Lock className={`w-5 h-5 mr-2 ${errors.password ? 'text-red-500' : 'text-expo-gold'}`} />
                <input
                  type="password"
                  placeholder={t.password}
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className="w-full bg-transparent outline-none"
                />
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {/* Success Message - هذا هو الإضافة الوحيدة */}
            {isSuccess && (
              <p className="text-red-500 text-sm mt-2 text-center font-semibold">
                {t.success}
              </p>
            )}

            {/* Button */}
            <Button type="submit" variant="royal" size="lg" className="w-full mt-4">
              {t.button}
            </Button>
          </form>
        </Card>
      </DialogContent>
    </Dialog>
  );
}
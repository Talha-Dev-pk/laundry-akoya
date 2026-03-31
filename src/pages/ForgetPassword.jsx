import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/useLanguage";

const translations = {
   en: {
      title: "AKOYA PREMIUM LAUNDRY",
      subtitle: "Reset Your Password",
      forgetPassword: "Forget Password?",
      instructions:
         "Enter your email address and we'll send you a verification code to reset your password.",
      emailAddress: "Email Address",
      placeholderEmail: "your@email.com",
      sendResetCode: "Send Reset Code",
      rememberPassword: "Remember your password?",
      backToSignIn: "Back to Sign In",
   },
   ar: {
      title: "اكوا بريميوم لخدمات الغسيل",
      subtitle: "إعادة تعيين كلمة المرور",
      forgetPassword: "هل نسيت كلمة المرور؟",
      instructions:
         "أدخل بريدك الإلكتروني وسنرسل لك رمز تحقق لإعادة تعيين كلمة المرور.",
      emailAddress: "البريد الإلكتروني",
      placeholderEmail: "بريدك الإلكتروني",
      sendResetCode: "إرسال رمز إعادة التعيين",
      rememberPassword: "تذكر كلمة المرور الخاصة بك؟",
      backToSignIn: "العودة لتسجيل الدخول",
   },
};

function ResetPassword() {
   const { language } = useLanguage();
   const t = translations[language];
   const dir = language === "ar" ? "rtl" : "ltr";

   return (
      <div dir={dir} lang={language} className="max-w-[1440px] mx-auto">
         <div className="min-h-screen bg-gradient-to-b from-[#f9f7f4] to-[#f1ece5] flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 opacity-100 transform-none">
               {/* Header */}
               <div className="bg-[#1c1c1c] p-6 text-center">
                  <h2 className="text-2xl font-light tracking-wide text-[#d4af37]">
                     {t.title}
                  </h2>
                  <div className="mt-2 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
                  <p className="mt-2 text-gray-300 text-sm">{t.subtitle}</p>
               </div>

               {/* Body */}
               <div className="p-8">
                  <div className="text-center mb-6">
                     {/* Icon Circle */}
                     <div className="mx-auto w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mb-4">
                        <svg
                           xmlns="http://www.w3.org/2000/svg"
                           viewBox="0 0 24 24"
                           fill="none"
                           stroke="currentColor"
                           strokeWidth="1.5"
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           className="w-6 h-6 text-[#D4AF37]"
                        >
                           <rect
                              x="3"
                              y="11"
                              width="18"
                              height="10"
                              rx="2"
                              ry="2"
                           ></rect>
                           <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                        </svg>
                     </div>

                     <h3 className="text-lg font-medium text-gray-900 mb-2">
                        {t.forgetPassword}
                     </h3>
                     <p className="text-gray-600 text-sm">{t.instructions}</p>
                  </div>

                  {/* Form */}
                  <form>
                     <div className="mb-6">
                        <label
                           htmlFor="email"
                           className="block text-sm font-medium text-gray-700 mb-1"
                        >
                           {t.emailAddress}
                        </label>
                        <div className="relative">
                           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <svg
                                 xmlns="http://www.w3.org/2000/svg"
                                 className="w-6 h-6 text-slate-700"
                                 viewBox="0 0 24 24"
                                 fill="none"
                                 stroke="currentColor"
                                 strokeWidth="1.5"
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                              >
                                 <rect
                                    x="2"
                                    y="5"
                                    width="20"
                                    height="14"
                                    rx="2"
                                    ry="2"
                                 ></rect>
                                 <path d="M22 7l-10 7L2 7"></path>
                              </svg>
                           </div>
                           <input
                              type="email"
                              id="email"
                              placeholder={t.placeholderEmail}
                              required
                              className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition duration-200"
                           />
                        </div>
                     </div>

                     <button
                        type="submit"
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-[#D4AF37] to-[#F1C232] hover:from-[#C9A227] hover:to-[#E0B82D] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D4AF37] transition-all duration-200"
                     >
                        {t.sendResetCode}
                     </button>
                  </form>

                  {/* Footer */}
                  <div className="mt-6">
                     <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                           <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                           <span className="px-2 bg-white text-gray-500">
                              {t.rememberPassword}
                           </span>
                        </div>
                     </div>
                     <div className="mt-6 text-center">
                        <Link
                           to="/login"
                           className="font-medium text-[#D4AF37] hover:text-yellow-600 border-b border-transparent hover:border-[#D4AF37] transition duration-200"
                        >
                           {t.backToSignIn}
                        </Link>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
}

export default ResetPassword;

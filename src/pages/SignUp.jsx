import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/useLanguage";

const translations = {
   en: {
      title: "AKOYA PREMIUM LAUNDRY",
      subtitle: "Create your premium account",
      fullName: "Full Name",
      email: "Email Address",
      password: "Password",
      confirmPassword: "Confirm Password",
      terms: "I agree to ",
      termsHighlight: "terms and conditions",
      createAccount: "Create Account",
      alreadyAccount: "Already have an account?",
      signIn: "Sign in",
      placeholderFullName: "Enter your full name",
      placeholderEmail: "your@email.com",
      placeholderPassword: "........",
      placeholderConfirmPassword: "........",
   },
   ar: {
      title: "أكويّا بريميوم لخدمات الغسيل",
      subtitle: "أنشئ حسابك المميز",
      fullName: "الاسم الكامل",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      confirmPassword: "تأكيد كلمة المرور",
      terms: "أوافق على ",
      termsHighlight: "الشروط والأحكام",
      createAccount: "إنشاء حساب",
      alreadyAccount: "هل لديك حساب بالفعل؟",
      signIn: "تسجيل الدخول",
      placeholderFullName: "أدخل اسمك الكامل",
      placeholderEmail: "بريدك الإلكتروني",
      placeholderPassword: "........",
      placeholderConfirmPassword: "........",
   },
};

function Signup() {
   const { language } = useLanguage();
   const t = translations[language];
   const isArabic = language === "ar";

   return (
      <div
         dir={isArabic ? "rtl" : "ltr"}
         lang={language}
         className="max-w-[1440px] mx-auto"
      >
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

               {/* Form */}
               <div className="p-8">
                  <form>
                     {/* Full Name */}
                     <div className="mb-6">
                        <label
                           htmlFor="fullname"
                           className="block text-sm font-medium text-gray-700 mb-1"
                        >
                           {t.fullName}
                        </label>
                        <div className="relative">
                           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              {/* User Icon */}
                              <svg
                                 xmlns="http://www.w3.org/2000/svg"
                                 className="w-6 h-6 text-slate-700"
                                 fill="none"
                                 viewBox="0 0 24 24"
                                 stroke="currentColor"
                                 strokeWidth="1.5"
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                              >
                                 <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
                                 <path d="M4 21v-2a4 4 0 0 1 3-3.87" />
                                 <circle cx="12" cy="7" r="4" />
                              </svg>
                           </div>
                           <input
                              type="text"
                              id="fullname"
                              placeholder={t.placeholderFullName}
                              className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition duration-200"
                              required
                           />
                        </div>
                     </div>

                     {/* Email */}
                     <div className="mb-6">
                        <label
                           htmlFor="email"
                           className="block text-sm font-medium text-gray-700 mb-1"
                        >
                           {t.email}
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
                              className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition duration-200"
                              required
                           />
                        </div>
                     </div>

                     {/* Password */}
                     <div className="mb-6">
                        <label
                           htmlFor="password"
                           className="block text-sm font-medium text-gray-700 mb-1"
                        >
                           {t.password}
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
                           <input
                              type="password"
                              id="password"
                              placeholder={t.placeholderPassword}
                              className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition duration-200"
                              required
                           />
                        </div>
                     </div>

                     {/* Confirm Password */}
                     <div className="mb-6">
                        <label
                           htmlFor="confirm-password"
                           className="block text-sm font-medium text-gray-700 mb-1"
                        >
                           {t.confirmPassword}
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
                           <input
                              type="password"
                              id="confirm-password"
                              placeholder={t.placeholderConfirmPassword}
                              className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition duration-200"
                              required
                           />
                        </div>
                     </div>

                     {/* Terms */}
                     <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center">
                           <input
                              type="checkbox"
                              id="terms"
                              className="h-4 w-4 text-[#D4AF37] focus:ring-[#D4AF37] border-gray-300 rounded"
                           />
                           <label
                              htmlFor="terms"
                              className="ml-2 block text-sm text-gray-700"
                           >
                              {t.terms}
                              <span className="text-[#d4af37]">
                                 {t.termsHighlight}
                              </span>
                           </label>
                        </div>
                     </div>

                     {/* Button */}
                     <button
                        type="submit"
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-[#D4AF37] to-[#F1C232] hover:from-[#C9A227] hover:to-[#E0B82D] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D4AF37] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform-none"
                     >
                        {t.createAccount}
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
                              {t.alreadyAccount}
                           </span>
                        </div>
                     </div>
                     <div className="mt-6 text-center">
                        <Link
                           className="font-medium text-[#D4AF37] hover:text-yellow-600 border-b border-transparent hover:border-[#D4AF37] transition duration-200"
                           to={"/login"}
                        >
                           {t.signIn}
                        </Link>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
}

export default Signup;

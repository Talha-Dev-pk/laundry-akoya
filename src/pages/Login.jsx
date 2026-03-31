import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../context/LanguageContext";

function Login() {
   const { language } = useContext(LanguageContext);

   const text = {
      en: {
         title: "AKOYA PREMIUM LAUNDRY",
         signIn: "Sign in to your account",
         emailLabel: "Email Address",
         emailPlaceholder: "your@email.com",
         passwordLabel: "Password",
         passwordPlaceholder: "........",
         rememberMe: "Remember me",
         forgetPassword: "Forget password?",
         signInBtn: "Sign in",
         newTo: "New to AKOYA?",
         createAccount: "Create your account",
      },
      ar: {
         title: "أكويّا بريميوم لخدمات الغسيل",
         signIn: "تسجيل الدخول إلى حسابك",
         emailLabel: "البريد الإلكتروني",
         emailPlaceholder: "بريدك الإلكتروني",
         passwordLabel: "كلمة المرور",
         passwordPlaceholder: "........",
         rememberMe: "تذكرني",
         forgetPassword: "نسيت كلمة المرور؟",
         signInBtn: "تسجيل الدخول",
         newTo: "جديد على أكويّا؟",
         createAccount: "أنشئ حسابك",
      },
   };

   const t = text[language];
   const isArabic = language === "ar";

   return (
      <>
         <div className="max-w-[1440px] mx-auto" dir={isArabic ? "rtl" : "ltr"}>
            <div className="min-h-screen bg-gradient-to-b from-[#f9f7f4] to-[#f1ece5] flex items-center justify-center p-4">
               <div className="w-full max-w-md bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 opacity-100 transform-none">
                  <div className="bg-[#1c1c1c] p-6 text-center">
                     <h2 className="text-2xl font-light tracking-wide text-[#d4af37]">
                        {t.title}
                     </h2>
                     <div className="mt-2 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
                     <p className="mt-2 text-gray-300 text-sm">{t.signIn}</p>
                  </div>
                  <div className="p-8">
                     <form>
                        <div className="mb-6">
                           <label
                              htmlFor="email"
                              className="block text-sm font-medium text-gray-700 mb-1"
                           >
                              {t.emailLabel}
                           </label>
                           <div className="relative">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                 <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-6 h-6 text-slate-700 dark:text-slate-200"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    role="img"
                                    aria-hidden="false"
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
                                 className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition duration-200"
                                 placeholder={t.emailPlaceholder}
                                 required
                              />
                           </div>
                        </div>
                        <div className="mb-6">
                           <label
                              htmlFor="password"
                              className="block text-sm font-medium text-gray-700 mb-1"
                           >
                              {t.passwordLabel}
                           </label>
                           <div className="relative">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                 <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-6 h-6 text-slate-700 dark:text-slate-200"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    role="img"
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
                                 placeholder={t.passwordPlaceholder}
                                 className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition duration-200"
                                 required
                              />
                           </div>
                        </div>
                        <div className="flex items-center justify-between gap-7  mb-6">
                           <div className="flex items-center">
                              <input
                                 type="checkbox"
                                 id="remember"
                                 className="h-4 w-4 text-[#D4AF37] focus:ring-[#D4AF37] border-gray-300 rounded"
                              />
                              <label
                                 htmlFor="remember"
                                 className="ml-2 block text-sm text-gray-700"
                              >
                                 {t.rememberMe}
                              </label>
                           </div>
                           <div className="text-sm">
                              <Link
                                 to={"/forgetPassword"}
                                 className="font-medium text-[#D4AF37] hover:text-yellow-600"
                              >
                                 {t.forgetPassword}
                              </Link>
                           </div>
                        </div>
                        <button
                           className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-[#D4AF37] to-[#F1C232] hover:from-[#C9A227] hover:to-[#E0B82D] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D4AF37] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform-none"
                           type="submit"
                        >
                           {t.signInBtn}
                        </button>
                     </form>
                     <div className="mt-6">
                        <div className="relative">
                           <div className="absolute inset-0 flex items-center">
                              <div className="w-full border-t border-gray-300"></div>
                           </div>
                           <div className="relative flex justify-center text-sm">
                              <span className="px-2 bg-white text-gray-500">
                                 {t.newTo}
                              </span>
                           </div>
                        </div>
                        <div className="mt-6 text-center">
                           <Link
                              className="font-medium text-[#D4AF37] hover:text-yellow-600 border-b border-transparent hover:border-[#D4AF37] transition duration-200"
                              to={"/signup"}
                           >
                              {t.createAccount}
                           </Link>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </>
   );
}

export default Login;

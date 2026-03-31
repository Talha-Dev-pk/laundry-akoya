import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

function Footer() {
   const { language } = useContext(LanguageContext);

   const text = {
      en: {
         description:
            "Luxury garment care redefined. Serving Doha's discerning clients with unparalleled quality and service.",
         servicesTitle: "Our Services",
         services: [
            "Premium Laundry",
            "Dry Cleaning",
            "Steam Pressing",
            "Fragrance Infusion",
            "Couture Care",
            "VIP Club",
         ],
         contactTitle: "Contact Us",
         address: "West Bay, Doha, Qatar",
         phone: "+974 1234 5678",
         email: "info@akoyalaundry.com",
         subscribeTitle: "Stay Updated",
         subscribeText: "Subscribe for exclusive offers and garment care tips.",
         placeholder: "Your email address",
         subscribeBtn: "Subscribe",
         privacy: "Privacy Policy",
         terms: "Terms of Services",
         sitemap: "Sitemap",
      },
      ar: {
         description:
            "إعادة تعريف العناية الفاخرة بالملابس. نخدم عملاء الدوحة المميزين بجودة وخدمة لا مثيل لهما.",
         servicesTitle: "خدماتنا",
         services: [
            "غسيل فاخر",
            "تنظيف جاف",
            "كي بالبخار",
            "تعطير الملابس",
            "العناية بالأزياء الراقية",
            "نادي كبار الشخصيات",
         ],
         contactTitle: "اتصل بنا",
         address: "المنطقة الغربية، الدوحة، قطر",
         phone: "+974 1234 5678",
         email: "info@akoyalaundry.com",
         subscribeTitle: "ابقَ على اطلاع",
         subscribeText: "اشترك للحصول على عروض حصرية ونصائح للعناية بالملابس.",
         placeholder: "أدخل بريدك الإلكتروني",
         subscribeBtn: "اشترك",
         privacy: "سياسة الخصوصية",
         terms: "شروط الخدمة",
         sitemap: "خريطة الموقع",
      },
   };

   const t = text[language];

   return (
      <footer
         dir={language === "ar" ? "rtl" : "ltr"}
         className="text-white border-t border-[#d4af37] bg-[#1c1c1c]"
      >
         <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div>
               <div className="flex items-center mb-6 justify-center md:justify-start">
                  <img
                     src="/imgs/companylogo.png"
                     alt="Company Logo"
                     className="w-36 h-12 mt-4"
                  />
               </div>
               <p className="text-white/70 mb-4 text-justify leading-relaxed">
                  {t.description}
               </p>
            </div>

            {/* Services */}
            <div>
               <h3 className="text-lg font-medium text-[#d4af37] mb-6 tracking-wider uppercase">
                  {t.servicesTitle}
               </h3>
               <ul className="space-y-3">
                  {t.services.map((service, index) => (
                     <li key={index}>
                        <a
                           href="/services"
                           className="flex items-center gap-2 transition-colors text-white hover:text-[#d4af37]"
                        >
                           <svg
                              className="w-3 h-3"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 strokeWidth={2}
                                 d="M9 5l7 7-7 7"
                              ></path>
                           </svg>
                           {service}
                        </a>
                     </li>
                  ))}
               </ul>
            </div>

            {/* Contact */}
            <div>
               <h3 className="text-lg font-medium text-[#d4af37] mb-6 tracking-wider uppercase">
                  {t.contactTitle}
               </h3>
               <address className="text-white not-italic space-y-3">
                  {/* Location */}
                  <div className="flex items-center gap-3">
                     <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5 text-[#d4af37]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5 9 6.343 9 8s1.343 3 3 3z"
                        />
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           d="M12 22s8-4.5 8-10a8 8 0 10-16 0c0 5.5 8 10 8 10z"
                        />
                     </svg>
                     <span>{t.address}</span>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-3">
                     <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5 text-[#d4af37]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.684l1.52 4.56a1 1 0 01-.27 1.06l-2.1 2.1a16 16 0 006.72 6.72l2.1-2.1a1 1 0 011.06-.27l4.56 1.52a1 1 0 01.684.95V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                     </svg>
                     <span>{t.phone}</span>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-3">
                     <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5 text-[#d4af37]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                     </svg>
                     <span>{t.email}</span>
                  </div>
               </address>
            </div>

            {/* Subscribe */}
            <div>
               <h3 className="text-lg font-medium text-[#d4af37] mb-6 tracking-wider uppercase">
                  {t.subscribeTitle}
               </h3>
               <p className="text-white mb-6">{t.subscribeText}</p>
               <form className="space-y-4">
                  <input
                     type="email"
                     placeholder={t.placeholder}
                     className="w-full px-4 py-3 bg-[#2c2c2c] border border-[#d4af37] rounded focus:outline-none focus:ring-1 placeholder-white text-white focus:ring-[#d4af37]"
                  />
                  <button className="w-full px-6 py-3 font-medium cursor-pointer text-[#1c1c1c] bg-[#d4af37] rounded transition-colors">
                     {t.subscribeBtn}
                  </button>
               </form>
            </div>
         </div>

         <div className="border-t border-[#d4af37]/10 py-6">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-white">
               <div></div>
               <div className="flex gap-6 mt-4 md:mt-0">
                  <p className="hover:text-[#d4af37] cursor-pointer transition-colors">
                     {t.privacy}
                  </p>
                  <p className="hover:text-[#d4af37] cursor-pointer transition-colors">
                     {t.terms}
                  </p>
                  <p className="hover:text-[#d4af37] cursor-pointer transition-colors">
                     {t.sitemap}
                  </p>
               </div>
            </div>
         </div>
      </footer>
   );
}

export default Footer;

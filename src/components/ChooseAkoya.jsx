import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { motion } from "framer-motion";

function ChooseAkoya() {
   const { language } = useContext(LanguageContext);

   const content = {
      en: {
         heading: "Why Choose",
         brand: "Akoya",
         features: [
            {
               title: "Personalized Service",
               text: "Tailored solutions for each garment with our expert fabric specialists",
            },
            {
               title: "Premium Quality",
               text: "We use only the finest eco-friendly detergents and state-of-the-art equipment",
            },
            {
               title: "Convenience",
               text: "24/7 booking with flexible pickup and delivery options",
            },
         ],
      },
      ar: {
         heading: "لماذا تختار",
         brand: "أكويا",
         features: [
            {
               title: "خدمة شخصية",
               text: "حلول مصممة خصيصًا لكل قطعة ملابس مع خبرائنا المتخصصين في الأقمشة",
            },
            {
               title: "جودة فائقة",
               text: "نستخدم فقط أفضل المنظفات الصديقة للبيئة والمعدات الحديثة",
            },
            {
               title: "راحة وسهولة",
               text: "حجز متاح على مدار الساعة مع خيارات استلام وتسليم مرنة",
            },
         ],
      },
   };

   const { heading, brand, features } = content[language];

   return (
      <section
         className={`py-20 px-6 md:px-16 lg:px-24 bg-white ${
            language === "ar" ? "text-right" : "text-left"
         }`}
      >
         <div className="max-w-7xl mx-auto">
            <motion.h2
               initial={{ opacity: 0, y: 100 }}
               transition={{ duration: 0.8 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: false }}
               className={`text-3xl md:text-4xl font-light text-center mb-16 ${
                  language === "ar" ? "font-arabic" : ""
               }`}
            >
               {heading} <span className="text-[#d4af37]">{brand}</span>
            </motion.h2>

            <motion.div
               initial={{ opacity: 0, y: 100 }}
               transition={{ duration: 0.8 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: false }}
               className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 ${
                  language === "ar" ? "direction-rtl" : ""
               }`}
            >
               {features.map((item, index) => (
                  <div
                     key={index}
                     className="bg-[#f8f5f2] p-8 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                     {/* Keep same icons */}
                     {index === 0 && (
                        <svg
                           xmlns="http://www.w3.org/2000/svg"
                           fill="currentColor"
                           viewBox="0 0 24 24"
                           className="text-[#d4af37] mx-auto mb-6"
                           height={40}
                           width={40}
                        >
                           <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4S8 5.79 8 8s1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h8.18a5.99 5.99 0 0 1-.18-1.5 5.98 5.98 0 0 1 1.22-3.63l-.04-.02c-.38-.27-.77-.51-1.18-.71zM20.3 14.3l-2.4 2.39-1.2-1.19a1 1 0 0 0-1.41 1.41l1.9 1.9a1 1 0 0 0 1.41 0l3.1-3.09a1 1 0 1 0-1.4-1.42z" />
                        </svg>
                     )}
                     {index === 1 && (
                        <svg
                           stroke="currentColor"
                           fill="currentColor"
                           strokeWidth={0}
                           viewBox="0 0 512 512"
                           className="text-[#d4af37] mx-auto mb-6"
                           height={40}
                           width={40}
                           xmlns="http://www.w3.org/2000/svg"
                        >
                           <path d="M466.5 83.7l-192-80a48.15 48.15 0 0 0-36.9 0l-192 80C27.7 91.1 16 108.6 16 128c0 198.5 114.5 335.7 221.5 380.3 11.8 4.9 25.1 4.9 36.9 0C360.1 472.6 496 349.3 496 128c0-19.4-11.7-36.9-29.5-44.3zM256.1 446.3l-.1-381 175.9 73.3c-3.3 151.4-82.1 261.1-175.8 307.7z"></path>
                        </svg>
                     )}
                     {index === 2 && (
                        <svg
                           xmlns="http://www.w3.org/2000/svg"
                           fill="currentColor"
                           viewBox="0 0 24 24"
                           className="text-[#d4af37] mx-auto mb-6"
                           height={40}
                           width={40}
                        >
                           <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0-1.5a8.5 8.5 0 1 1 0-17 8.5 8.5 0 0 1 0 17zm.75-12.75v4.25l3.5 2.1-.75 1.23L12 13V7.75h.75z" />
                        </svg>
                     )}

                     <h3
                        className={`text-xl font-medium mb-4 ${
                           language === "ar" ? "font-arabic" : ""
                        }`}
                     >
                        {item.title}
                     </h3>
                     <p
                        className={`text-[#2c2c2c] text-justify ${
                           language === "ar" ? "font-arabic" : ""
                        }`}
                     >
                        {item.text}
                     </p>
                  </div>
               ))}
            </motion.div>
         </div>
      </section>
   );
}

export default ChooseAkoya;

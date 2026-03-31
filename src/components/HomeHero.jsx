import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/useLanguage";

function HomeHero() {
   const { language } = useLanguage();

   // ✅ Hero content for both languages (static)
   const heroContents = {
      en: {
         heroHeading: "Precision Pressing",
         heroDisc: "Impeccable finishes for business and formalwear",
         bgImageURL: "/imgs/laundry1.jpg",
      },
      ar: {
         heroHeading: "كوي دقيق",
         heroDisc: "تشطيبات مثالية للملابس الرسمية وملابس العمل",
         bgImageURL: "/imgs/laundry1.jpg",
      },
   };

   // ✅ Select content based on current language
   const { heroHeading, heroDisc, bgImageURL } = heroContents[language] || heroContents.en;

   return (
      <section className="relative h-[100vh] w-full overflow-hidden">
         {/* ✅ Background Image */}
         <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${bgImageURL})` }}
         >
            <div className="absolute inset-0 bg-black/50"></div>
         </div>

         {/* ✅ Hero Text Content */}
         <div
            className={`relative z-10 flex flex-col items-center justify-center text-center h-full px-6 ${
               language === "ar" ? "font-arabic" : ""
            }`}
            dir={language === "ar" ? "rtl" : "ltr"}
         >
            <h1
               className={`text-4xl md:text-6xl font-light text-white mb-4 drop-shadow-lg ${
                  language === "ar" ? "tracking-normal" : "tracking-wide"
               }`}
            >
               {heroHeading}
            </h1>

            <p className="text-md md:text-2xl text-gray-200 mb-6 max-w-2xl leading-relaxed">
               {heroDisc}
            </p>

            <Link
               to="/book-now"
               className="px-6 py-3 bg-[#d4af37] text-white font-semibold rounded-full hover:bg-black hover:text-[#d4af37] transition-colors shadow-md"
            >
               {language === "ar" ? "جدولة الالتقاط" : "Schedule Pickup"}
            </Link>
         </div>
      </section>
   );
}

export default HomeHero;
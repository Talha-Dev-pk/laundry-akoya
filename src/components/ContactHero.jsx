import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

function ContactHero() {
  const { language } = useContext(LanguageContext);

  // ✅ Static hero content
  const heroContent = {
    en: {
      heroHeading: "Contact Akoya Laundry",
      heroDisc:
        "Premium laundry services tailored to your needs in Doha, Qatar",
      bgImg: "/imgs/laundry3.jpg",
    },
    ar: {
      heroHeading: "تواصل مع أكويا لغسيل الملابس",
      heroDisc: "خدمات غسيل فاخرة مصممة خصيصًا لتلبية احتياجاتك في الدوحة، قطر",
      bgImg: "/imgs/laundry3.jpg",
    },
  };

  const { heroHeading, heroDisc, bgImg } = heroContent[language];

  return (
    <div className="relative h-[100vh] flex items-center justify-center text-center overflow-hidden">
      {/* ✅ Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* ✅ Hero Content */}
      <div
        className={`relative z-10  rounded-2xl max-w-2xl text-white ${
          language === "ar" ? "text-right direction-rtl font-arabic" : ""
        }`}
      >
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-6 tracking-tight">
          {heroHeading}
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto text-[#d4af37]">
          {heroDisc}
        </p>
        <div className="mt-8 h-px bg-[#d4af37] w-32 mx-auto transform-none"></div>
      </div>
    </div>
  );
}

export default ContactHero;

import React from "react";
import { useLanguage } from "../context/useLanguage";

function AboutHero() {
  const { language } = useLanguage();

  // ✅ Static Background Image (laundry2)
  const bgImageURL = "/imgs/laundry2.jpg";

  // ✅ Text content for AboutHero
  const content = {
    en: {
      heading: "Luxury Laundry. Reimagined",
      subtitle: "Akoya Collection",
      button: "Schedule Your Pickup",
    },
    ar: {
      heading: "غسيل فاخر. بإعادة تصور",
      subtitle: "مجموعة أكويا",
      button: "حدد موعد الاستلام",
    },
  };

  const { heading, subtitle, button } = content[language];

  return (
    <section className="relative h-[100vh] min-h-150 overflow-hidden">
      {/* ✅ Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImageURL})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* ✅ Hero Text */}
      <div
        className={`relative z-10 flex flex-col justify-center items-center text-center h-full px-6 ${
          language === "ar" ? "font-arabic" : ""
        }`}
        dir={language === "ar" ? "rtl" : "ltr"}
      >
        <h1
          className={`text-4xl md:text-6xl font-light text-white mb-6 ${
            language === "ar" ? "tracking-normal" : "tracking-wide"
          }`}
        >
          {heading}
        </h1>

        <div className="flex items-center mb-8 opacity-100">
          <div className="w-16 h-px bg-[#d4af37] mx-6"></div>
          <p className="text-xl tracking-widest text-[#d4af37] uppercase">
            {subtitle}
          </p>
          <div className="w-16 h-px bg-[#d4af37] mx-6"></div>
        </div>

        <button className="bg-[#d4af37] hover:bg-[#c9a227] text-[#1c1c1c] px-8 py-3 rounded-full text-lg font-medium capitalize">
          {button}
        </button>
      </div>
    </section>
  );
}

export default AboutHero;

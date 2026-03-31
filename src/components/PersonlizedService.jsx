import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/useLanguage";

function PersonlizedService() {
   const { language } = useLanguage();

   // ✅ English & Arabic Content
   const content = {
      en: {
         heading: "Need Personalized Service?",
         description:
            "Our VIP concierge team is available 24/7 to handle special requests, delicate items, or bulk orders for businesses and residences.",
         button: "Contact Concierge",
      },
      ar: {
         heading: "هل تحتاج إلى خدمة مخصصة؟",
         description:
            "فريق الكونسيرج لدينا متاح على مدار الساعة طوال أيام الأسبوع للتعامل مع الطلبات الخاصة أو العناصر الحساسة أو الطلبات الكبيرة للشركات والمنازل.",
         button: "اتصل بالكونسيرج",
      },
   };

   // ✅ Select content based on language
   const t = language === "ar" ? content.ar : content.en;

   return (
      <section
         className={`bg-[#1c1c1c] py-20 px-6 md:px-16 lg:px-24 text-center ${
            language === "ar" ? "font-[Tajawal]" : ""
         }`}
         dir={language === "ar" ? "rtl" : "ltr"}
      >
         <div className="max-w-4xl mx-auto opacity-100 transform-none">
            <h3 className="text-2xl md:text-3xl font-light text-[#d4af37] mb-6">
               {t.heading}
            </h3>
            <p className="text-white mb-8">{t.description}</p>
            <Link
               to={"/contact"}
               className="rounded-full px-8 py-3 bg-[#d4af37] font-medium flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
            >
               {t.button}
            </Link>
         </div>
      </section>
   );
}

export default PersonlizedService;

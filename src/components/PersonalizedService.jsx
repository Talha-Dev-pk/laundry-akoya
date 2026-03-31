import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguage } from "../context/useLanguage";

function PersonalizedService() {
   const { language } = useLanguage();

   // ✅ English & Arabic Texts
   const content = {
      en: {
         heading: "Need Personalized Service?",
         description:
            "Our VIP concierge team is available 24/7 to handle special requests, delicate items, or bulk orders for businesses and residences. Experience luxury care tailored just for you.",
         button: "Contact Concierge",
      },
      ar: {
         heading: "هل تحتاج إلى خدمة مخصصة؟",
         description:
            "فريق الكونسيرج لدينا متاح على مدار الساعة طوال أيام الأسبوع للتعامل مع الطلبات الخاصة أو العناصر الحساسة أو الطلبات الكبيرة للشركات والمنازل. استمتع بخدمة فاخرة مصممة خصيصًا لك.",
         button: "اتصل بالكونسيرج",
      },
   };

   const t = language === "ar" ? content.ar : content.en;

   const fadeUp = {
      hidden: { opacity: 0, y: 40 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
   };

   return (
      <section
         className={`bg-[#1c1c1c] py-24 px-6 md:px-16 lg:px-24 text-center overflow-hidden ${
            language === "ar" ? "font-[Tajawal] direction-rtl" : ""
         }`}
         dir={language === "ar" ? "rtl" : "ltr"}
      >
         <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="max-w-3xl mx-auto"
         >
            <h2 className="text-3xl md:text-4xl font-light mb-6 text-[#d4af37] tracking-tight">
               {t.heading}
            </h2>
            <p className="text-white text-justify text-base md:text-lg mb-10 leading-relaxed">
               {t.description}
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
               <Link
                  to="/contact"
                  className="px-10 py-4 bg-[#d4af37] text-[#1c1c1c] rounded-full font-semibold inline-flex items-center justify-center gap-2 hover:bg-white hover:shadow-lg hover:text-black transition-all duration-300"
               >
                  {t.button}
               </Link>
            </motion.div>
         </motion.div>
      </section>
   );
}

export default PersonalizedService;

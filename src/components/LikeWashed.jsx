import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LanguageContext } from "../context/LanguageContext";

function LikeWashed() {
   const { language } = useContext(LanguageContext);

   const text = {
      en: {
         heading: "How Would You Like It Washed?",
         subheading: "choose your experience",
         standardTitle: "Standard Wash",
         standardDesc:
            "Our signature 48-hour service with gentle cleaning, eco-friendly detergents, and basic folding.",
         expressTitle: "Express Wash",
         expressDesc:
            "Need it fast? Get 24-hour turnaround, priority processing, and premium care.",
         from: "From",
         currency: "QAR",
         continue: "Continue to Garment Selection",
      },
      ar: {
         heading: "كيف تود أن يتم غسيل ملابسك؟",
         subheading: "اختر تجربتك",
         standardTitle: "غسيل عادي",
         standardDesc:
            "خدمة مميزة خلال 48 ساعة باستخدام منظفات صديقة للبيئة وتنظيف لطيف وطي بسيط.",
         expressTitle: "غسيل سريع",
         expressDesc:
            "هل أنت بحاجة إلى السرعة؟ نقدم خدمة خلال 24 ساعة، معالجة أولوية ورعاية فاخرة.",
         from: "ابتداءً من",
         currency: "ريال",
         continue: "المتابعة لاختيار الملابس",
      },
   };

   const t = text[language];

   // Animation variants
   const fadeUp = {
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
   };

   return (
      <section
         className="bg-white py-16 px-6 overflow-hidden md:px-20"
         dir={language === "ar" ? "rtl" : "ltr"}
      >
         {/* Heading */}
         <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="text-center mb-16"
         >
            <h2 className="text-4xl md:text-5xl font-light text-[#1c1c1c] mb-3 tracking-tight">
               {t.heading}
            </h2>
            <div className="flex justify-center items-center">
               <div className="w-12 h-px bg-[#d4af37] mx-4"></div>
               <p className="text-lg text-[#d4af37] tracking-widest font-medium uppercase">
                  {t.subheading}
               </p>
               <div className="w-12 h-px bg-[#d4af37] mx-4"></div>
            </div>
         </motion.div>

         {/* Options Grid */}
         <div className="grid md:grid-cols-2 gap-12">
            {/* Standard Wash */}
            <motion.div
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true, amount: 0.3 }}
               variants={fadeUp}
               className="bg-[#f5e1da] p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
               <h3 className="text-2xl font-semibold text-[#1c1c1c] mb-3">
                  {t.standardTitle}
               </h3>
               <p className="text-[#2c2c2c] mb-3 text-justify leading-relaxed">
                  {t.standardDesc}
               </p>
               <div className="font-medium text-lg text-[#d4af37]">
                  {t.from} 50 {t.currency}
               </div>
            </motion.div>

            {/* Express Wash */}
            <motion.div
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true, amount: 0.3 }}
               variants={fadeUp}
               className="bg-[#f5e1da] p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
               <h3 className="text-2xl font-semibold text-[#1c1c1c] mb-3">
                  {t.expressTitle}
               </h3>
               <p className="text-[#2c2c2c] mb-3 text-justify leading-relaxed">
                  {t.expressDesc}
               </p>
               <div className="font-medium text-lg text-[#d4af37]">
                  {t.from} 80 {t.currency}
               </div>
            </motion.div>
         </div>

         {/* Continue Button */}
         <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="mt-16 flex justify-center"
         >
            <Link
               to="/services"
               className="bg-[#d4af37] text-[#1c1c1c] font-semibold px-2 md:px-8 py-4 rounded-full shadow-md hover:shadow-xl hover:bg-black hover:text-white transition-all duration-300 w-80 flex justify-center items-center"
            >
               {t.continue}
            </Link>
         </motion.div>
      </section>
   );
}

export default LikeWashed;

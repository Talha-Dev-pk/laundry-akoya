import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguage } from "../context/useLanguage";

function HomeMainSection() {
   const { language } = useLanguage();

   // ✅ Animation Variants
   const fadeUp = {
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
   };

   const staggerContainer = {
      hidden: {},
      visible: {
         transition: {
            staggerChildren: 0.2, // stagger the animation of children
         },
      },
   };

   // ✅ Service Cards (English + Arabic)
   const services = {
      en: [
         {
            icon: "👔",
            title: "The Platinum Care",
            desc: "Our highest tier service for your most precious garments. Hand-washed, steamed, and wrapped in protective tissue.",
            linkText: "Discover",
         },
         {
            icon: "✨",
            title: "Executive Collection",
            desc: "Precision care for business attire. Perfect creases, stain removal, and fabric revitalization for your professional image.",
            linkText: "Discover",
         },
         {
            icon: "🧵",
            title: "Couture Preservation",
            desc: "Specialized care for designer pieces and delicate fabrics. Museum-quality cleaning to maintain texture and color integrity.",
            linkText: "Discover",
         },
      ],
      ar: [
         {
            icon: "👔",
            title: "العناية البلاتينية",
            desc: "خدمتنا الأعلى جودة لملابسك الثمينة. غسل يدوي، وكَيّ بالبخار، وتغليف بورق واقٍ للحفاظ على الفخامة.",
            linkText: "اكتشف",
         },
         {
            icon: "✨",
            title: "المجموعة التنفيذية",
            desc: "عناية دقيقة بملابس العمل. إزالة البقع، وإحياء الأقمشة، والحفاظ على أناقتك المهنية.",
            linkText: "اكتشف",
         },
         {
            icon: "🧵",
            title: "حفظ الأزياء الراقية",
            desc: "رعاية متخصصة للقطع المصممة والأقمشة الحساسة. تنظيف بجودة المتاحف للحفاظ على الملمس واللون.",
            linkText: "اكتشف",
         },
      ],
   };

   const content = services[language] || services.en;

   return (
      <motion.div
         variants={staggerContainer}
         initial="hidden"
         whileInView="visible"
         viewport={{ once: true, amount: 0.3 }}
         className={`${language === "ar" ? "font-arabic" : ""}`}
         dir={language === "ar" ? "rtl" : "ltr"}
      >
         {/* ✅ Heading */}
         <motion.div variants={fadeUp} className="text-center mb-8 mt-15">
            <h2 className="text-3xl md:text-4xl font-light text-[#1c1c1c] mb-3 tracking-tight">
               {language === "ar" ? "خدماتنا" : "Our Services"}
            </h2>
            <div className="flex justify-center items-center">
               <div className="w-12 h-px bg-[#d4af37] mx-4"></div>
               <p className="text-lg text-[#d4af37] tracking-widest font-medium uppercase">
                  {language === "ar"
                     ? "العناية بالملابس الفاخرة"
                     : "Luxury Garment Care"}
               </p>
               <div className="w-12 h-px bg-[#d4af37] mx-4"></div>
            </div>
         </motion.div>

         {/* ✅ Services Grid */}
         <motion.div
            variants={fadeUp}
            className={`grid md:grid-cols-3 gap-8 lg:gap-12 px-5 lg:px-25`}
         >
            {content.map((item, index) => (
               <motion.div
                  key={index}
                  variants={fadeUp}
                  className="relative group"
               >
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#1c1c1c] opacity-80 rounded-2xl z-10"></div>
                  <div className="absolute inset-0 border border-[#ffffff20] pointer-events-none rounded-2xl"></div>
                  <img
                     src="/imgs/dryCleaning.jpg"
                     alt={item.title}
                     className="w-full h-80 object-cover rounded-2xl brightness-95 group-hover:brightness-105 transition-all duration-500"
                  />
                  <div className="absolute bottom-0 left-0 text-left pl-6 z-20 w-full pb-10">
                     <div className="text-4xl mb-3 w-14 h-14 flex items-center justify-center shadow-lg rounded-full text-white bg-[#d4af37]">
                        {item.icon}
                     </div>
                     <h3 className="text-2xl font-medium text-white mb-2">
                        {item.title}
                     </h3>
                     <p className="text-sm text-justify leading-relaxed text-white">
                        {item.desc}
                     </p>
                     <Link
                        to="/services"
                        className="mt-4 px-6 py-2 bg-[#d4af37] text-[#1c1c1c] rounded-full text-sm hover:bg-black hover:text-white font-medium flex items-center gap-2 w-fit"
                     >
                        {item.linkText}
                     </Link>
                  </div>
               </motion.div>
            ))}
         </motion.div>

         {/* ✅ Bottom Button */}
         <motion.div
            variants={fadeUp}
            className="text-center mt-16 opacity-100 pb-25"
         >
            <Link
               to="/services"
               className="px-8 py-3 border w-60 flex justify-center items-center border-[#1c1c1c] text-[#1c1c1c] rounded-full hover:bg-[#1c1c1c] hover:text-white transition-all duration-300 mx-auto gap-2"
            >
               {language === "ar"
                  ? "عرض جميع المجموعات"
                  : "View All Collection"}
            </Link>
         </motion.div>
      </motion.div>
   );
}

export default HomeMainSection;

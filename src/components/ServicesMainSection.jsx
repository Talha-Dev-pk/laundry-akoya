import { motion } from "framer-motion";
import React, { useContext, useState } from "react";
import { LanguageContext } from "../context/LanguageContext";

function MainSection() {
   const { language } = useContext(LanguageContext);
   const [activeFilter, setActiveFilter] = useState("All");

   // English and Arabic data
   const content = {
      en: {
         heading: "Our Services",
         subtitle: "luxury garment care",
         filters: [
            "All",
            "Dry Clean",
            "Pressing",
            "Specialty",
            "Traditional",
            "Express",
            "Add-on",
         ],
         items: [
            {
               imgURL: "/imgs/dryCleaning.jpg",
               cardHeading: "Dry Cleaning",
               cardDisc:
                  "Expert care for suits and delicate fabrics using eco-friendly solvents",
               servicesCharges: "From 6 QAR",
               category: "Dry Clean",
            },
            {
               imgURL: "/imgs/exectivePressing.jpg",
               cardHeading: "Executive Pressing",
               cardDisc:
                  "Crisp finishes for business attire with precision steam technology",
               servicesCharges: "From 3 QAR",
               category: "Pressing",
            },
            {
               imgURL: "/imgs/care.jpg",
               cardHeading: "Couture Care",
               cardDisc:
                  "Hand-cleaning for designer garments and delicate fabrics",
               servicesCharges: "From 7 QAR",
               category: "Specialty",
            },
         ],
         orderText: "Order +",
      },
      ar: {
         heading: "خدماتنا",
         subtitle: "العناية الفاخرة بالملابس",
         filters: [
            "الكل",
            "تنظيف جاف",
            "كيّ",
            "خدمة خاصة",
            "تقليدية",
            "سريعة",
            "إضافية",
         ],
         items: [
            {
               imgURL: "/imgs/dryCleaning.jpg",
               cardHeading: "التنظيف الجاف",
               cardDisc:
                  "عناية احترافية للبدلات والأقمشة الحساسة باستخدام مواد صديقة للبيئة",
               servicesCharges: "ابتداءً من 6 ريال",
               category: "تنظيف جاف",
            },
            {
               imgURL: "/imgs/exectivePressing.jpg",
               cardHeading: "كيّ تنفيذي",
               cardDisc: "لمسة نهائية أنيقة لملابس العمل بتقنية البخار الدقيقة",
               servicesCharges: "ابتداءً من 3 ريال",
               category: "كيّ",
            },
            {
               imgURL: "/imgs/care.jpg",
               cardHeading: "رعاية الأزياء الفاخرة",
               cardDisc: "تنظيف يدوي للملابس المصممة والأقمشة الدقيقة",
               servicesCharges: "ابتداءً من 7 ريال",
               category: "خدمة خاصة",
            },
         ],
         orderText: "اطلب الآن +",
      },
   };

   const t = content[language];

   const fadeUp = {
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
   };

   // ✅ Filtered Items
   const filteredItems =
      activeFilter === "All" || activeFilter === "الكل"
         ? t.items
         : t.items.filter((item) => item.category === activeFilter);

   return (
      <section
         className={`py-24 px-6 md:px-16 lg:px-24 relative overflow-hidden ${
            language === "ar" ? "text-right font-[Cairo]" : "text-left"
         }`}
      >
         <div className="max-w-7xl mx-auto relative">
            {/* Heading */}
            <motion.div
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true, amount: 0.3 }}
               variants={fadeUp}
               className="text-center mb-16"
            >
               <h2 className="text-3xl md:text-4xl font-light text-[#1c1c1c] mb-3 tracking-tight">
                  {t.heading}
               </h2>
               <div className="flex justify-center items-center">
                  <div className="w-12 h-px bg-[#d4af37] mx-4"></div>
                  <p className="text-lg text-[#d4af37] tracking-widest font-medium uppercase">
                     {t.subtitle}
                  </p>
                  <div className="w-12 h-px bg-[#d4af37] mx-4"></div>
               </div>
            </motion.div>

            {/* Filter Buttons */}
            <motion.div
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true, amount: 0.3 }}
               variants={fadeUp}
               className={`flex flex-wrap justify-center gap-2 mb-12 ${
                  language === "ar" ? "flex-row-reverse" : ""
               }`}
            >
               {t.filters.map((btn, i) => (
                  <button
                     key={i}
                     onClick={() => setActiveFilter(btn)}
                     className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-colors ${
                        activeFilter === btn
                           ? "bg-black text-[#d4af37]"
                           : "bg-[#d4af37] text-white hover:bg-black hover:text-[#d4af37]"
                     }`}
                  >
                     {btn}
                  </button>
               ))}
            </motion.div>

            {/* Service Cards */}
            <div
               className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 ${
                  language === "ar" ? "direction-rtl" : ""
               }`}
            >
               {filteredItems.map((item, index) => (
                  <motion.div
                     key={index}
                     initial="hidden"
                     whileInView="visible"
                     viewport={{ once: true, amount: 0.2 }}
                     variants={fadeUp}
                     className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                  >
                     <div className="overflow-hidden">
                        <img
                           src={item.imgURL}
                           alt={item.cardHeading}
                           className="w-full h-48 object-cover transform transition-transform duration-500 hover:scale-110"
                        />
                     </div>

                     <div className="p-6">
                        <div
                           className={`flex justify-between items-center mb-3 ${
                              language === "ar" ? "flex-row-reverse" : ""
                           }`}
                        >
                           <h3 className="text-lg font-semibold text-gray-900">
                              {item.cardHeading}
                           </h3>
                           <p className="text-[#d4af37] text-sm font-medium">
                              {item.servicesCharges}
                           </p>
                        </div>

                        <p className="text-sm text-justify text-gray-600 mb-5">
                           {item.cardDisc}
                        </p>

                        <hr className="border-gray-300 mb-5" />

                        <button className="w-full py-2 rounded-lg bg-[#d4af37] text-white font-medium hover:bg-black hover:text-[#d4af37] transition-colors">
                           {t.orderText}
                        </button>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>
   );
}

export default MainSection;

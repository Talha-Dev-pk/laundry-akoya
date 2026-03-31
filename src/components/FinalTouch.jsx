import React, { useContext, useState } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { motion } from "framer-motion";

function FinalTouch() {
   const { language } = useContext(LanguageContext);
   const [selectedCard, setSelectedCard] = useState(null); // ✅ Track which card is active

   const content = {
      en: {
         sectionTitle: "The Final Touch",
         sectionSub: "Packing Options",
         items: [
            {
               cardHeading: "Plastic Wrap",
               imgURL: "/imgs/kurta.jpg",
               cardDisc:
                  "Crystal-clear protective wrapping with our embossed gold seal for discreet luxury.",
               listItems: [
                  "Medical-grade transparency",
                  "Anti-static interior",
                  "Recyclable material",
                  "Tamper-evident closure",
               ],
            },
            {
               cardHeading: "Luxury Fabric Wrap",
               imgURL: "/imgs/kurta.jpg",
               cardDisc:
                  "Cashmere-lined protective casing with magnetic closure and monogram option.",
               listItems: [
                  "Soft cashmere lining",
                  "Custom monogram option",
                  "Recyclable material",
                  "Magnetic closure",
               ],
            },
            {
               cardHeading: "Premium Gift Box",
               imgURL: "/imgs/kurta.jpg",
               cardDisc:
                  "Handcrafted wooden presentation case with velvet interior and scent capsule.",
               listItems: [
                  "Velvet interior",
                  "Scent capsule",
                  "Sustainable wood",
                  "Elegant gold detailing",
               ],
            },
         ],
      },

      ar: {
         sectionTitle: "اللمسة الأخيرة",
         sectionSub: "خيارات التغليف",
         items: [
            {
               cardHeading: "غلاف بلاستيكي",
               imgURL: "/imgs/kurta.jpg",
               cardDisc:
                  "تغليف شفاف فائق الوضوح مع ختم ذهبي محفور لرفاهية متقنة.",
               listItems: [
                  "شفافية عالية الجودة",
                  "داخلي مضاد للكهرباء الساكنة",
                  "مواد قابلة لإعادة التدوير",
                  "إغلاق مقاوم للعبث",
               ],
            },
            {
               cardHeading: "غلاف قماشي فاخر",
               imgURL: "/imgs/kurta.jpg",
               cardDisc:
                  "غلاف مبطن بالكشمير مع إغلاق مغناطيسي وخيار حفر الاسم.",
               listItems: [
                  "بطانة كشمير ناعمة",
                  "خيار حفر الاسم",
                  "مواد قابلة لإعادة التدوير",
                  "إغلاق مغناطيسي",
               ],
            },
            {
               cardHeading: "علبة هدايا فاخرة",
               imgURL: "/imgs/kurta.jpg",
               cardDisc:
                  "علبة خشبية فاخرة يدوية الصنع بداخل مخملي وكبسولة عطرية.",
               listItems: [
                  "داخل مخملي",
                  "كبسولة عطرية",
                  "خشب مستدام",
                  "تفاصيل ذهبية أنيقة",
               ],
            },
         ],
      },
   };

   const t = content[language];

   const fadeUp = {
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
   };

   const staggerContainer = {
      hidden: {},
      visible: { transition: { staggerChildren: 0.2 } },
   };

   return (
      <motion.section
         className={`bg-[#faf9f7] py-12 px-6 md:px-16 lg:px-24 relative overflow-hidden ${
            language === "ar" ? "text-right" : "text-left"
         }`}
         dir={language === "ar" ? "rtl" : "ltr"}
         variants={staggerContainer}
         initial="hidden"
         whileInView="visible"
         viewport={{ once: true, amount: 0.3 }}
      >
         <div className="max-w-7xl mx-auto relative">
            {/* Section Header */}
            <motion.div variants={fadeUp} className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-3 text-[#1c1c1c]">
                  {t.sectionTitle}
               </h2>
               <div className="flex justify-center items-center">
                  <div className="w-12 h-px bg-[#d4af37] mx-4"></div>
                  <p className="text-lg text-[#d4af37] tracking-widest font-medium uppercase">
                     {t.sectionSub}
                  </p>
                  <div className="w-12 h-px bg-[#d4af37] mx-4"></div>
               </div>
            </motion.div>

            {/* Cards Grid */}
            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
               {t.items.map((item, index) => {
                  const isActive = selectedCard === index;

                  return (
                     <motion.div
                        key={index}
                        variants={fadeUp}
                        className="relative group"
                        onClick={() => setSelectedCard(index)} // ✅ Set active card on click
                     >
                        <div
                           className={`bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer transition-all duration-300 h-full flex flex-col ${
                              isActive
                                 ? "ring-4 ring-[#D4AF37]"
                                 : "ring-1 ring-transparent hover:ring-[#d4af37]/60"
                           }`}
                        >
                           {/* Image */}
                           <div className="relative h-64 sm:h-72 md:h-80 lg:h-96 overflow-hidden">
                              <img
                                 src={item.imgURL}
                                 alt={item.cardHeading}
                                 className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                              <div className="absolute bottom-4 left-4">
                                 <span className="px-4 py-1.5 rounded-full text-sm font-medium tracking-wide shadow-md bg-[rgb(28,28,28)] text-[rgb(212,175,55)]">
                                    {language === "ar"
                                       ? "مُتضمَّن"
                                       : "Included"}
                                 </span>
                              </div>
                           </div>

                           {/* Text */}
                           <div className="p-6 flex flex-grow flex-col">
                              <h3 className="text-xl font-medium mb-2 text-[#1c1c1c]">
                                 {item.cardHeading}
                              </h3>
                              <p className="text-[#2c2c2c] text-justify mb-4 text-sm leading-relaxed">
                                 {item.cardDisc}
                              </p>

                              {/* Features List */}
                              <div className="mt-auto space-y-2.5">
                                 {item.listItems.map((list, i) => (
                                    <div key={i} className="flex items-start">
                                       <svg
                                          className="w-4 h-4 text-[#D4AF37] mt-0.5 mr-2.5 flex-shrink-0"
                                          fill="none"
                                          stroke="currentColor"
                                          viewBox="0 0 24 24"
                                       >
                                          <path
                                             strokeLinecap="round"
                                             strokeLinejoin="round"
                                             strokeWidth="2"
                                             d="M5 13l4 4L19 7"
                                          />
                                       </svg>
                                       <span className="text-sm text-[#1C1C1C] leading-tight">
                                          {list}
                                       </span>
                                    </div>
                                 ))}
                              </div>
                           </div>

                           {/* Bottom Line */}
                           <div className="p-6">
                              <div
                                 className="w-full"
                                 style={{
                                    height: "4px",
                                    backgroundColor: "rgb(212, 175, 55)",
                                 }}
                              ></div>
                           </div>

                           {/* Ribbon — only show if selected */}
                           {isActive && (
                              <div
                                 className="absolute -top-3 -right-8 bg-[#D4AF37] text-white px-8 py-1 font-medium text-xs shadow-lg"
                                 style={{
                                    fontFamily: "'Playfair Display', serif",
                                    transform: "rotate(-45deg)",
                                 }}
                              >
                                 {language === "ar" ? "مُختار" : "SELECTED"}
                              </div>
                           )}
                        </div>
                     </motion.div>
                  );
               })}
            </div>
         </div>
      </motion.section>
   );
}

export default FinalTouch;

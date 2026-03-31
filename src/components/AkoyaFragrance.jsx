import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LanguageContext } from "../context/LanguageContext";

function AkoyaFragrance() {
   const { language } = useContext(LanguageContext);

   const text = {
      en: {
         sectionTitle: "Akoya Signature Fragrances",
         sectionSubtitle:
            "Premium scents crafted to elevate your laundry experience",
         buttonLabel: "Add",
         items: [
            {
               cardHeading: "Maknoun",
               imgURL: "/imgs/maknoun.jpg",
               cardDisc:
                  "A luxurious fragrance that embodies the charm of a confident man. A refined blend of fresh fruits, elegant florals, and a warm base of musk and amber, leaving an unforgettable signature.",
               serviceCharges: "7 QAR",
            },
            {
               cardHeading: "Mad",
               imgURL: "/imgs/mad.jpg",
               cardDisc:
                  "A powerful masculine fragrance that radiates prestige and luxury. Its unique composition blends saffron, jasmine, and incense, with a leathery amber base for a timeless presence.",
               serviceCharges: "7 QAR",
            },
            {
               cardHeading: "Lulwa",
               imgURL: "/imgs/lulwa.jpg",
               cardDisc:
                  "The fragrance of radiant femininity, combining modern freshness with timeless elegance. A stunning blend of bergamot, ginger, and patchouli with a soft musky touch, leaving a memorable sparkle.",
               serviceCharges: "7 QAR",
            },
            {
               cardHeading: "Sadf",
               imgURL: "/imgs/sadf.jpg",
               cardDisc:
                  "A refreshing fragrance for both men and women, featuring bright citrus notes, warm ginger, and ambergris for an elegant and long-lasting touch.",
               serviceCharges: "7 QAR",
            },
         ],
      },
      ar: {
         sectionTitle: "عطور أكويا المميزة",
         sectionSubtitle: "عطور فاخرة مصممة لإضفاء لمسة راقية على تجربة غسيلك",
         buttonLabel: "أضف",
         items: [
            {
               cardHeading: "مكنون",
               imgURL: "/imgs/maknoun.jpg",
               cardDisc:
                  "عطر فاخر يجسد جاذبية الرجل الواثق. مزيج راقٍ من الفواكه الطازجة والزهور الأنيقة وقاعدة دافئة من المسك والعنبر، يترك توقيعًا لا يُنسى.",
               serviceCharges: "٧ ريال قطري",
            },
            {
               cardHeading: "ماد",
               imgURL: "/imgs/mad.jpg",
               cardDisc:
                  "عطر رجالي قوي يعكس الفخامة والرقي. تركيبته الفريدة تمزج بين الزعفران والياسمين والبخور مع قاعدة جلدية عنبرية لحضور خالد.",
               serviceCharges: "٧ ريال قطري",
            },
            {
               cardHeading: "لؤلؤة",
               imgURL: "/imgs/lulwa.jpg",
               cardDisc:
                  "عطر الأنوثة المشرقة، يجمع بين الانتعاش العصري والأناقة الكلاسيكية. مزيج رائع من البرغموت والزنجبيل والبتشولي مع لمسة ناعمة من المسك، يترك بريقًا لا يُنسى.",
               serviceCharges: "٧ ريال قطري",
            },
            {
               cardHeading: "صدف",
               imgURL: "/imgs/sadf.jpg",
               cardDisc:
                  "عطر منعش يناسب الرجال والنساء، يتميز بنفحات الحمضيات المشرقة والزنجبيل الدافئ والعنبر الرمادي لملمس أنيق يدوم طويلًا.",
               serviceCharges: "٧ ريال قطري",
            },
         ],
      },
   };

   const t = text[language];

   // ✅ Animation Variants
   const fadeUp = {
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
   };

   const staggerContainer = {
      hidden: {},
      visible: {
         transition: { staggerChildren: 0.2 },
      },
   };

   return (
      <motion.section
         dir={language === "ar" ? "rtl" : "ltr"}
         className="py-12 bg-gray-100 px-4 md:px-12"
         variants={staggerContainer}
         initial="hidden"
         whileInView="visible"
         viewport={{ once: true, amount: 0.1 }}
      >
         {/* Heading */}
         <motion.div variants={fadeUp} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
               {t.sectionTitle}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
               {t.sectionSubtitle}
            </p>
         </motion.div>

         {/* Cards Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.items.map((item, index) => (
               <motion.div
                  key={index}
                  variants={fadeUp}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden transition-shadow duration-300 hover:shadow-xl flex flex-col"
               >
                  <img
                     src={item.imgURL}
                     alt={item.cardHeading}
                     className="w-full h-48 object-cover"
                  />
                  <div className="p-5 flex flex-col flex-grow">
                     <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        {item.cardHeading}
                     </h3>
                     <p className="text-sm text-gray-600 mb-4 flex-grow">
                        {item.cardDisc}
                     </p>
                     <div className="flex justify-between items-center mt-auto">
                        <span className="text-lg font-bold text-[#d4af37]">
                           {item.serviceCharges}
                        </span>
                        <Link
                           to="/book-now"
                           className="px-4 py-1 text-white rounded-full text-sm hover:bg-black hover:text-white hover:opacity-90 transition bg-[#d4af37]"
                        >
                           {t.buttonLabel}
                        </Link>
                     </div>
                  </div>
               </motion.div>
            ))}
         </div>
      </motion.section>
   );
}

export default AkoyaFragrance;

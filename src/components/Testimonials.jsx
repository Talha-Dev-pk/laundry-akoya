import React, { useEffect, useState, useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion"; // ✅ Added import

function Testimonials() {
   const { language } = useContext(LanguageContext);

   const content = {
      en: {
         title: "Loved by Doha's Finest",
         subtitle: "CLIENT TESTIMONIALS",
         btn: "Join Our Discerning Clients",
         testimonials: [
            {
               name: "Sheikha Al-Thani",
               role: "Fashion Designer",
               image: "/imgs/user1.webp",
               text: `"Akoya's attention to detail is unmatched. My delicate couture pieces return looking better than when they were new. The only service I trust with my collection."`,
            },
            {
               name: "Omar Bin Khalid",
               role: "Luxury Boutique Owner",
               image: "/imgs/user2.webp",
               text: `"Their professionalism and quality are exceptional. Each item feels like it has been handled with care and expertise beyond expectations."`,
            },
            {
               name: "Fatima Al-Zahra",
               role: "Stylist & Influencer",
               image: "/imgs/user3.webp",
               text: `"I adore how Akoya maintains both fragrance and freshness. It's not just cleaning — it's a premium experience that truly feels luxurious."`,
            },
         ],
      },
      ar: {
         title: "محبوب من قبل نخبة الدوحة",
         subtitle: "آراء العملاء",
         btn: "انضم إلى عملائنا المميزين",
         testimonials: [
            {
               name: "الشيخة آل ثاني",
               role: "مصممة أزياء",
               image: "/imgs/user1.webp",
               text: `"اهتمام أكويا بالتفاصيل لا مثيل له. تعود قطع الأزياء الراقية الخاصة بي أجمل مما كانت عليه من قبل. الخدمة الوحيدة التي أثق بها."`,
            },
            {
               name: "عمر بن خالد",
               role: "مالك بوتيك فاخر",
               image: "/imgs/user2.webp",
               text: `"احترافيتهم وجودتهم استثنائية. يتم التعامل مع كل قطعة بعناية وخبرة تفوق التوقعات."`,
            },
            {
               name: "فاطمة الزهراء",
               role: "مصممة أزياء ومؤثرة",
               image: "/imgs/user3.webp",
               text: `"أحب كيف تحافظ أكويا على العطر والانتعاش معاً. ليست مجرد خدمة تنظيف — إنها تجربة فاخرة بحق."`,
            },
         ],
      },
   };

   const { title, subtitle, btn, testimonials } = content[language];
   const [current, setCurrent] = useState(0);

   useEffect(() => {
      const interval = setInterval(() => {
         setCurrent((prev) => (prev + 1) % testimonials.length);
      }, 4000);
      return () => clearInterval(interval);
   }, [testimonials.length]);

   // ✅ Animation variants
   const fadeUp = {
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
   };

   const stagger = {
      hidden: {},
      visible: { transition: { staggerChildren: 0.2 } },
   };

   return (
      <motion.section
         className={`bg-[#faf9f7] py-16 px-6 flex justify-center items-center ${
            language === "ar" ? "text-right" : "text-left"
         }`}
         dir={language === "ar" ? "rtl" : "ltr"}
         variants={stagger}
         initial="hidden"
         whileInView="visible"
         viewport={{ once: true, amount: 0.3 }}
      >
         <div className="max-w-3xl w-full">
            {/* Header */}
            <motion.div variants={fadeUp} className="text-center mb-8">
               <h2 className="text-3xl md:text-4xl font-light text-[#1c1c1c] mb-3 tracking-tight">
                  {title}
               </h2>
               <div className="flex justify-center items-center">
                  <div className="w-12 h-px bg-[#d4af37] mx-4"></div>
                  <p className="text-lg text-[#d4af37] tracking-widest font-medium uppercase">
                     {subtitle}
                  </p>
                  <div className="w-12 h-px bg-[#d4af37] mx-4"></div>
               </div>
            </motion.div>

            {/* Testimonial Card */}

            <AnimatePresence mode="wait">
               <motion.div
                  key={current}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, y: -30, transition: { duration: 0.5 } }}
                  className="bg-white shadow-lg rounded-2xl p-8 md:p-10 transition-all duration-700 ease-in-out"
               >
                  {/* Stars */}
                  <div className="flex text-[#d4af37] mb-4">
                     {[...Array(5)].map((_, i) => (
                        <svg
                           key={i}
                           xmlns="http://www.w3.org/2000/svg"
                           fill="currentColor"
                           viewBox="0 0 24 24"
                           className="w-5 h-5"
                        >
                           <path d="M12 .587l3.668 7.429L24 9.748l-6 5.848L19.335 24 12 20.011 4.665 24 6 15.596 0 9.748l8.332-1.732z" />
                        </svg>
                     ))}
                  </div>
                  {/* Text */}
                  <p className="italic text-gray-700 text-justify text-lg mb-6 leading-relaxed transition-opacity duration-700">
                     {testimonials[current].text}
                  </p>
                  {/* User Info */}
                  <div className="flex items-center gap-4">
                     <img
                        src={testimonials[current].image}
                        alt={testimonials[current].name}
                        className="w-16 h-16 rounded-full object-cover"
                     />
                     <div>
                        <h4 className="font-semibold text-[#1c1c1c] text-base">
                           {testimonials[current].name}
                        </h4>
                        <p className="text-sm text-[#d4af37]">
                           {testimonials[current].role}
                        </p>
                     </div>
                  </div>
               </motion.div>
            </AnimatePresence>

            {/* Button */}
            <motion.div
               variants={fadeUp}
               className="text-center py-8 opacity-100 mt-12"
            >
               <button className="px-8 py-4 bg-[#1c1c1c] text-white hover:bg-[#d4af37] hover:text-black rounded-full font-medium flex items-center mx-auto gap-3 text-sm tracking-wider shadow-none transform-none">
                  {btn}
               </button>
            </motion.div>
         </div>
      </motion.section>
   );
}

export default Testimonials;

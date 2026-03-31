import React from "react";
import { useLanguage } from "../context/useLanguage";
import { motion } from "framer-motion";

function AkoyaClub() {
   const { language } = useLanguage();

   const content = {
      en: {
         tag: "EXCLUSIVE",
         title: "Akoya Club",
         subtitle: "For the few who know",
         description:
            "Our invitation-only membership program offers unparalleled benefits for those who demand the absolute best in garment care and convenience.",
         points: [
            "Priority scheduling with 2-hours pickup windows",
            "Dedicated garment concierge",
            "Luxury packaging as standard",
            "Bi-annual complimentary couture care",
            "Exclusive seasonal offers",
         ],
         btn1: "Request Invitation",
         btn2: "Learn More",
      },
      ar: {
         tag: "حصري",
         title: "نادي أكويا",
         subtitle: "للقلة الذين يعرفون",
         description:
            "يقدم برنامج العضوية بالدعوة فقط مزايا لا مثيل لها لأولئك الذين يطالبون بأفضل رعاية للملابس وأقصى درجات الراحة.",
         points: [
            "جدولة أولوية مع نوافذ استلام لمدة ساعتين",
            "خدمة كونسيرج مخصصة للملابس",
            "تغليف فاخر كمعيار أساسي",
            "رعاية للأزياء الراقية مرتين سنوياً مجاناً",
            "عروض موسمية حصرية",
         ],
         btn1: "طلب دعوة",
         btn2: "اعرف المزيد",
      },
   };

   const { tag, title, subtitle, description, points, btn1, btn2 } =
      content[language];

   return (
      <section className="relative bg-[#1c1c1c] px-6 py-24 md:px-16 lg:px-24 overflow-hidden">
         <div className="absolute inset-0 opacity-10 "></div>
         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-t from-transparent via-[#d4af37] to-transparent"></div>
         <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-t from-transparent via-[#d4af37] to-transparent"></div>

         <div className="max-w-7xl mx-auto relative z-10">
            <div
               className={`grid md:grid-cols-2 gap-12 items-center ${
                  language === "ar" ? "text-right" : "text-left"
               }`}
            >
               {/* Image Section */}
               <motion.div
                  className="relative transform-none opacity-100"
                  initial={{ opacity: 0, x: -100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: false }}
               >
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                     <img
                        src="/imgs/laundry1.jpg"
                        alt="akoya laundry club"
                        className="w-full h-auto object-cover"
                     />
                  </div>
                  <div className="absolute top-5 right-5 bg-[#d2af37] text-[#1c1c1c] px-6 py-3 rounded-full font-bold flex items-center shadow-lg">
                     {tag}
                  </div>
               </motion.div>

               {/* Content Section */}
               <motion.div
                  className="opacity-100 transform-none"
                  initial={{ opacity: 0, x: 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: false }}
               >
                  <h2 className="text-3xl text-center md:text-left md:text-4xl font-light text-[#d4af37] mb-4 tracking-tight">
                     {title}
                  </h2>
                  <p className="text-lg text-center md:text-left text-white mb-2 tracking-widest font-medium uppercase">
                     {subtitle}
                  </p>
                  <div className="w-20 mx-auto md:mx-0  h-0.5 bg-[#d4af37] my-6"></div>
                  <p className="text-white text-justify mb-8 leading-relaxed">
                     {description}
                  </p>

                  <ul
                     className={`space-y-4 mb-10 ${
                        language === "ar" ? "pr-4" : "pl-0"
                     }`}
                  >
                     {points.map((point, i) => (
                        <li
                           key={i}
                           className="flex items-start text-white opacity-100 transform-none"
                        >
                           <svg
                              className={`w-5 h-5 text-[#d4af37] mt-0.5 flex-shrink-0 ${
                                 language === "ar" ? "ml-3 rotate-180" : "mr-3"
                              }`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 strokeWidth={2}
                                 d="M5 13l4 4L19 7"
                              />
                           </svg>
                           <span>{point}</span>
                        </li>
                     ))}
                  </ul>

                  <div
                     className={`flex flex-col sm:flex-row gap-4 ${
                        language === "ar" ? "justify-end" : ""
                     }`}
                  >
                     <button className="px-8 py-3 rounded-full font-medium bg-transparent border-2 border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#1c1c1c] transition-colors">
                        {btn1}
                     </button>
                     <button className="px-8 py-3 rounded-full font-medium bg-[rgb(212,175,55)] text-[#1c1c1c] hover:bg-[#bfa34a] transition-colors">
                        {btn2}
                     </button>
                  </div>
               </motion.div>
            </div>
         </div>
      </section>
   );
}

export default AkoyaClub;

import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { motion } from "framer-motion";

const FabricSpecialists = () => {
   const { language } = useContext(LanguageContext);

   // ✅ English + Arabic content
   const content = {
      en: {
         heading: "Meet Our Fabric Specialists",
         description:
            "Our team of garment care experts brings decades of combined experience in handling luxury fabrics.",
         specialists: [
            {
               name: "Ahmed Al-Mansoori",
               title: "Head of Couture Care",
               description: "20+ years in luxury garment care",
               image: "/imgs/Ahmed.webp",
            },
            {
               name: "Layla Hassan",
               title: "Fabric Technology Expert",
               description: "Fabric scientist and preservation expert",
               image: "/imgs/layla.webp",
            },
            {
               name: "Yousef Ibrahim",
               title: "Operations Director",
               description: "Ensuring seamless service delivery",
               image: "/imgs/yousef.webp",
            },
         ],
      },
      ar: {
         heading: "تعرف على خبراء الأقمشة لدينا",
         description:
            "يضم فريقنا من خبراء العناية بالملابس عقودًا من الخبرة في التعامل مع الأقمشة الفاخرة.",
         specialists: [
            {
               name: "أحمد المنصوري",
               title: "رئيس قسم العناية بالأزياء الراقية",
               description: "أكثر من 20 عامًا في العناية بالملابس الفاخرة",
               image: "/imgs/Ahmed.webp",
            },
            {
               name: "ليلى حسن",
               title: "خبيرة تكنولوجيا الأقمشة",
               description: "عالمة أقمشة وخبيرة في حفظ المنسوجات",
               image: "/imgs/layla.webp",
            },
            {
               name: "يوسف إبراهيم",
               title: "مدير العمليات",
               description: "يضمن تقديم الخدمة بسلاسة وجودة عالية",
               image: "/imgs/yousef.webp",
            },
         ],
      },
   };

   const currentContent = content[language];

   return (
      <section
         className={`bg-white py-16 px-4 ${
            language === "ar" ? "text-right direction-rtl" : "text-center"
         }`}
      >
         <div className="max-w-6xl mx-auto">
            <motion.h2
               initial={{ opacity: 0, y: 100 }}
               transition={{ duration: 0.8 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: false }}
               className={`text-3xl md:text-4xl font-light mb-4 ${
                  language === "ar" ? "font-arabic" : ""
               }`}
            >
               {currentContent.heading}
            </motion.h2>
            <div className="w-24 h-px mx-auto my-6 bg-[#d4af37]"></div>
            <motion.p
               initial={{ opacity: 0, y: 100 }}
               transition={{ duration: 0.8 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: false }}
               className={`text-[#2c2c2c] text-justify max-w-2xl mx-auto my-6 ${
                  language === "ar" ? "font-arabic" : ""
               }`}
            >
               {currentContent.description}
            </motion.p>

            <motion.div
               initial={{ opacity: 0, y: 100 }}
               transition={{ duration: 0.8 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: false }}
               className="grid grid-cols-1 md:grid-cols-3 gap-10"
            >
               {currentContent.specialists.map((person, index) => (
                  <div
                     key={index}
                     className="bg-[#f8f5f2] p-8 rounded-xl opacity-100 transform-none hover:shadow-lg transition-all duration-300 text-center"
                  >
                     <img
                        src={person.image}
                        alt={person.name}
                        className="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-[#d4af37]"
                     />
                     <h3
                        className={`text-xl font-medium ${
                           language === "ar" ? "font-arabic" : ""
                        }`}
                     >
                        {person.name}
                     </h3>
                     <p
                        className={`text-[#d4af37] mb-4 ${
                           language === "ar" ? "font-arabic" : ""
                        }`}
                     >
                        {person.title}
                     </p>
                     <p
                        className={`text-[#2c2c2c] text-sm ${
                           language === "ar" ? "font-arabic" : ""
                        }`}
                     >
                        {person.description}
                     </p>
                  </div>
               ))}
            </motion.div>
         </div>
      </section>
   );
};

export default FabricSpecialists;

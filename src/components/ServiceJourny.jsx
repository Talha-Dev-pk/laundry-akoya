import React from "react";
import { useLanguage } from "../context/useLanguage";
import { motion } from "framer-motion";

function ServiceJourney() {
   const { language } = useLanguage();

   // ✅ English content
   const servicesEn = [
      {
         id: 1,
         title: "Select Wash Type",
         desc: "Standard or Express wash options to suit your needs",
         icon: (
            <svg
               xmlns="http://www.w3.org/2000/svg"
               fill="#d4af37"
               viewBox="0 0 24 24"
               className="w-10 h-10 mx-auto mb-3"
            >
               <path d="M3 4h18v2H3V4zm2 4h14l-1.5 12h-11L5 8zm5 2v8h4v-8h-4z" />
            </svg>
         ),
      },
      {
         id: 2,
         title: "Choose Garments",
         desc: "From daily wear to delicate couture - we handle all",
         icon: (
            <svg
               xmlns="http://www.w3.org/2000/svg"
               fill="#d4af37"
               viewBox="0 0 24 24"
               className="w-10 h-10 mx-auto mb-3"
            >
               <path d="M16 4l4 2v2h-2v12H6V8H4V6l4-2h8zm-4 4a2 2 0 110 4 2 2 0 010-4z" />
            </svg>
         ),
      },
      {
         id: 3,
         title: "Steam Finishing",
         desc: "Professional pressing for impeccable results",
         icon: (
            <svg
               xmlns="http://www.w3.org/2000/svg"
               fill="#d4af37"
               viewBox="0 0 24 24"
               className="w-10 h-10 mx-auto mb-3"
            >
               <path d="M12 2a4 4 0 014 4v3h2v13h-4v-6h-4v6H6V9h2V6a4 4 0 014-4z" />
            </svg>
         ),
      },
      {
         id: 4,
         title: "Fragrance Infusion",
         desc: "Luxury scents for men and women",
         icon: (
            <svg
               xmlns="http://www.w3.org/2000/svg"
               fill="#d4af37"
               viewBox="0 0 24 24"
               className="w-10 h-10 mx-auto mb-3"
            >
               <path d="M12 2a3 3 0 013 3v3h-2v2h4v12H7V10h4V8H9V5a3 3 0 013-3z" />
            </svg>
         ),
      },
      {
         id: 5,
         title: "Packaging",
         desc: "Choose from our premium wrapping options",
         icon: (
            <svg
               xmlns="http://www.w3.org/2000/svg"
               fill="#d4af37"
               viewBox="0 0 24 24"
               className="w-10 h-10 mx-auto mb-3"
            >
               <path d="M2 7l10-5 10 5v12l-10 5-10-5V7zm10 13l8-4V9l-8 4v7z" />
            </svg>
         ),
      },
      {
         id: 6,
         title: "Personalization",
         desc: "Add a custom card for gifts",
         icon: (
            <svg
               xmlns="http://www.w3.org/2000/svg"
               fill="#d4af37"
               viewBox="0 0 24 24"
               className="w-10 h-10 mx-auto mb-3"
            >
               <path d="M20 6h-3.35A3.5 3.5 0 0012 3a3.5 3.5 0 00-4.65 3H4v15h16V6zm-8 0a1.5 1.5 0 012.83-.74H9.17A1.5 1.5 0 0112 6zM6 8h12v11H6V8z" />
            </svg>
         ),
      },
      {
         id: 7,
         title: "WhatsApp Checkout",
         desc: "Easy confirmation via WhatsApp",
         icon: (
            <svg
               xmlns="http://www.w3.org/2000/svg"
               fill="#d4af37"
               viewBox="0 0 24 24"
               className="w-10 h-10 mx-auto mb-3"
            >
               <path d="M12 2a10 10 0 00-8.94 14.42L2 22l5.74-1.52A9.94 9.94 0 0012 22a10 10 0 000-20zm0 18a8.09 8.09 0 01-4.14-1.12l-.29-.17-3.42.9.92-3.33-.18-.3A8.09 8.09 0 1112 20zm3.84-5.54l-1.62-.46a.66.66 0 00-.63.17l-.92.94a6.52 6.52 0 01-2.89-2.89l.94-.92a.66.66 0 00.17-.63l-.46-1.62a.67.67 0 00-.63-.47h-.55a.66.66 0 00-.67.57A7.36 7.36 0 0010 14a7.43 7.43 0 004 4 .66.66 0 00.57-.67v-.55a.67.67 0 00-.47-.63z" />
            </svg>
         ),
      },
      {
         id: 8,
         title: "AI Assistance",
         desc: "3D avatars guide you in Arabic & English",
         icon: (
            <svg
               xmlns="http://www.w3.org/2000/svg"
               fill="#d4af37"
               viewBox="0 0 24 24"
               className="w-10 h-10 mx-auto mb-3"
            >
               <path d="M12 2a4 4 0 014 4v2h3v4h-3v2h3v4h-3v2h-2v-2H8v2H6v-2H3v-4h3v-2H3V8h3V6a4 4 0 014-4z" />
            </svg>
         ),
      },
   ];

   // ✅ Arabic content
   const servicesAr = [
      {
         id: 1,
         title: "اختر نوع الغسيل",
         desc: "خيارات الغسيل العادية أو السريعة حسب احتياجك",
         icon: servicesEn[0].icon,
      },
      {
         id: 2,
         title: "اختر الملابس",
         desc: "من الملابس اليومية إلى الأزياء الفاخرة – نحن نهتم بكل شيء",
         icon: servicesEn[1].icon,
      },
      {
         id: 3,
         title: "الكي بالبخار",
         desc: "كوي احترافي لنتائج مثالية",
         icon: servicesEn[2].icon,
      },
      {
         id: 4,
         title: "إضافة العطر",
         desc: "عطور فاخرة للرجال والنساء",
         icon: servicesEn[3].icon,
      },
      {
         id: 5,
         title: "التغليف",
         desc: "اختر من بين خيارات التغليف الفاخرة لدينا",
         icon: servicesEn[4].icon,
      },
      {
         id: 6,
         title: "التخصيص",
         desc: "أضف بطاقة خاصة للهدايا",
         icon: servicesEn[5].icon,
      },
      {
         id: 7,
         title: "الدفع عبر واتساب",
         desc: "تأكيد سهل وسريع عبر واتساب",
         icon: servicesEn[6].icon,
      },
      {
         id: 8,
         title: "المساعدة بالذكاء الاصطناعي",
         desc: "شخصيات ثلاثية الأبعاد ترشدك بالعربية والإنجليزية",
         icon: servicesEn[7].icon,
      },
   ];

   const services = language === "ar" ? servicesAr : servicesEn;

   return (
      <section
         className={`bg-[#FAF7F2] py-12 px-6 md:px-20 ${
            language === "ar" ? "font-[Tajawal]" : ""
         }`}
         dir={language === "ar" ? "rtl" : "ltr"}
      >
         <motion.h2
            initial={{ opacity: 0, y: 100 }}
            transition={{ duration: 0.8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-3xl md:text-4xl font-light text-center mb-16 text-[#1c1c1c]"
         >
            {language === "ar" ? "رحلة خدمتنا" : "Our Service Journey"}
         </motion.h2>

         <motion.div
            initial={{ opacity: 0, y: 100 }}
            transition={{ duration: 0.8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
         >
            {services.map((item) => (
               <div
                  key={item.id}
                  className="bg-white text-center p-6 rounded-xl shadow-sm hover:shadow-md transition-all"
               >
                  {item.icon}
                  <h3 className="text-lg font-medium mb-2 text-[#1c1c1c]">
                     {item.id}. {item.title}
                  </h3>
                  <p className="text-[#2c2c2c] text-justify text-sm">{item.desc}</p>
               </div>
            ))}
         </motion.div>
      </section>
   );
}

export default ServiceJourney;

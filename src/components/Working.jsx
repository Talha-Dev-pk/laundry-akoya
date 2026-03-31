import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { motion } from "framer-motion";

function Working() {
   const { language } = useContext(LanguageContext);

   const content = {
      en: {
         title: "How It Works",
         subtitle: "SEAMLESS PICKUP PROCESS",
         stepNumber: "1",
         heading: "Schedule Your Pickup",
         description:
            "Book through our app, WhatsApp, or website. We offer flexible 2-hour pickup windows.",
         features: [
            "24/7 booking availability",
            "Recurring pickup scheduling available",
         ],
      },
      ar: {
         title: "كيف تعمل الخدمة",
         subtitle: "عملية استلام سلسة",
         stepNumber: "١",
         heading: "حدد موعد استلامك",
         description:
            "احجز من خلال تطبيقنا أو عبر الواتساب أو موقعنا الإلكتروني. نقدم فترات استلام مرنة مدتها ساعتان.",
         features: [
            "الحجز متاح على مدار الساعة",
            "إمكانية جدولة الاستلام المتكرر",
         ],
      },
   };

   const { title, subtitle, stepNumber, heading, description, features } =
      content[language];

   return (
      <section
         className={`bg-[#f8f5f2] py-12 px-6 md:px-16 lg:px-24 relative overflow-hidden ${
            language === "ar" ? "text-right" : "text-left"
         }`}
      >
         <div
            className="max-w-7xl mx-auto relative"
            dir={language === "ar" ? "rtl" : "ltr"}
         >
            {/* Header */}
            <motion.div
               className="text-center mb-20"
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8 }}
               viewport={{ once: true }}
            >
               <h2 className="text-3xl md:text-4xl font-light text-[#1c1c1c] mb-3">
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

            {/* Vertical Timeline Line (centered) */}
            <div className="relative">
               <div className="hidden md:block absolute left-1/2 transform -translate-x-0.5 h-full w-0.5 bg-[#d4af37] z-0"></div>

               {/* Step Block */}
               <div className="relative flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-16 mb-24 md:mb-32">
                  {/* Left side (Media) */}
                  <motion.div
                     className="w-full md:w-1/2 rounded-xl overflow-hidden shadow-xl"
                     initial={{ opacity: 0, x: language === "ar" ? 100 : -100 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     transition={{ duration: 0.8 }}
                     viewport={{ once: true }}
                  >
                     <video
                        src="/imgs/Pickup.mp4"
                        autoPlay
                        loop
                        muted
                        className="w-full h-64 md:h-80 object-cover"
                     />
                  </motion.div>

                  {/* Step Indicator */}
                  <motion.div
                     className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 top-6 w-10 h-10 rounded-full bg-[#d4af37] text-white items-center justify-center font-bold text-lg shadow-md z-10"
                     initial={{ scale: 0 }}
                     whileInView={{ scale: 1 }}
                     transition={{ duration: 0.5 }}
                     viewport={{ once: true }}
                  >
                     {stepNumber}
                  </motion.div>

                  {/* Right side (Content) */}
                  <motion.div
                     className="w-full md:w-1/2 relative z-10"
                     initial={{ opacity: 0, x: language === "ar" ? -100 : 100 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     transition={{ duration: 0.8 }}
                     viewport={{ once: true }}
                  >
                     <div className="bg-white p-8 rounded-xl shadow-lg">
                        {/* Icon + Heading */}
                        <div className="flex items-center gap-4 mb-4">
                           <div className="text-[#d4af37]">
                              <svg
                                 xmlns="http://www.w3.org/2000/svg"
                                 className="h-8 w-8"
                                 stroke="currentColor"
                                 viewBox="0 0 24 24"
                                 fill="none"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                 />
                              </svg>
                           </div>
                           <h3 className="text-xl md:text-2xl font-medium text-[#1c1c1c]">
                              {heading}
                           </h3>
                        </div>

                        {/* Description */}
                        <p className="text-[#2c2c2c] text-justify mb-6">{description}</p>

                        {/* Feature List */}
                        <ul className="space-y-2 text-sm text-[#2c2c2c] pt-4 border-t border-[#00000010]">
                           {features.map((item, index) => (
                              <motion.li
                                 key={index}
                                 className="flex items-start"
                                 initial={{ opacity: 0, x: -10 }}
                                 whileInView={{ opacity: 1, x: 0 }}
                                 transition={{ delay: index * 0.2 }}
                                 viewport={{ once: true }}
                              >
                                 <svg
                                    className="w-4 h-4 text-[#d4af37] mt-0.5 mr-2 flex-shrink-0"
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
                                 <span>{item}</span>
                              </motion.li>
                           ))}
                        </ul>
                     </div>
                  </motion.div>
               </div>
            </div>

            {/* Spacer */}
            <div className="text-center mt-20 opacity-0"></div>
         </div>
      </section>
   );
}

export default Working;

import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../context/LanguageContext"; // ✅ Make sure this path is correct
import { motion } from "framer-motion";

function GetInTouch() {
   const { language } = useContext(LanguageContext);

   const content = {
      en: {
         title: "Contact Us",
         subtitle: "Get in Touch",
         howToReach: "How to reach us",
         description:
            "Our concierge team is available to assist you with any inquiries about our premium laundry services. Reach out via your preferred method and we'll respond promptly.",
         location: "Location",
         phone: "Phone",
         email: "Email",
         address: "West Bay, Doha, Qatar",
         number: "+987 1234 5678",
         emailAddr: "info@akoyalaundry.com",
         follow: "Follow Us",
         sendMsg: "Send us a message",
         name: "Full Name",
         emailLabel: "Email Address",
         msg: "Your Message",
         placeholderName: "Enter your name",
         placeholderEmail: "Enter your email",
         placeholderMsg: "How can we help you?",
         sendBtn: "Send Message",
      },

      ar: {
         title: "اتصل بنا",
         subtitle: "تواصل معنا",
         howToReach: "كيف تصل إلينا",
         description:
            "فريق الكونسيرج لدينا متاح لمساعدتك في أي استفسارات حول خدمات الغسيل الفاخرة لدينا. تواصل معنا عبر طريقتك المفضلة وسنرد عليك بسرعة.",
         location: "الموقع",
         phone: "الهاتف",
         email: "البريد الإلكتروني",
         address: "الخليج الغربي، الدوحة، قطر",
         number: "+987 1234 5678",
         emailAddr: "info@akoyalaundry.com",
         follow: "تابعنا",
         sendMsg: "أرسل لنا رسالة",
         name: "الاسم الكامل",
         emailLabel: "عنوان البريد الإلكتروني",
         msg: "رسالتك",
         placeholderName: "أدخل اسمك",
         placeholderEmail: "أدخل بريدك الإلكتروني",
         placeholderMsg: "كيف يمكننا مساعدتك؟",
         sendBtn: "إرسال الرسالة",
      },
   };

   const t = content[language];

   return (
      <section
         className="relative bg-[#f8f5f2] py-24 px-6 md:px-16 lg:px-24 overflow-hidden"
         dir={language === "ar" ? "rtl" : "ltr"}
      >
         <div className="max-w-7xl mx-auto relative">
            {/* Section Header */}
            <motion.div
               initial={{ opacity: 0, y: 100 }}
               transition={{ duration: 0.8 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: false }}
               className="text-center mb-20"
            >
               <h2 className="text-3xl md:text-4xl font-light text-[#1c1c1c] mb-3 tracking-tight">
                  {t.title}
               </h2>
               <div className="flex justify-center items-center">
                  <div className="w-12 h-px bg-[#d4af37] mx-4"></div>
                  <p className="text-lg text-[#d4af37] tracking-widest font-medium uppercase">
                     {t.subtitle}
                  </p>
                  <div className="w-12 h-px bg-[#d4af37] mx-4"></div>
               </div>
            </motion.div>

            {/* Grid Section */}
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
               {/* Left Info Section */}
               <motion.div
                  initial={{ opacity: 0, x: language === "ar" ? 100 : -100 }}
                  transition={{ duration: 0.8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
               >
                  <h3 className="text-xl text-center md:text-left font-medium text-[#1c1c1c] mb-6">
                     {t.howToReach}
                  </h3>
                  <p className="text-[#2c2c2c] text-justify md:text-left mb-8 leading-relaxed">
                     {t.description}
                  </p>

                  {/* Contact Details */}
                  <div className="space-y-6">
                     {/* Location */}
                     <div className="flex items-start">
                        <div className="p-3 rounded-lg mr-4">
                           <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                              stroke="#d4af37"
                              className="w-6 h-6"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 d="M12 21c-4.97-4.5-8.25-8.25-8.25-11.25a8.25 8.25 0 1116.5 0C20.25 12.75 16.97 16.5 12 21z"
                              />
                              <circle
                                 cx="12"
                                 cy="9.75"
                                 r="2.25"
                                 fill="#d4af37"
                              />
                           </svg>
                        </div>
                        <div>
                           <h4 className="text-lg font-medium text-[#1c1c1c]">
                              {t.location}
                           </h4>
                           <p className="text-[#2c2c2c]">{t.address}</p>
                        </div>
                     </div>

                     {/* Phone */}
                     <div className="flex items-start">
                        <div className="p-3 rounded-lg mr-4">
                           <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                              stroke="#d4af37"
                              className="w-6 h-6"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 d="M2.25 6.75c0 8.284 6.716 15 15 15h1.5a2.25 2.25 0 002.25-2.25v-1.372a.75.75 0 00-.625-.74l-4.5-.75a.75.75 0 00-.875.428l-.875 2.007a12.035 12.035 0 01-5.528-5.528l2.007-.875a.75.75 0 00.428-.875l-.75-4.5a.75.75 0 00-.74-.625H6.75A2.25 2.25 0 004.5 6.75v0z"
                              />
                           </svg>
                        </div>
                        <div>
                           <h4 className="text-lg font-medium text-[#1c1c1c]">
                              {t.phone}
                           </h4>
                           <p className="text-[#2c2c2c]">{t.number}</p>
                        </div>
                     </div>

                     {/* Email */}
                     <div className="flex items-start">
                        <div className="p-3 rounded-lg mr-4">
                           <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                              stroke="#d4af37"
                              className="w-6 h-6"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 d="M3 8.25l8.955 5.97a.75.75 0 00.84 0L21.75 8.25M4.5 6h15A1.5 1.5 0 0121 7.5v9A1.5 1.5 0 0119.5 18h-15A1.5 1.5 0 013 16.5v-9A1.5 1.5 0 014.5 6z"
                              />
                           </svg>
                        </div>
                        <div>
                           <h4 className="text-lg font-medium text-[#1c1c1c]">
                              {t.email}
                           </h4>
                           <p className="text-[#2c2c2c]">{t.emailAddr}</p>
                        </div>
                     </div>
                  </div>

                  {/* Social Icons */}
                  <div className="mt-10 sm:text-center">
                     <h4 className="text-lg text-center md:text-left font-medium sm:text-center text-[#1c1c1c] mb-4">
                        {t.follow}
                     </h4>
                     <div className="flex gap-4 justify-center md:justify-start">
                        <Link
                           to={"/"}
                           className="w-10 h-10 rounded-full flex items-center justify-center text-center md:text-left"
                        >
                           <img
                              src="/imgs/instagram.png"
                              alt="Instagram Icon"
                              className="transition-transform duration-300 hover:scale-110"
                           />
                        </Link>
                        <Link
                           to={"/"}
                           className="w-10 h-10 rounded-full flex items-center justify-center text-center md:text-left"
                        >
                           <img
                              src="/imgs/twitter.png"
                              alt="Twitter Icon"
                              className="transition-transform duration-300 hover:scale-110"
                           />
                        </Link>
                        <Link
                           to={"/"}
                           className="w-10 h-10 rounded-full flex items-center justify-center text-center md:text-left"
                        >
                           <img
                              src="/imgs/whatsapp.png"
                              alt="Whatsapp Icon"
                              className="transition-transform duration-300 hover:scale-110"
                           />
                        </Link>
                     </div>
                  </div>
               </motion.div>

               {/* Right Form Section */}
               <motion.div
                  initial={{ opacity: 0, x: language === "ar" ? -100 : 100 }}
                  transition={{ duration: 0.8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  className="bg-white rounded-xl shadow-lg p-8 lg:p-10"
               >
                  <h3 className="text-xl font-medium text-[#1c1c1c] mb-6">
                     {t.sendMsg}
                  </h3>
                  <form className="space-y-6">
                     <div>
                        <label
                           htmlFor="name"
                           className="block text-sm font-medium text-[#2c2c2c] mb-2"
                        >
                           {t.name}
                        </label>
                        <input
                           id="name"
                           type="text"
                           placeholder={t.placeholderName}
                           className="w-full px-4 py-3 border border-[#00000010] rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] outline-none transition bg-[#fafafa]"
                        />
                     </div>
                     <div>
                        <label
                           htmlFor="email"
                           className="block text-sm font-medium text-[#2c2c2c] mb-2"
                        >
                           {t.emailLabel}
                        </label>
                        <input
                           id="email"
                           type="email"
                           placeholder={t.placeholderEmail}
                           className="w-full px-4 py-3 border border-[#00000010] rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] outline-none transition bg-[#fafafa]"
                        />
                     </div>
                     <div>
                        <label
                           htmlFor="message"
                           className="block text-sm font-medium text-[#2c2c2c] mb-2"
                        >
                           {t.msg}
                        </label>
                        <textarea
                           id="message"
                           placeholder={t.placeholderMsg}
                           className="w-full px-4 py-3 border border-[#00000010] rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] outline-none transition bg-[#fafafa]"
                        />
                     </div>
                     <button
                        type="submit"
                        className="w-full px-6 py-3 bg-[#1c1c1c] text-white font-medium rounded-lg transition-colors"
                     >
                        {t.sendBtn}
                     </button>
                  </form>
               </motion.div>
            </div>
         </div>
      </section>
   );
}

export default GetInTouch;

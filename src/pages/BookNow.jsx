import React, { useState, useContext } from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { LanguageContext } from "../context/LanguageContext";

function BookNow() {
   const navigate = useNavigate();
   const { language } = useContext(LanguageContext);

   const [step, setStep] = useState(1);
   const [activeService, setActiveService] = useState(null);
   const [selectedClothes, setSelectedClothes] = useState([]);
   const [steam, setSteam] = useState(null);
   const [oud, setOud] = useState(null);
   const [perfumed, setPerfumed] = useState(null);
   const [packaging, setPackaging] = useState(null);
   const [cardName, setCardName] = useState("");
   const [coupon, setCoupon] = useState("");

   const text = {
      en: {
         title: "Akoya Premium Laundry",
         stepOf: "Step",
         of: "of",
         serviceTitle: "Select a Service",
         clothesTitleMen: "Men’s Clothes",
         clothesTitleWomen: "Ladies’ Clothes",
         steamTitle: "Do you want us to steam the garments?",
         oudTitle: "Would you like your clothes to be incensed with Oud?",
         perfumeTitle: "Would you like your clothes to be perfumed?",
         packagingTitle: "How would you like us to package your garments?",
         cardTitle: "Want to include a personalized card?",
         cardPlaceholder: "Enter your name here",
         next: "Next",
         back: "Back",
         finish: "Finish",
         summary: "Order Summary",
         service: "Service",
         clothes: "Clothes",
         steamLabel: "Steam",
         oudLabel: "Oud",
         perfumeLabel: "Perfumed",
         packagingLabel: "Packaging",
         cardLabel: "Card for",
         couponPlaceholder: "Enter coupon code",
         applyCoupon: "Apply",
         noSelections: "No selections yet.",
         yes: "Yes",
         no: "No",
         services: [
            {
               id: 1,
               icon: "🧺",
               name: "Iron Only",
               desc: "Ironing without washing",
            },
            {
               id: 2,
               icon: "👕",
               name: "Washing & Iron",
               desc: "Complete washing with ironing",
            },
            {
               id: 3,
               icon: "👔",
               name: "Dry Clean",
               desc: "Professional dry cleaning",
            },
         ],
         mensClothes: [
            { name: "Shirt", icon: "👔" },
            { name: "Trousers", icon: "👖" },
            { name: "Jacket", icon: "🧥" },
            { name: "Suit", icon: "🤵" },
            { name: "Kurta", icon: "👕" },
         ],
         ladiesClothes: [
            { name: "Dress", icon: "👗" },
            { name: "Abaya", icon: "🖤" },
            { name: "Scarf", icon: "🧣" },
            { name: "Blouse", icon: "👚" },
            { name: "Skirt", icon: "👒" },
         ],
         packagingOptions: [
            "Plastic Packing",
            "Premium Fabric Packing",
            "Luxury Gift Box",
         ],
      },
      ar: {
         title: "أكويـا لغسيل الملابس الفاخر",
         stepOf: "الخطوة",
         of: "من",
         serviceTitle: "اختر الخدمة",
         clothesTitleMen: "ملابس الرجال",
         clothesTitleWomen: "ملابس السيدات",
         steamTitle: "هل ترغب في كي الملابس بالبخار؟",
         oudTitle: "هل ترغب في تبخير الملابس بالعود؟",
         perfumeTitle: "هل ترغب في تعطير الملابس؟",
         packagingTitle: "كيف تود أن نغلف ملابسك؟",
         cardTitle: "هل ترغب بإضافة بطاقة إهداء؟",
         cardPlaceholder: "اكتب اسمك هنا",
         next: "التالي",
         back: "رجوع",
         finish: "إنهاء",
         summary: "ملخص الطلب",
         service: "الخدمة",
         clothes: "الملابس",
         steamLabel: "بخار",
         oudLabel: "عود",
         perfumeLabel: "تعطير",
         packagingLabel: "التغليف",
         cardLabel: "بطاقة باسم",
         couponPlaceholder: "أدخل رمز الخصم",
         applyCoupon: "تطبيق",
         noSelections: "لم يتم تحديد أي اختيارات.",
         yes: "نعم",
         no: "لا",
         services: [
            { id: 1, icon: "🧺", name: "كي فقط", desc: "كي بدون غسيل" },
            { id: 2, icon: "👕", name: "غسيل وكي", desc: "غسيل كامل مع كي" },
            { id: 3, icon: "👔", name: "تنظيف جاف", desc: "تنظيف احترافي جاف" },
         ],
         mensClothes: [
            { name: "قميص", icon: "👔" },
            { name: "بنطال", icon: "👖" },
            { name: "جاكيت", icon: "🧥" },
            { name: "بدلة", icon: "🤵" },
            { name: "كُرتا", icon: "👕" },
         ],
         ladiesClothes: [
            { name: "فستان", icon: "👗" },
            { name: "عباية", icon: "🖤" },
            { name: "وشاح", icon: "🧣" },
            { name: "بلوزة", icon: "👚" },
            { name: "تنورة", icon: "👒" },
         ],
         packagingOptions: [
            "تغليف بلاستيكي",
            "تغليف قماشي فاخر",
            "صندوق هدايا فاخر",
         ],
      },
   };

   const t = text[language];

   const services = t.services;
   const mensClothes = t.mensClothes;
   const ladiesClothes = t.ladiesClothes;
   const packagingOptions = t.packagingOptions;

   const toggleClothSelection = (name) => {
      setSelectedClothes((prev) =>
         prev.includes(name)
            ? prev.filter((item) => item !== name)
            : [...prev, name]
      );
   };

   const isNextDisabled = () => {
      switch (step) {
         case 1:
            return !activeService;
         case 2:
            return selectedClothes.length === 0;
         case 3:
            return steam === null;
         case 4:
            return oud === null;
         case 5:
            return perfumed === null;
         case 6:
            return !packaging;
         case 7:
            // Allow skip of card name (optional), so always false
            return false;
         default:
            return false;
      }
   };

   const handleNext = () => {
      if (step < 8) {
         setStep(step + 1);
      } else {
         // Finalize: navigate or send data
         navigate("/");
      }
   };

   const handleBack = () => {
      if (step > 1) {
         setStep(step - 1);
      }
   };

   const renderStepContent = () => {
      switch (step) {
         case 1:
            return (
               <div className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-3">
                  {services.map((service) => (
                     <div
                        key={service.id}
                        onClick={() => setActiveService(service)}
                        className={`p-6 border rounded-2xl cursor-pointer transition-all min-h-[160px] flex flex-col items-center text-center border-gray-200 hover:border-gray-300 hover:shadow-sm ${
                           activeService?.id === service.id
                              ? "bg-[#d4af37] text-white shadow-lg"
                              : "bg-white text-black"
                        }`}
                     >
                        <div className="text-2xl mb-3">{service.icon}</div>
                        <h4 className="font-semibold text-lg">
                           {service.name}
                        </h4>
                        <p className="text-sm mt-2 leading-relaxed">
                           {service.desc}
                        </p>
                     </div>
                  ))}
               </div>
            );

         case 2:
            return (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                     <h4 className="font-semibold text-lg text-[#d4af37] mb-3">
                        {t.clothesTitleMen}
                     </h4>
                     <div className="grid grid-cols-1 gap-3">
                        {mensClothes.map(({ name, icon }) => (
                           <button
                              key={name}
                              onClick={() => toggleClothSelection(name)}
                              className={`flex items-center w-full p-3 sm:p-4 border rounded-lg ${
                                 selectedClothes.includes(name)
                                    ? "bg-[#d4af37] text-white"
                                    : "bg-white text-gray-700 hover:border-[#d4af37]"
                              }`}
                           >
                              <span className="mr-2">{icon}</span> {name}
                           </button>
                        ))}
                     </div>
                  </div>

                  <div>
                     <h4 className="font-semibold text-lg text-[#d4af37] mb-3">
                        {t.clothesTitleWomen}
                     </h4>
                     <div className="grid grid-cols-1 gap-3">
                        {ladiesClothes.map(({ name, icon }) => (
                           <button
                              key={name}
                              onClick={() => toggleClothSelection(name)}
                              className={`flex items-center w-full p-3 sm:p-4 border rounded-lg ${
                                 selectedClothes.includes(name)
                                    ? "bg-[#d4af37] text-white"
                                    : "bg-white text-gray-700 hover:border-[#d4af37]"
                              }`}
                           >
                              <span className="mr-2">{icon}</span> {name}
                           </button>
                        ))}
                     </div>
                  </div>
               </div>
            );

         case 3:
            return (
               <div className="space-y-6">
                  <h4 className="font-semibold text-lg text-[#d4af37] mb-3">
                     {t.steamTitle}
                  </h4>
                  <div className="flex gap-4">
                     {[true, false].map((opt) => (
                        <button
                           key={opt.toString()}
                           onClick={() => setSteam(opt)}
                           className={`flex-1 px-6 py-3 rounded-lg border transition-all ${
                              steam === opt
                                 ? "bg-[#d4af37] text-white"
                                 : "bg-white text-gray-700 hover:border-[#d4af37]"
                           }`}
                        >
                           {opt ? t.yes : t.no}
                        </button>
                     ))}
                  </div>
               </div>
            );

         case 4:
            return (
               <div className="space-y-6">
                  <h4 className="font-semibold text-lg text-[#d4af37] mb-3">
                     {t.oudTitle}
                  </h4>
                  <div className="flex gap-4">
                     {[true, false].map((opt) => (
                        <button
                           key={opt.toString()}
                           onClick={() => setOud(opt)}
                           className={`flex-1 px-6 py-3 rounded-lg border transition-all ${
                              oud === opt
                                 ? "bg-[#d4af37] text-white"
                                 : "bg-white text-gray-700 hover:border-[#d4af37]"
                           }`}
                        >
                           {opt ? t.yes : t.no}
                        </button>
                     ))}
                  </div>
               </div>
            );

         case 5:
            return (
               <div className="space-y-6">
                  <h4 className="font-semibold text-lg text-[#d4af37] mb-3">
                     {t.perfumeTitle}
                  </h4>
                  <div className="flex gap-4">
                     {[true, false].map((opt) => (
                        <button
                           key={opt.toString()}
                           onClick={() => setPerfumed(opt)}
                           className={`flex-1 px-6 py-3 rounded-lg border transition-all ${
                              perfumed === opt
                                 ? "bg-[#d4af37] text-white"
                                 : "bg-white text-gray-700 hover:border-[#d4af37]"
                           }`}
                        >
                           {opt ? t.yes : t.no}
                        </button>
                     ))}
                  </div>
               </div>
            );

         case 6:
            return (
               <div className="space-y-6">
                  <h4 className="font-semibold text-lg text-[#d4af37] mb-3">
                     {t.packagingTitle}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                     {packagingOptions.map((option, idx) => (
                        <button
                           key={idx}
                           onClick={() => setPackaging(option)}
                           className={`p-4 border rounded-lg transition-all ${
                              packaging === option
                                 ? "bg-[#d4af37] text-white"
                                 : "bg-white text-gray-700 hover:border-[#d4af37]"
                           }`}
                        >
                           {option}
                        </button>
                     ))}
                  </div>
               </div>
            );

         case 7:
            return (
               <div className="space-y-4">
                  <h4 className="font-semibold text-lg text-[#d4af37] mb-3">
                     {t.cardTitle}
                  </h4>
                  <input
                     type="text"
                     placeholder={t.cardPlaceholder}
                     className="w-full border rounded-lg p-3 focus:outline-none focus:border-[#d4af37]"
                     value={cardName}
                     onChange={(e) => setCardName(e.target.value)}
                  />
               </div>
            );

         case 8:
            return (
               <div className="space-y-4">
                  <h4 className="font-semibold text-xl text-[#d4af37]">
                     {t.summary}
                  </h4>
                  <div>
                     <strong>{t.service}:</strong>{" "}
                     {activeService?.name || t.noSelections}
                  </div>
                  <div>
                     <strong>{t.clothes}:</strong>{" "}
                     {selectedClothes.length > 0
                        ? selectedClothes.join(", ")
                        : t.noSelections}
                  </div>
                  <div>
                     <strong>{t.steamLabel}:</strong>{" "}
                     {steam !== null ? (steam ? t.yes : t.no) : t.noSelections}
                  </div>
                  <div>
                     <strong>{t.oudLabel}:</strong>{" "}
                     {oud !== null ? (oud ? t.yes : t.no) : t.noSelections}
                  </div>
                  <div>
                     <strong>{t.perfumeLabel}:</strong>{" "}
                     {perfumed !== null
                        ? perfumed
                           ? t.yes
                           : t.no
                        : t.noSelections}
                  </div>
                  <div>
                     <strong>{t.packagingLabel}:</strong>{" "}
                     {packaging || t.noSelections}
                  </div>
                  {cardName && (
                     <div>
                        <strong>{t.cardLabel}:</strong> {cardName}
                     </div>
                  )}
                  <div className="mt-4">
                     <input
                        type="text"
                        placeholder={t.couponPlaceholder}
                        className="w-full border rounded-lg p-3 focus:outline-none focus:border-[#d4af37]"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                     />
                     <button className="mt-2 px-4 py-2 bg-[#d4af37] text-white rounded hover:bg-[#c9a227]">
                        {t.applyCoupon}
                     </button>
                  </div>
               </div>
            );

         default:
            return null;
      }
   };

   return (
      <>
         <NavBar />
         <div
            className="min-h-screen py-8 sm:py-12 pt-16 sm:pt-20 px-3 sm:px-4 lg:px-8 relative"
            style={{
               background:
                  "linear-gradient(rgb(44, 36, 22), rgb(74, 59, 42), rgb(107, 91, 71), rgb(249, 247, 244))",
            }}
            dir={language === "ar" ? "rtl" : "ltr"}
         >
            <div className="max-w-7xl mx-auto relative z-10">
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* LEFT (Form) */}
                  <div className="lg:col-span-2">
                     <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                        <div className="bg-gray-100 h-1.5 sm:h-2">
                           <div
                              className="bg-[#d4af37] h-full transition-all duration-300"
                              style={{ width: `${(step / 8) * 100}%` }}
                           ></div>
                        </div>

                        <div
                           className="p-4 sm:p-6 text-center"
                           style={{
                              background:
                                 "linear-gradient(135deg, rgb(44, 36, 22), rgb(74, 59, 42), rgb(107, 91, 71))",
                           }}
                        >
                           <h2 className="text-lg sm:text-2xl font-light text-[#D4AF37] uppercase">
                              {t.title}
                           </h2>
                           <p className="text-gray-300 mt-1 text-sm sm:text-base">
                              {t.stepOf} {step} {t.of} 8
                           </p>
                        </div>

                        <div className="flex flex-col min-h-125">
                           <div className="flex-1 overflow-y-auto p-6 sm:p-8">
                              {renderStepContent()}
                           </div>

                           <div className="border-t border-gray-100 p-4 sm:p-6 bg-gray-50 flex justify-between">
                              {step > 1 ? (
                                 <button
                                    onClick={handleBack}
                                    className="px-6 py-2.5 rounded-lg bg-gray-300 text-gray-700 hover:bg-gray-400"
                                 >
                                    {t.back}
                                 </button>
                              ) : (
                                 <div />
                              )}
                              <button
                                 onClick={handleNext}
                                 disabled={isNextDisabled()}
                                 className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
                                    isNextDisabled()
                                       ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                                       : "bg-[#d4af37] text-white hover:bg-[#c9a227]"
                                 }`}
                              >
                                 {step < 8 ? t.next : t.finish}
                              </button>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* RIGHT (Summary + coupon) */}
                  <div className="lg:col-span-1">
                     <div className="bg-white rounded-xl shadow-lg sticky top-20 overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-gray-100">
                           <h3 className="text-lg sm:text-xl font-bold text-center text-[#D4AF37]">
                              🧾 {t.summary}
                           </h3>
                        </div>
                        <div className="flex-1 overflow-y-auto p-6 space-y-3">
                           {activeService && (
                              <p>
                                 🧺 <strong>{t.service}:</strong>{" "}
                                 {activeService.name}
                              </p>
                           )}
                           {selectedClothes.length > 0 && (
                              <p>
                                 👕 <strong>{t.clothes}:</strong>{" "}
                                 {selectedClothes.join(", ")}
                              </p>
                           )}
                           {steam !== null && (
                              <p>
                                 💨 <strong>{t.steamLabel}:</strong>{" "}
                                 {steam ? t.yes : t.no}
                              </p>
                           )}
                           {oud !== null && (
                              <p>
                                 🪵 <strong>{t.oudLabel}:</strong>{" "}
                                 {oud ? t.yes : t.no}
                              </p>
                           )}
                           {perfumed !== null && (
                              <p>
                                 🌸 <strong>{t.perfumeLabel}:</strong>{" "}
                                 {perfumed ? t.yes : t.no}
                              </p>
                           )}
                           {packaging && (
                              <p>
                                 🎁 <strong>{t.packagingLabel}:</strong>{" "}
                                 {packaging}
                              </p>
                           )}
                           {cardName && (
                              <p>
                                 💌 <strong>{t.cardLabel}:</strong> {cardName}
                              </p>
                           )}
                           {step === 1 && !activeService && t.noSelections}
                        </div>

                        <div className="border-t border-gray-200 p-4 bg-gray-50 flex flex-col md:flex-row gap-2">
                           <input
                              type="text"
                              placeholder={t.couponPlaceholder}
                              value={coupon}
                              onChange={(e) => setCoupon(e.target.value)}
                              className="flex-1 border p-2 rounded-lg focus:outline-none focus:border-[#d4af37]"
                           />
                           <button className="px-4 py-2 rounded-lg bg-[#d4af37] text-white hover:bg-[#c9a227]">
                              {t.applyCoupon}
                           </button>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <Footer />
      </>
   );
}

export default BookNow;

import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../context/LanguageContext";
import { Menu, X } from "lucide-react"; 

function NavBar() {
   const { language, toggleLanguage } = useContext(LanguageContext);
   const [isMenuOpen, setIsMenuOpen] = useState(false); 
   const isArabic = language === "ar";

   
   const toggleMenu = () => setIsMenuOpen((prev) => !prev);

   
   const navLinks = [
      { to: "/", label: isArabic ? "الرئيسية" : "Home" },
      { to: "/services", label: isArabic ? "الخدمات" : "Services" },
      { to: "/about", label: isArabic ? "معلومات عنا" : "About" },
      { to: "/contact", label: isArabic ? "اتصل بنا" : "Contact" },
   ];

   return (
      <nav className="fixed w-full z-50 bg-[rgba(0,0,0,0.6)] backdrop-blur-md  transition-all duration-500 ease-in-out">
         <div className="max-w-360 mx-auto py-4 md:px-2 lg:px-6 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="inline-block">
               <img
                  src="/imgs/companylogo.png"
                  alt="Company Logo"
                  className="w-24 h-10"
               />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center md:space-x-4 lg:space-x-8">
               {navLinks.map((link, index) => (
                  <Link
                     key={index}
                     to={link.to}
                     className="text-sm font-medium uppercase tracking-wider transition-all duration-300 text-[#d4af37] hover:text-white"
                  >
                     {link.label}
                  </Link>
               ))}
            </div>

            {/* Desktop Buttons */}
            <div className="hidden md:flex items-center md:gap-2  lg:gap-4">
               <button
                  onClick={toggleLanguage}
                  className="px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 text-[#d4af37] hover:text-white border border-[#D4AF37] hover:bg-[#D4AF37]/80"
               >
                  {isArabic ? "English" : "العربية"}
               </button>

               <Link
                  to="/login"
                  className="px-6 py-2.5 text-sm font-medium rounded-full transition-all duration-300 text-[#d4af37] hover:text-white border border-[#D4AF37] hover:bg-[#D4Af37]/80"
               >
                  {isArabic ? "تسجيل الدخول" : "Client Login"}
               </Link>

               <Link
                  to="/book-now"
                  className="px-6 py-2.5 text-sm font-medium rounded-full transition-all duration-300 text-[#1a1a1a] bg-[#D4AF37] hover:bg-[#c9a227]"
               >
                  {isArabic ? "احجز الآن" : "Book Now"}
               </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
               onClick={toggleMenu}
               className="md:hidden text-[#d4af37] focus:outline-none"
            >
               {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
         </div>

         {/*Mobile Dropdown Menu */}
         {isMenuOpen && (
            <div className="md:hidden bg-[rgba(0,0,0,0.8)] backdrop-blur-md text-white absolute top-full left-0 w-full flex flex-col items-center py-6 space-y-4 transition-all duration-300">
               {navLinks.map((link, index) => (
                  <Link
                     key={index}
                     to={link.to}
                     onClick={() => setIsMenuOpen(false)} // close on link click
                     className="text-sm uppercase tracking-wider text-[#d4af37] hover:text-white transition"
                  >
                     {link.label}
                  </Link>
               ))}

               <button
                  onClick={() => {
                     toggleLanguage();
                     setIsMenuOpen(false);
                  }}
                  className="px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 text-[#d4af37] border border-[#D4AF37] hover:bg-[#D4AF37]/80 hover:text-white"
               >
                  {isArabic ? "English" : "العربية"}
               </button>

               <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-6 py-2 text-sm font-medium rounded-full border border-[#D4AF37] text-[#d4af37] hover:bg-[#D4AF37]/80 hover:text-white transition"
               >
                  {isArabic ? "تسجيل الدخول" : "Client Login"}
               </Link>

               <Link
                  to="/book-now"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-6 py-2 text-sm font-medium rounded-full bg-[#D4AF37] text-[#1a1a1a] hover:bg-[#c9a227] transition"
               >
                  {isArabic ? "احجز الآن" : "Book Now"}
               </Link>
            </div>
         )}
      </nav>
   );
}

export default NavBar;

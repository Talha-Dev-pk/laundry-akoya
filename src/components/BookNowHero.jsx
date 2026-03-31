import React from "react";

function BookNowHero() {
   return (
      <>
         <div
            className="min-h-screen py-8 sm:py-12 pt-16 sm:pt-20 px-3 sm:px-4 lg:px-8 relative "
            style={{
               background:
                  "linear-gradient(rgb(44, 36, 22) 0%, rgb(74, 59, 42) 30%, rgb(107, 91, 71) 60%, rgb(249, 247, 244) 100%)",
            }}
         >
            <div className="absolute inset-0 bg-gradient-to-b from-[#D4AF37]/10 via-[#D4AF37]/5 to-transparent pointer-events-none">
            
            </div>
            <div className="absolute inset-0 opacity-15 pointer-events-none"></div>
         </div>
      </>
   );
}

export default BookNowHero;

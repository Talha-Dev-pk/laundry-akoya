import React from "react";
import NavBar from "../components/NavBar";
import Hero from "../components/ServicesHero";
import MainSection from "../components/ServicesMainSection";
import PersonalizedService from "../components/PersonalizedService";
import Footer from "../components/Footer";

function Services() {
   return (
      <>
         <NavBar />
         <div className="bg-[#f8f5f2]">
            <Hero />
            <MainSection />
            <PersonalizedService />
            <Footer />
         </div>
      </>
   );
}

export default Services;

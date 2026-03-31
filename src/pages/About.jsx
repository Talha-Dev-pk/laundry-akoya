import React from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import AboutHero from "../components/AboutHero";
import ChooseAkoya from "../components/ChooseAkoya";
import ServiceJourney from "../components/ServiceJourny";
import FabricSpecialists from "../components/FabricSpecilists";

function About() {
   return (
      <>
         <AboutHero />
         <ChooseAkoya />
         <ServiceJourney />
         <FabricSpecialists />
      </>
   );
}

export default About;

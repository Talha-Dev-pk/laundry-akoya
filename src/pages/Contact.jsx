import React from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import ContactHero from "../components/ContactHero";
import GetInTouch from "../components/GetInTouch";

function Contact() {
   return (
      <>
         <NavBar />
         <ContactHero />
         <GetInTouch />
         <Footer />
      </>
   );
}

export default Contact;

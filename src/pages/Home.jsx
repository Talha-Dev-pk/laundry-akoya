import React from "react";
import NavBar from "../components/NavBar";
import HomeHero from "../components/HomeHero";
import Footer from "../components/Footer";
import HomeMainSection from "../components/HomeMainSection";
import LikeWashed from "../components/LikeWashed";
import AkoyaFragrance from "../components/AkoyaFragrance";
import FinalTouch from "../components/FinalTouch";
import Testimonials from "../components/Testimonials";
import AkoyaClub from "../components/AkoyaClub";
import Working from "../components/Working";

function Home() {
   return (
      <>
         <div className="bg-[#f8f5f2]">
            <HomeHero />
            <HomeMainSection />
         </div>
         <LikeWashed />
         <AkoyaFragrance />
         <FinalTouch />
         <Working />
         <Testimonials />
         <AkoyaClub />
      </>
   );
}

export default Home;

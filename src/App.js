import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Pages/Navbar";
import Home from "./Pages/Home";
import AICC from "./Pages/AICC";
import Services from "./Pages/Services";
import Talent from "./Pages/Talent";
import Team from "./Pages/Team";
import Contact from "./Pages/Contact";
import Hero from "./Pages/Navbar";
import FeaturesSection from "./Pages/FeaturesSection";
import AboutAICompany from "./Pages/AboutAICompany";
import MissionVision from "./Pages/MissionVision";
import Vision from "./Pages/Vision";
import BeforeAfterSection from "./Pages/BeforeAfterSection";
import ExperienceSection from "./Pages/ExperienceSection";
import OurValues from "./Pages/OurValues";
import Footer from "./Pages/Footer";
import MapSection from "./MapSection ";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <AboutAICompany />
              {/* <MissionVision /> */}
              <Vision/>
              <BeforeAfterSection />
              <ExperienceSection />
              <OurValues />
              <Services />
              <Contact/>
              <MapSection/>
              {/* <FeaturesSection /> */}
              
              {/* <AICC/> */}
              {/* <About />
              <Services />
              <OurWork />
              <Testimonial />
              <Contact /> */}
            </>
          }
        />

        {/* <Route path="/" element={<Hero />} /> */}
        {/* <Route path="/" element={<AICC />} /> */}
        {/* <Route path="/" element={<Services />} /> */}
        {/* <Route path="/" element={<Talent />} /> */}
        {/* <Route path="/" element={<Team />} /> */}
        {/* <Route path="/" element={<Contact />} /> */}
      </Routes>
      <Footer/>
    </>
  );
}

export default App;

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaRobot, FaBolt, FaLock } from "react-icons/fa";
import "./AboutAICompany.css";

export default function AboutAICompany() {
  const features = [
    {
      icon: <FaRobot />,
      text: "AI solutions tailored for real-world challenges",
    },
    { icon: <FaBolt />, text: "Fast and scalable implementation" },
    { icon: <FaLock />, text: "Transparent, explainable, and ethical AI" },
  ];
  useEffect(() => {
    AOS.init({
      duration: 800, // animation duration
      easing: "ease-in-out",
      once: true, // whether animation should happen only once
    });
  }, []);

  return (
    <section className="about-ai-section py-5">
      <div className="container">
        <div className="row align-items-center">
          {/* Left: AI Image Collage */}
          <div className="col-lg-6 mb-4 mb-lg-0 d-flex justify-content-center">
            <div className="collage-wrapper floating">
              <div className="pill">
                <img
                  src="https://png.pngtree.com/png-clipart/20230927/original/pngtree-artificial-intelligence-modern-computing-concept-png-image_13140126.png"
                  alt="AI Visual"
                  data-aos="fade-right"
                />
              </div>
            </div>
          </div>

          {/* Right: About Us Content */}
          <div className="col-lg-6">
            <div className="pe-lg-5">
              {/* <h2 className="badge  mb-3" style={{color:"#8A6354"}}>About Us</h2> */}
              <h2
                className="  mb-3"
                style={{ color: "#8A6354" }}
                data-aos="zoom-in"
              >
                {" "}
                About Us
              </h2>
              <h1
                className="display-5 fw-bold text-gradient animate-fade-up"
                data-aos="zoom-in"
              >
                Transforming Businesses with AI
              </h1>
              <p
                className="lead text-muted mb-4 animate-fade-up delay-1"
                data-aos="zoom-in"
              >
                At NovaMind AI, we design intelligent AI software that turns
                complex data into actionable insights. From machine learning
                models to automation pipelines, we empower companies to make
                smarter decisions.
              </p>

              <ul className="text-muted features-list" data-aos="zoom-in">
                {features.map((f, idx) => (
                  <li
                    key={idx}
                    className={`feature-item animate-fade-up delay-${idx + 2}`}
                  >
                    <span className="feature-icon-glass">{f.icon}</span>
                    {f.text}
                  </li>
                ))}
              </ul>

              <p
                className="text-muted mt-3 animate-fade-up delay-5"
                data-aos="zoom-in"
              >
                Our team ensures each solution is production-ready and aligned
                with your business goals. With clients across multiple
                industries, we’re shaping the future of intelligent software.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

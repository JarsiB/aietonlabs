import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ExperienceSection .css"; // ✔ corrected

const experiences = [
  {
    title: "Loan Risk Assessment & Underwriting Agent",
    points: [
      "AI engines for evaluation of individuals and high-value collaterals—property, vehicles, commercial assets—optimizing loan and insurance decisions.",
      "Solution for property collateral review for the title deeds written in various languages.",
      "Solution built in 8 weeks – 4 resources (AI, UX, Services).",
      "AI Tools used – Cursor.AI, ChatGPT, Google DocAI, Claude.AI, GraphRag.",
    ],
  },
  {
    title: "Expert Solvers – Business Super Agents",
    points: [
      "AI-powered operations specialists for complex insurance and business processes. Examples: Injury Claims Solver, Death Claim Solver, Property Risk Assessor, and more.",
      "Strategic co-pilot to deliver deeper insight, rapid transformation, and smarter outcomes.",
      "Solution being built in eight weeks– 4 resources (AI, UX, Services).",
      "AI Tools used – Claude.ai, Bolt.new, Cursor.ai.",
    ],
  },
  {
    title: "Illustrations, Predictions & Financial Modelling",
    points: [
      "High-precision modelling with interactive visual narratives. Enables complex calculations, scenario analysis, and transparent decision intelligence.",
      "Solution built in 5 weeks – 5 resources (AI, UX, Services).",
      "AI Tools used – ChatGPT, Bolt.new, Cursor.ai, Motiff.",
    ],
  },
  {
    title: "Digital Twin & Simulation",
    points: [
      "Next-gen AI simulations for complex engineering—Oil & Gas Field Digital Twins, IoT-driven scenario modelling, and operational foresight.",
      "Created a core solution in AWS in 4 weeks time with 3 resources (AWS, UX, Services).",
      "AI Tools used – Bolt.new, Cursor.ai, Motiff.ai.",
    ],
  },
];

const ExperienceSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 800, // animation duration
      easing: "ease-in-out",
      once: true, // whether animation should happen only once
    });
  }, []);
  return (
    <section className="experience-section bg-white">
      <div className="container-fluid">
        <div className="row g-4">
          {/* Left - Carousel in Card */}
          <div className="col-lg-6 d-flex justify-content-center align-items-start">
            <div className="experience-card w-100">
              <div
                id="experienceCarousel"
                className="carousel slide"
                data-bs-ride="carousel"
                data-aos="zoom-in"
              >
                {/* Carousel Inner */}
                <div
                  className="carousel-inner"
                  style={{
                    height: "100%", // fill entire card height
                  }}
                >
                  {experiences.map((exp, idx) => (
                    <div
                      className={`carousel-item ${idx === 0 ? "active" : ""}`}
                      key={idx}
                    >
                      <h3 className="fw-bold mb-3">{exp.title}</h3>
                      <ul>
                        {exp.points.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Carousel Indicators (dots only) */}
                <div className="carousel-indicators mt-3">
                  {experiences.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      data-bs-target="#experienceCarousel"
                      data-bs-slide-to={idx}
                      className={idx === 0 ? "active" : ""}
                      aria-current={idx === 0 ? "true" : undefined}
                      aria-label={`Slide ${idx + 1}`}
                    ></button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Image + Stats */}
          <div className="col-lg-6">
            <div className="row g-0 h-100">
              <div className="col-12">
                <img
                  src="https://plus.unsplash.com/premium_photo-1683121710572-7723bd2e235d?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Service"
                  className="img-fluid w-100 h-100 object-fit-cover rounded"
                  data-aos="zoom-in"
                />
              </div>
              <div
                className="col-12 bg-primary text-white p-5 rounded mt-2"
                data-aos="zoom-in"
              >
                <h3 className="fw-bold mb-4">
                  We provide the best service for clients
                </h3>
                <div className="row">
                  <div className="col-6">
                    <h2 className="fw-bold">100+</h2>
                    <p className="mb-0">People</p>
                    <small className="text-light">
                      Adipiscing elit, do eiusmod.
                    </small>
                  </div>
                  <div className="col-6">
                    <h2 className="fw-bold">12</h2>
                    <p className="mb-0">Years</p>
                    <small className="text-light">Sed do eiusmod tempor.</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

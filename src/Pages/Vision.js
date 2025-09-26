import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Vision.css";
import visionImg from "../assets/i6.jpg";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Vision() {
  useEffect(() => {
    AOS.init({
      duration: 800, // animation duration
      easing: "ease-in-out",
      once: true, // whether animation should happen only once
    });
  }, []);
  return (
    <section
      className="mission-section"
      style={{ backgroundColor: "#8A6354;" }}
    >
      <div className="container">
        <div className="row align-items-start mission-row">
          {/* Left Side Images */}
          <div className="col-lg-6">
            <div className="image-grid">
              {/* Big Image */}
              <div className="big-image" data-aos="zoom-in">
                <img
                  src="https://www.westend61.de/images/0001515153pw/smiling-business-people-having-discussion-in-meeting-while-sitting-at-office-JSRF01362.jpg"
                  alt="Mission Visual"
                />
              </div>

              {/* Small Images */}
              <div className="small-images" data-aos="zoom-in">
                <img
                  src="https://wallpapers.com/images/hd/discussion-on-a-negotiable-business-matter-o0t9if7kx19k1vqm.jpg"
                  alt="Team"
                />
                <img
                  src="https://www.westend61.de/images/0001515122pw/business-people-having-discussion-in-meeting-while-sitting-at-office-JSRF01331.jpg"
                  alt="Strategy"
                  data-aos="zoom-in"
                />
              </div>
            </div>
          </div>

          {/* Right Side Text */}
          <div
            className="col-lg-6 d-flex flex-column justify-content-center"
            data-aos="fade-left"
          >
            <div className="d-flex align-items-center mb-3">
              <div className="icon-box me-3">
                <i className="bi bi-sliders"></i>
              </div>
              <h2
                className="mission-title fw-bolder fs-1"
                style={{ color: "#151f33" }}
              >
                Our mission
              </h2>
            </div>
            <p className="mission-text text-white">
              Our mission is to help businesses transform with AI. We simplify
              complex systems, boost innovation, and enable smarter decisions to
              create real impact across industries.
              <br />
              <br />
              We are committed to delivering practical, scalable, and ethical AI
              solutions that solve real-world challenges, improve operational
              efficiency, and unlock new growth opportunities across industries
              globally. Our approach combines domain expertise, design thinking,
              and bold execution to ensure every AI initiative creates tangible
              value.
            </p>

            {/* Highlighted Card */}
            <div className="highlight-card-unique d-flex align-items-center mt-4 p-3">
              <div className="icon-circle me-3">
                <i className="bi bi-lightning-fill spinning-icon"></i>
              </div>
              <p className="mb-0 highlight-text">
                We focus on practical AI solutions that are scalable, ethical,
                and deliver measurable results for enterprises globally.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

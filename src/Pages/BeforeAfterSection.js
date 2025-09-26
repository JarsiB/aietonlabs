import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./BeforeAfterSection.css"; // custom styles

const BeforeAfterSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 800, // animation duration
      easing: "ease-in-out",
      once: true, // whether animation should happen only once
    });
  }, []);
  return (
    <section className="before-after-section text-white p-5">
      <div className="container ">
        <div className="row align-items-start">
          {/* Left Column - Vision Text */}
          <div
            className="col-lg-5 mb-4 mb-lg-0 d-flex align-items-start"
            data-aos="fade-right"
          >
            <div>
              <div className="d-flex align-items-center mb-3">
                <div className="icon-box me-3">
                  <i className="bi bi-sliders"></i>
                </div>
                <h2 className="section-title" style={{ color: "#8A6354" }}>
                  Our Vision
                </h2>
              </div>

              <p className="vision-text">
                We aim to create intelligent, ethical, and human-centric
                software that reshapes industries and enhances lives. Our vision
                is to integrate AI seamlessly into everyday enterprise
                processes, making organizations smarter, faster, and more
                adaptive.
              </p>

              <p className="vision-text">
                By combining innovation with responsibility, we strive to
                deliver solutions that are transparent, secure, and scalable.
                Our goal is not just to build technology, but to build trust and
                empower people across the globe.
              </p>

              <p className="vision-text">
                Through collaboration, creativity, and cutting-edge AI research,
                we envision a future where businesses thrive and communities
                benefit from smarter, data-driven decisions.
              </p>
            </div>
          </div>

          {/* Right Column - Zig-Zag Image Grid */}
          <div className="col-lg-7">
            <div className="image-grid">
              <div className="grid-item item2">
                <img
                  src="https://the-bg.com/wp-content/uploads/2019/11/Crucial-conversation-scaled.jpg"
                  alt="img2"
                  className="img-fluid rounded"
                  data-aos="zoom-in"
                />
              </div>

              <div className="grid-item item1">
                <img
                  src="https://img95.699pic.com/photo/50126/6749.jpg_wh860.jpg"
                  alt="img1"
                  className="img-fluid rounded"
                  data-aos="zoom-in"
                />
              </div>

              <div className="grid-item item3">
                <img
                  src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTT6TLOZ1h4j-_GR3INwu4jhTi7uJzyRGViookBGnUpbLoluYJN"
                  alt="img3"
                  className="img-fluid rounded"
                  data-aos="zoom-in"
                />
              </div>

              <div className="grid-item item4">
                <img
                  src="https://media.odi.org/images/Woman-standing-at-reception-desk-s.2e16d0ba.fill-367x245.jpg"
                  alt="img4"
                  className="img-fluid rounded"
                  data-aos="zoom-in"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;

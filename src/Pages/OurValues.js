import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./OurValues.css";

const OurValues = () => {
  useEffect(() => {
    AOS.init({
      duration: 800, // animation duration
      easing: "ease-in-out",
      once: true, // whether animation should happen only once
    });
  }, []);
  return (
    <section className="steps-section py-5">
      <div className="container">
        {/* Section Title */}
        <div className="row mb-5">
          <div className="col text-center">
            <h2 className="section-title fw-bold">Unlock Your Potential</h2>
            <p className="section-subtitle text-white-50">
              Discover how we empower your growth and success
            </p>
          </div>
        </div>

        <div className="row text-center justify-content-center">
          {/* Step 1 */}
          <div
            className="col-md-4 mb-5 position-relative"
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            <div className="step-circle">01</div>
            <div className="step-card p-3">
              <img
                src="https://fptsoftware.com/-/media/project/fpt-software/fso/pages/vietnam-as-it-destination/skilled-workforceed-1-1.jpg?h=1360&iar=0&w=1000&modified=20230717103636&hash=0660B8A0D7885B95B731FCDC72918C6A"
                alt="Step 1"
                className="img-fluid rounded"
              />
              <h5 className="fw-bold mt-3">
                Drives Innovation Through Diversity
              </h5>
              <p>
                Diverse teams with fresh perspectives improve problem-solving
                and outcomes. Positions your company as inclusive and committed
                to empowering employees.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div
            className="col-md-4 mb-5 position-relative"
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            <div className="step-circle">02</div>
            <div className="step-card p-3">
              <img
                src="https://img.freepik.com/premium-photo/group-discussion-professional-colleague-office-teamwork-businesswoman-manager-meeting-business-generative-ai_163305-220894.jpg"
                alt="Step 2"
                className="img-fluid rounded"
              />
              <h5 className="fw-bold mt-3">
                Offers Flexible Part-Time Employment Options
              </h5>
              <p>
                Attract and retain top talent by providing flexible work
                arrangements that meet returnees’ needs and expand the talent
                pool. Faster onboarding and higher retention lower overall
                recruitment expenses.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div
            className="col-md-4 mb-5 position-relative"
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            <div className="step-circle">03</div>
            <div className="step-card p-3">
              <img
                src="https://protoinfrastack-myfirstbucketb8884501-fnnzvxt2ee5v.s3.amazonaws.com/2lTBNh0aiEG8NRAnOqbSH7Z99p1QJsnyRQ4E.png"
                alt="Step 3"
                className="img-fluid rounded"
              />
              <h5 className="fw-bold mt-3">
                Access to Experienced, Skilled Talent
              </h5>
              <p>
                Tap into a pool of proven technical professionals ready to
                contribute immediately. Efficiently addresses talent shortages
                in key technical and leadership positions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Animated SVG Arrows */}
      <svg
        className="steps-arrows"
        viewBox="0 0 1200 300"
        preserveAspectRatio="none"
      >
        <path
          d="M 200 150 C 400 50, 600 250, 800 150"
          stroke="#00aaff"
          strokeWidth="3"
          fill="transparent"
          strokeDasharray="10,10"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-20"
            dur="1s"
            repeatCount="indefinite"
          />
        </path>
        <path
          d="M 800 150 C 1000 50, 1100 250, 1200 150"
          stroke="#00aaff"
          strokeWidth="3"
          fill="transparent"
          strokeDasharray="10,10"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-20"
            dur="1s"
            repeatCount="indefinite"
          />
        </path>
      </svg>
    </section>
  );
};

export default OurValues;

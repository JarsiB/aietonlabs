// import React from "react";
// import { Link } from "react-router-dom";
// import "./Home.css"; // import the CSS file
// import bgImage from "../assets/i6.jpg"; 
// function Home() {
//   return (
//     <>
//       <section
//         className="home-hero"
//         style={{
//           backgroundImage: `url(${bgImage})`,
//           minHeight: "100vh",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           backgroundRepeat: "no-repeat",
//           paddingTop: "140px",
//         }}
//       >
        
//         {/* Overlay */}
//         <div className="home-overlay"></div>

//         <div className="container hero-content">
//           <div className="row align-items-center">
//             <div className="col-lg-6">
//               <h1 className="hero-title animate-fade-up mt-4">
//                 Innovate. Transform. Build.
//               </h1>
//               <p className="hero-subtitle animate-fade-up delay-1 mt-3">
//                 Aieton Labs is a cutting-edge AI company transforming legacy
//                 systems and complex operations into intelligent,
//                 high-performance enterprises.
//               </p>
//               <Link
//                 to="/get-started"
//                 className="btn btn-start animate-fade-up delay-2 mt-4"
//               >
//                 Get started now →
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// export default Home;
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css"; // import your CSS
import bg1 from "../assets/i6.jpg";
import bg2 from "../assets/i7-pica.png";
import bg3 from "../assets/i8.jpg";

function Home() {
  const carouselImages = [bg1, bg2, bg3];

  return (
    <>
      <section
        className="home-hero"
        style={{
          minHeight: "100vh",
          paddingTop: "10px",
          // position: "relative",
        }}
      >
        <div
          id="heroCarousel"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            {carouselImages.map((img, idx) => (
              <div
                key={idx}
                className={`carousel-item ${idx === 0 ? "active" : ""}`}
                style={{
                  backgroundImage: `url(${img})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  minHeight: "100vh",
                  position: "relative",
                }}
              >
                {/* Overlay */}
                <div className="home-overlay"></div>

                {/* Hero Content */}
                <div className="container hero-content">
                  <div
                    className="row align-items-center"
                    style={{ minHeight: "100vh" }}
                  >
                    <div className="col-lg-6">
                      <h1 className="hero-title animate-fade-up mt-4">
                        Innovate. Transform. Build.
                      </h1>
                      <p className="hero-subtitle animate-fade-up delay-1 mt-3">
                        Aieton Labs is a cutting-edge AI company transforming
                        legacy systems and complex operations into intelligent,
                        high-performance enterprises.
                      </p>
                      <Link
                        to="/get-started"
                        className="btn btn-start animate-fade-up delay-2 mt-4"
                      >
                        Get started now →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Controls */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden " >Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>
    </>
  );
}

export default Home;

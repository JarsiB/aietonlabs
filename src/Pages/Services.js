import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Services.css";

const Services = () => {
  const services = [
    {
      icon: "bi-cpu",
      title: "Transform.AI",
      text: `We modernize and accelerate legacy applications with purpose-built AI Co-Pilots. Legacy Requirements Co-Pilot extracts and simplifies system requirements. Design Co-Pilot reimagines UX and architecture. Migrate Co-Pilot automates code and data migration, while Test Co-Pilot ensures quality and reliability.`,
    },
    {
      icon: "bi-palette",
      title: "Design Labs",
      text: `Our labs create exceptional digital experiences through Metaverse, VR, AR, mobile apps, AI content, and documents. We enable faster collaboration, smarter workflows, clear content design, and immersive training, providing strategic guidance for content and tech transformation.`,
    },
    {
      icon: "bi-bar-chart",
      title: "Data Labs",
      text: `We transform data into actionable insights with analytics, machine learning, and AI. Our solutions include simulations, interactive visualizations, immersive VR environments, and digital twins to optimize operations and enable smarter decision-making across physical and digital systems.`,
    },
  ];
  useEffect(() => {
    AOS.init({
      duration: 800, // animation duration
      easing: "ease-in-out",
      once: true, // whether animation should happen only once
    });
  }, []);

  return (
    <section className="services-section py-5">
      <div className="container">
        {/* Header */}
        <div className="mb-5 text-center">
          {/* <h2 className="badge bg-gradient-primary mb-2">SERVICES</h2> */}
          <h1 style={{ color: "white" }}>Services</h1>
          {/* <span className="badge bg-gradient-primary mb-2">SERVICES</span> */}
          {/* <h2 className="fw-bold text-white">
            Transforming Business with{" "}
            <span className="highlight">Next-Gen Solutions</span>
          </h2> */}
        </div>

        {/* Services Grid */}
        <div
          className="row g-4"
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="1500"
        >
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="service-card text-center p-4 h-100">
                <div className="icon-circle mx-auto mb-3">
                  <i className={`bi ${service.icon}`}></i>
                </div>
                <h5 className="fw-bold">{service.title}</h5>
                <p className="text-white">{service.text}</p>
                <button className="btn btn-outline-primary btn-sm mt-2">
                  READ MORE →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

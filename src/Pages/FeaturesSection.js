import React from "react";
import { FaLightbulb, FaHeadset, FaDollarSign } from "react-icons/fa";
import "./FeaturesSection.css";

function FeaturesSection() {
  const features = [
    {
      icon: <FaLightbulb />,
      title: "Innovative Solutions",
      subtitle:
        "We deliver creative AI-powered solutions to transform your business operations.",
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      subtitle:
        "Our dedicated team ensures round-the-clock support for seamless customer experience.",
    },
    {
      icon: <FaDollarSign />,
      title: "Affordable Excellence",
      subtitle:
        "We combine high-quality services with competitive pricing for maximum value.",
    },
  ];

  return (
    <section className="features-section py-5">
      <div className="container">
        <div className="row g-4">
          {features.map((feature, idx) => (
            <div key={idx} className="col-md-4">
              <div className="feature-card text-center p-4 h-100">
                <div className="feature-icon mb-3">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-subtitle mt-3">{feature.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;

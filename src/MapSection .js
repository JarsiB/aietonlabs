import React from "react";
import "./MapSection .css";

const MapSection = () => {
  return (
    <section className="map-section">
      <div className="container-fluid">
        <h3 className="mb-4">Our Location</h3>
        <div className="map-container">
          <iframe
            title="Aieton Labs Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.444441061907!2d80.254097!3d13.026204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267e7f3f51b11%3A0xabcdef1234567890!2sWilbur%20Coworking%2C%20Chennai!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default MapSection;

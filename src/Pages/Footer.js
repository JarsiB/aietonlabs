import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Footer.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Footer = () => {
  useEffect(() => {
    AOS.init({
      duration: 800, // animation duration
      easing: "ease-in-out",
      once: true, // whether animation should happen only once
    });
  }, []);
  return (
    <footer className="footer-section">
      <div className="footer-content container py-5 text-white">
        <div className="row align-items-start">
          {/* Company Info */}
          <div
            className="col-md-3 mb-4"
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            <h6 className="fw-bold">AIETON LABS PRIVATE LIMITED</h6>
            <p className="small mb-1">Info@Aieton.co.in</p>
            <p className="small mb-1">Ph: +91 9940450686</p>
            <p className="small">
              Wilbur Coworking, 77, 2nd Floor, Chamiers Rd, opp. Crown Plaza,
              Austin Nagar, Alwarpet, Chennai, Tamil Nadu 600028
            </p>
          </div>

          {/* Company Links */}
          <div
            className="col-md-2 mb-4"
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            <h6 className="fw-bold">Company</h6>
            <ul className="list-unstyled small">
              <li>
                <a href="#">About us</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
              <li>
                <a href="#">Contact us</a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div
            className="col-md-2 mb-4"
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            <h6 className="fw-bold">Follow us</h6>
            <div className="d-flex gap-2">
              <a href="#" className="social-icon">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="bi bi-medium"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="bi bi-telegram"></i>
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div
            className="col-md-5 mb-4"
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            <h6 className="fw-bold">Stay Updated</h6>
            <p className="small">
              Subscribe to our newsletter for latest updates.
            </p>
            <div className="newsletter-box d-flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="form-control newsletter-input"
              />
              <button className="btn newsletter-btn">Subscribe</button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom text-center py-3 text-white">
        <p className="small mb-0" data-aos="zoom-in">
          © 2025 Aieton Labs .Designed with for creativity.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

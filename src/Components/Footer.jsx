import React from "react";
import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaArrowRight,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";



const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Our Products", path: "/products" },
    { name: "Our Process", path: "/our-process" },
    {
      name: "Private Label Manufacturing",
      path: "/private-labelling",
    },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="balaji-new-footer">

      <div className="balaji-footer-container">

        <div className="balaji-footer-row">

          {/* LOGO */}
          <div className="balaji-footer-brand">

            <Link to="/" onClick={scrollToTop}>
              <img
                src="/img/logo.png"
                alt="Shri Balaji Food Product"
                className="balaji-footer-logo"
              />
            </Link>

            <p>Pure Taste, Rich Tradition</p>

          </div>

          {/* QUICK LINKS */}
          <div className="balaji-footer-links">

            <h4>Quick Links</h4>

            <ul>
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={scrollToTop}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* GET IN TOUCH */}
          <div className="balaji-footer-contact">

            <h4>Get In Touch</h4>

            <a href="tel:+919266773521">
              <FaPhone />
              <span>+91 92667 73521</span>
            </a>

            <a href="mailto:shreebalajifoodproduct3@gmail.com">
              <FaEnvelope />
              <span>
                shreebalajifoodproduct3@gmail.com
              </span>
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Karan+Vihar+New+Delhi"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLocationDot />
              <span>
                Karan Vihar, New Delhi, Delhi, India
              </span>
            </a>

          </div>

          {/* FOLLOW US */}
          <div className="balaji-footer-follow">

            <h4>Follow Us</h4>

            <div className="balaji-social-icons">

              <a
                href="https://www.facebook.com/shribalajifood"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://www.instagram.com/shribalajifood.ig"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.youtube.com/@ShriBalajiFoodProduct"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>

              {/* Add your official LinkedIn URL */}
              {/* <span
                className="balaji-social-disabled"
                title="LinkedIn URL pending"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </span> */}

            </div>

          </div>

          {/* ENQUIRE NOW */}
          <div className="balaji-footer-enquiry">

            <Link
              to="/contact"
              onClick={scrollToTop}
              className="balaji-enquiry-btn"
            >
              Enquire Now <FaArrowRight />
            </Link>

          </div>

        </div>

      </div>

      {/* GOLDEN CURVED LINE */}
      <div className="balaji-footer-wave">

        <svg
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="balajiGoldenLine">
              <stop offset="0%" stopColor="#ffeab0" />
              <stop offset="30%" stopColor="#d7a63c" />
              <stop offset="60%" stopColor="#ffe7a0" />
              <stop offset="100%" stopColor="#d5a12e" />
            </linearGradient>
          </defs>

          <path
            d="M -10 125 C 400 -65, 950 130, 1450 -10"
            fill="none"
            stroke="url(#balajiGoldenLine)"
            strokeWidth="6"
          />
        </svg>

      </div>

      {/* PEACOCK FEATHER */}
      <img
        src="/img/peacock-feather.png"
        className="balaji-footer-feather"
        alt=""
        aria-hidden="true"
      />

      {/* COPYRIGHT */}
     {/* COPYRIGHT SECTION */}
<div className="balaji-footer-copyright">

  <p>
    © {new Date().getFullYear()} Shri Balaji Food Product.
    All Rights Reserved.
  </p>

  <span className="balaji-footer-divider">|</span>

  <p>Pure Taste, Rich Tradition</p>

  {/* DEVELOPER CREDIT */}
  <p className="balaji-developer-credit">
    Designed & Developed by{" "}
    <a
      href="https://viraladsmedia.com/"
      target="_blank"
      rel="noopener noreferrer"
    >
      Viral Ads Media
      <FaArrowUpRightFromSquare />
    </a>
  </p>

</div>

    </footer>
  );
};

export default Footer;
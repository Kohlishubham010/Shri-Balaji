import React from "react";
import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaWhatsapp,
} from "react-icons/fa6";

const Footer = () => {

  // Contact Number Apply Option
  const phoneNumber = "+919266773521";

  // WhatsApp Number Apply Option
  const whatsappNumber = "919266773521";

  const whatsappMessage =
    "Hello, I am interested in your products.";

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Shop", path: "/shop" },
    { name: "Gallery", path: "/gallery" },
    {
      name: "Private Label Manufacturing",
      path: "/contact",
    },
    { name: "Contact Us", path: "/contact" },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>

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
                  <li key={item.name}>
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

              <a href={`tel:${phoneNumber}`}>
                <FaPhone />
                <span>+91 92667 73521</span>
              </a>

              <a href="tel:+919560967883">
                <FaPhone />
                <span>+91 9560967883</span>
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

        {/* COPYRIGHT SECTION */}
        <div className="balaji-footer-copyright">

          <p>
            © {new Date().getFullYear()} Shri Balaji Food Product.
            All Rights Reserved.
          </p>

          <span className="balaji-footer-divider">|</span>

          <p>Pure Taste, Rich Tradition</p>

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

      {/* FLOATING CONTACT ICONS START */}

      <div className="balaji-floating-contact">

        {/* CONTACT CALL ICON */}
        <a
          href={`tel:${phoneNumber}`}
          className="balaji-floating-btn balaji-floating-call"
          title="Call Us"
          aria-label="Call Us"
        >
          <FaPhone aria-hidden="true" />
        </a>

        {/* WHATSAPP ICON */}
        <a
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="balaji-floating-btn balaji-floating-whatsapp"
          title="Chat on WhatsApp"
          aria-label="Chat on WhatsApp"
        >
          <FaWhatsapp aria-hidden="true" />
        </a>

      </div>

      {/* FLOATING CONTACT ICONS END */}

      {/* FLOATING ICON CSS START */}

      <style>{`

        .balaji-floating-contact {
          position: fixed;
          right: 25px;
          bottom: calc(25px + env(safe-area-inset-bottom, 0px));
          z-index: 9999;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .balaji-floating-btn {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #ffffff;
          text-decoration: none;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.25);
          transition: transform 0.3s ease, background 0.3s ease;
        }

        /* Call Icon */

        .balaji-floating-call {
          background: #20503b;
          font-size: 23px;
        }

        /* WhatsApp Icon */

        .balaji-floating-whatsapp {
          background: #25d366;
          font-size: 33px;
        }

        /* Hover Effect */

        .balaji-floating-btn:hover {
          transform: translateY(-4px) scale(1.08);
          color: #ffffff;
        }

        .balaji-floating-call:hover {
          background: #143728;
        }

        .balaji-floating-whatsapp:hover {
          background: #128c7e;
        }

        .balaji-floating-btn:focus-visible {
          outline: 3px solid #e9b949;
          outline-offset: 4px;
        }

        /* Mobile Responsive */

        @media (max-width: 767px) {

          .balaji-floating-contact {
            right: 15px;
            bottom: calc(20px + env(safe-area-inset-bottom, 0px));
            gap: 10px;
          }

          .balaji-floating-btn {
            width: 48px;
            height: 48px;
          }

          .balaji-floating-call {
            font-size: 20px;
          }

          .balaji-floating-whatsapp {
            font-size: 29px;
          }

        }

        @media (prefers-reduced-motion: reduce) {
          .balaji-floating-btn {
            transition: none;
          }

          .balaji-floating-btn:hover {
            transform: none;
          }
        }

      `}</style>

      {/* FLOATING ICON CSS END */}

    </>
  );
};

export default Footer;
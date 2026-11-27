import React from "react";

import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLocationDot,
  FaPhone,
  FaWhatsapp,
  FaAngleRight,
  FaArrowUpRightFromSquare,
  FaYoutube,
} from "react-icons/fa6";

import { Link } from "react-router-dom";

const currentYear = new Date().getFullYear();

// ======================================
// COMPANY INFORMATION
// ======================================

const company = {
  name: "Shree Balaji Food Product",
  brand: "RUKMAN PUJA GHEE",
  phone: "+91 92667 73521",
  phoneLink: "+919266773521",
  whatsapp: "919266773521",
  email: "shreebalajifoodproduct3@gmail.com",
  address: "Karan Vihar, New Delhi, Delhi, India",

  // Add your original social media links
  facebook: "https://www.facebook.com/shribalajifood",
  instagram: "https://www.instagram.com/shribalajifood.ig",
  youtube: "https://www.youtube.com/@ShriBalajiFoodProduct",
};

// ======================================
// QUICK LINKS
// ======================================

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "Blog", path: "/blogs" },
  { name: "Contact Us", path: "/contact" },
];

// ======================================
// ALL PRODUCT CATEGORIES
// ======================================

const products = [
  { name: "Pooja Ghee", path: "/pooja-ghee" },
  { name: "Desi Ghee", path: "/desi-ghee" },
  { name: "Ghee Diya", path: "/ghee-diya" },
  { name: "Cooking Ghee", path: "/cooking-ghee" },
  { name: "Pure Ghee", path: "/pure-ghee" },
  { name: "Ghee Diya Batti", path: "/ghee-diya-batti" },
  { name: "A2 Ghee", path: "/a2-ghee" },
  { name: "Bilona Ghee", path: "/bilona-ghee" },
  { name: "Cow Ghee", path: "/cow-ghee" },
  { name: "A2 Cow Ghee", path: "/a2-cow-ghee" },
  { name: "Organic Cow Ghee", path: "/organic-cow-ghee" },
];

// ======================================
// WHATSAPP MESSAGE
// ======================================

const whatsappMessage = encodeURIComponent(
  "Hello Shree Balaji Food Product, I am interested in your Ghee products. Please share more details and prices."
);

const whatsappUrl =
  `https://wa.me/${company.whatsapp}?text=${whatsappMessage}`;

const mapUrl =
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    company.address
  )}`;

// ======================================
// FOOTER COMPONENT
// ======================================

const Footer = () => {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <footer className="hk-footer">

        {/* BACKGROUND OVERLAY */}

        <div className="hk-footer__background"></div>

        {/* DECORATIVE ELEMENTS */}

        <div className="hk-footer__shape hk-footer__shape--one"></div>
        <div className="hk-footer__shape hk-footer__shape--two"></div>

        <div className="hk-footer__container">

          {/* =========================
              TOP ENQUIRY SECTION
          ========================== */}

          <div className="hk-footer__top">

            <div className="hk-footer__top-content">

              <span className="hk-footer__eyebrow">
                ✦ CONNECT WITH US
              </span>

              <h2>
                Bringing Tradition & Goodness
                <span> To Your Everyday Life.</span>
              </h2>

              <p>
                Connect with us for product information,
                wholesale orders and business enquiries.
              </p>

            </div>

            <div className="hk-footer__top-actions">

              <a
                href={`tel:${company.phoneLink}`}
                className="hk-footer__call-btn"
              >
                <FaPhone />
                <span>Call Us Now</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hk-footer__enquiry-btn"
              >
                <FaWhatsapp />
                <span>Send Enquiry</span>
                <FaArrowUpRightFromSquare />
              </a>

            </div>

          </div>

          {/* =========================
              MAIN FOOTER GRID
          ========================== */}

          <div className="hk-footer__grid">

            {/* =========================
                BRAND INFORMATION
            ========================== */}

            <div
              className="hk-footer__column hk-footer__brand"
              data-aos="fade-up"
              data-aos-duration="700"
            >

              <Link
                to="/"
                onClick={scrollToTop}
                className="hk-footer__logo-link"
              >
                <img
                  src="/img/logo.png"
                  alt="RUKMAN PUJA GHEE"
                  className="hk-footer__logo"
                  loading="lazy"
                />
              </Link>

              <p className="hk-footer__description">
                Shree Balaji Food Product brings you a
                diverse range of ghee products for
                traditional rituals, everyday cooking
                and household needs. We are committed
                to quality, customer satisfaction
                and preserving the goodness of
                Indian traditions.
              </p>

              <h4 className="hk-footer__social-heading">
                Follow & Connect With Us
              </h4>

              {/* SOCIAL MEDIA */}

              <div className="hk-footer__socials">

                {company.facebook && (
                  <a
                    href={company.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    title="Facebook"
                  >
                    <FaFacebookF />
                  </a>
                )}

                {company.instagram && (
                  <a
                    href={company.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    title="Instagram"
                  >
                    <FaInstagram />
                  </a>
                )}
                <a
  href={company.youtube}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="YouTube"
>
  <FaYoutube />
</a>
                {/* <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                >
                  <FaWhatsapp />
                </a>

                <a
                  href={`mailto:${company.email}`}
                  aria-label="Email"
                  title="Email"
                >
                  <FaEnvelope />
                </a> */}

              </div>

            </div>

            {/* =========================
                QUICK LINKS
            ========================== */}

            <div
              className="hk-footer__column"
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="100"
            >

              <h3>Quick Links</h3>

              <ul className="hk-footer__links">

                {quickLinks.map((item) => (
                  <li key={item.path}>

                    <Link
                      to={item.path}
                      onClick={scrollToTop}
                    >
                      <FaAngleRight />
                      <span>{item.name}</span>
                    </Link>

                  </li>
                ))}

              </ul>

            </div>

            {/* =========================
                ALL 11 PRODUCT CATEGORIES
            ========================== */}

            <div
              className="hk-footer__column hk-footer__products"
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="200"
            >

              <h3>Our Category</h3>

              <ul className="hk-footer__links hk-footer__product-list">

                {products.map((product) => (
                  <li key={product.path}>

                    <Link
                      to={product.path}
                      onClick={scrollToTop}
                    >
                      <FaAngleRight />
                      <span>{product.name}</span>
                    </Link>

                  </li>
                ))}

              </ul>

            </div>

            {/* =========================
                CONTACT INFORMATION
            ========================== */}

            <div
              className="hk-footer__column hk-footer__contact"
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="300"
            >

              <h3>Contact Us</h3>

              {/* PHONE */}

              <a
                href={`tel:${company.phoneLink}`}
                className="hk-footer-contact"
              >

                <span className="hk-footer-contact__icon">
                  <FaPhone />
                </span>

                <span className="hk-footer-contact__content">

                  <small>Call Us</small>

                  <span>{company.phone}</span>

                </span>

              </a>

              {/* EMAIL */}

              <a
                href={`mailto:${company.email}`}
                className="hk-footer-contact"
              >

                <span className="hk-footer-contact__icon">
                  <FaEnvelope />
                </span>

                <span className="hk-footer-contact__content">

                  <small>Email Address</small>

                  <span>{company.email}</span>

                </span>

              </a>

              {/* ADDRESS */}

              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hk-footer-contact hk-footer-contact--address"
              >

                <span className="hk-footer-contact__icon">
                  <FaLocationDot />
                </span>

                <span className="hk-footer-contact__content">

                  <small>Visit Our Location</small>

                  <span>{company.address}</span>

                </span>

              </a>

              {/* WHATSAPP */}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hk-footer-contact"
              >

                <span className="hk-footer-contact__icon">
                  <FaWhatsapp />
                </span>

                <span className="hk-footer-contact__content">

                  <small>WhatsApp Enquiry</small>

                  <span>{company.phone}</span>

                </span>

              </a>

            </div>

          </div>

          {/* =========================
              DECORATIVE DIVIDER
          ========================== */}

          <div className="hk-footer__divider">
            <span></span>
            <span>✦</span>
            <span></span>
          </div>

          {/* =========================
              FOOTER BOTTOM
          ========================== */}

          <div className="hk-footer__bottom">

            <p>
              &copy; {currentYear}{" "}
              <strong>{company.name}.</strong>
              {" "}All Rights Reserved.
            </p>

            <p>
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

        </div>

      </footer>

      {/* =========================
          FLOATING WHATSAPP BUTTON
      ========================== */}

      <a
        href={whatsappUrl}
        className="whatsapp-fixed-btn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >

        <span className="whatsapp-fixed-btn__tooltip">
          Chat With Us
        </span>

        <FaWhatsapp />

      </a>

    </>
  );
};

export default Footer;
import React from 'react';
import AOS from "aos";
import { Link } from "react-router-dom";
import {
  FaCalendarDays,
  FaUsers,
  FaCertificate,
  FaCheck,
   FaShieldHalved,
  FaHandHoldingHeart,
  FaGear,
  FaBoxOpen,
 FaChevronRight,
  FaLeaf,
} from "react-icons/fa6";
const products = [
  {
    id: 1,
    name: "Premium Pooja Ghee – 1L",
    image: "/img/ab-pro-2.png",
    link: "/puja-ghee",
  },
  {
    id: 2,
    name: "Pure Cooking Ghee – 15L",
    image: "/img/ab-pro-1.png",
    link: "/cooking-ghee",
  },
  {
    id: 3,
    name: "Private Label Cow Ghee – 10L",
    image: "/img/ab-pro-3.png",
    link: "/private-labelling",
  },
  {
    id: 4,
    name: "Loose Premium Desi Ghee",
    image: "/img/ab-pro-4.png",
    link: "/desi-ghee",
  },
  {
    id: 5,
    name: "Traditional Cow Ghee",
    image: "/img/ab-pro-5.png",
    link: "/cow-ghee",
  },
];
// part 2
const manufacturingProcess = [
  {
    id: 1,
    image: "/img/ab-1.png",
    title: "Milking with Care",
  },
  {
    id: 2,
    image: "/img/ab-2.png",
    title: "Heating Milk and Preparing Curd",
  },
  {
    id: 3,
    image: "/img/ab-3.png",
    title: "Traditionally Wood Churned",
  },
  {
    id: 4,
    image: "/img/ab-4.png",
    title: "Slow Cooking the Butter",
  },
  {
    id: 5,
    image: "/img/ab-5.png",
    title: "Filtering and Packaging",
  },
];
const About = () => {
  return (
    <>
    {/* Contact Banner Section Start */}

<section className="sb-contact-banner">

  <picture>

    {/* Mobile Banner Image */}

    <source
      media="(max-width: 767px)"
      srcSet="/img/mb-about-banner.png"
    />

    {/* Desktop Banner Image */}

    <img
      src="/img/about-banner.png"
      alt="Shri Balaji Food Product - Contact Us"
      className="sb-contact-banner-image"
      loading="eager"
      fetchPriority="high"
    />

  </picture>

</section>

{/* Contact Banner Section End */}

{/* ==============================
    OUR STORY SECTION START
============================== */}

<section className="sb-story-section">

  <div className="container">

    <div className="row align-items-center g-4">

      {/* LEFT SIDE IMAGE */}

      <div className="col-lg-6 col-md-12 col-12">

        <div className="sb-story-image-wrapper">

          <div className="sb-story-image">

            <img
              src="/img/ab-info.png"
              alt="Shri Balaji Food Product Manufacturing Unit"
              loading="lazy"
            />

          </div>

        </div>

      </div>

      {/* RIGHT SIDE CONTENT */}

      <div className="col-lg-6 col-md-12 col-12">

        <div className="sb-story-content">

          {/* Subtitle */}

          <div className="sb-story-subtitle">

            <span>OUR STORY</span>

            <div className="sb-story-line"></div>

          </div>

          {/* Main Heading */}

          <h2>
            About Shri Balaji
            <br className="sb-story-break" />
            Food Product
          </h2>

          {/* About Description */}

          <p>
            Established in 2002, Shri Balaji Food Product
            is a trusted manufacturer and supplier of
            premium quality ghee. With over two decades
            of experience, we are committed to delivering
            pure, hygienic and high-quality ghee to homes,
            businesses and brands across India.
          </p>

          {/* ACHIEVEMENT CARDS */}

          <div className="sb-story-achievements">

            {/* CARD 1 */}

            <div className="sb-story-card">

              <div className="sb-story-icon">
                <FaCalendarDays />
              </div>

              <div className="sb-story-card-text">

                <span>Since</span>

                <h3>2002</h3>

              </div>

            </div>

            {/* CARD 2 */}

            <div className="sb-story-card">

              <div className="sb-story-icon">
                <FaUsers />
              </div>

              <div className="sb-story-card-text">

                <h3>20+</h3>

                <span>Years of Experience</span>

              </div>

            </div>

            {/* CARD 3 */}

            <div className="sb-story-card">

              <div className="sb-story-icon sb-story-badge">

                <FaCertificate />

                <FaCheck className="sb-story-check" />

              </div>

              <div className="sb-story-card-text">

                <h3>Trusted</h3>

                <span>Ghee Manufacturer</span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>

{/* ==============================
    OUR STORY SECTION END
============================== */}

{/* =====================================
    OUR PRODUCTS RANGE SECTION START
===================================== */}

<section className="sb-product-range-section">

  <div className="container">

    {/* Section Heading */}

    <div className="sb-product-range-heading">

      <span className="sb-product-range-line"></span>

      <h2>Our Products Range</h2>

      <span className="sb-product-range-line"></span>

    </div>

    {/* Product Cards */}

    <div className="row g-3 justify-content-center">

      {products.map((product) => (

        <div
          className="col-xl col-lg col-md-4 col-sm-6 col-6"
          key={product.id}
        >

          <Link
            to={product.link}
            className="sb-product-range-card"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
          >

            {/* Product Image */}

            <div className="sb-product-range-image">

              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
              />

            </div>

            {/* Product Name */}

            <div className="sb-product-range-info">

              <h3>{product.name}</h3>

            </div>

          </Link>

        </div>

      ))}

    </div>

  </div>

</section>

{/* =====================================
    OUR PRODUCTS RANGE SECTION END
===================================== */}

{/* =====================================
    WHY CHOOSE US SECTION START
===================================== */}

<section className="sb-why-choose-section">

  <div className="container">

    <div className="sb-why-choose-wrapper">

      <div className="row align-items-center g-0">

        {/* LEFT SIDE HEADING */}

        <div className="col-lg-4 col-md-12 col-12">

          <div className="sb-why-choose-heading">

            <h2>Why Choose Us?</h2>

            <div className="sb-why-choose-decoration">

              <span></span>

              <FaLeaf />

              <span></span>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE FEATURES */}

        <div className="col-lg-8 col-md-12 col-12">

          <div className="sb-why-choose-features">

            {/* Feature 1 */}

            <div className="sb-why-choose-item">

              <div className="sb-why-choose-icon">
                <FaShieldHalved />
              </div>

              <h3>
                Purity
                <br />
                Assured
              </h3>

            </div>

            {/* Feature 2 */}

            <div className="sb-why-choose-item">

              <div className="sb-why-choose-icon">
                <FaHandHoldingHeart />
              </div>

              <h3>
                Hygienic
                <br />
                Processing
              </h3>

            </div>

            {/* Feature 3 */}

            <div className="sb-why-choose-item">

              <div className="sb-why-choose-icon">
                <FaGear />
              </div>

              <h3>
                Efficient
                <br />
                Supply
              </h3>

            </div>

            {/* Feature 4 */}

            <div className="sb-why-choose-item">

              <div className="sb-why-choose-icon">
                <FaBoxOpen />
              </div>

              <h3>
                Private
                <br />
                Labelling
              </h3>

            </div>

            {/* Feature 5 */}

            <div className="sb-why-choose-item">

              <div className="sb-why-choose-icon">
                <FaUsers />
              </div>

              <h3>
                Customer
                <br />
                Satisfaction
              </h3>

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>

{/* =====================================
    WHY CHOOSE US SECTION END
===================================== */}

{/* =====================================
    MANUFACTURING PROCESS SECTION START
===================================== */}

<section className="sb-manufacturing-section">

  <div className="container">

    {/* Section Heading */}

    <div className="sb-manufacturing-heading">

      <span className="sb-manufacturing-line"></span>

      <h2>Our Manufacturing Process</h2>

      <span className="sb-manufacturing-line"></span>

    </div>

    {/* Manufacturing Process Steps */}

    <div className="row g-4 justify-content-center sb-manufacturing-row">

      {manufacturingProcess.map((item, index) => (

        <div
          className="col-lg col-md-4 col-sm-6 col-6 sb-manufacturing-column"
          key={item.id}
        >

          <div className="sb-manufacturing-item">

            {/* Process Image */}

            <div className="sb-manufacturing-image">

              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
              />

            </div>

            {/* Process Title */}

            <div className="sb-manufacturing-content">

              <h3>{item.title}</h3>

            </div>

            {/* Process Arrow */}

            {index !== manufacturingProcess.length - 1 && (

              <div
                className="sb-manufacturing-arrow"
                aria-hidden="true"
              >

                <FaChevronRight />

              </div>

            )}

          </div>

        </div>

      ))}

    </div>

  </div>

</section>

{/* =====================================
    MANUFACTURING PROCESS SECTION END
===================================== */}

{/* =====================================
    OUR COMMITMENT SECTION START
===================================== */}

<section className="sb-commitment-section">

  <div className="container-fluid p-0">

    <div className="sb-commitment-wrapper">

      <div className="row g-0 align-items-center">

        {/* LEFT SIDE IMAGE */}

        <div className="col-lg-5 col-md-5 col-12">

          <div className="sb-commitment-image">

            <img
              src="/img/ab-ft.png"
              alt="Premium Quality Pure Desi Ghee"
              loading="lazy"
            />

          </div>

        </div>

        {/* RIGHT SIDE CONTENT */}

        <div className="col-lg-7 col-md-7 col-12">

          <div className="sb-commitment-content">

            <span className="sb-commitment-subtitle">
              OUR COMMITMENT
            </span>

            <h2>
              Pure Ghee, Consistent Quality
              <br className="sb-commitment-break" />
              and Long-Term Trust
            </h2>

            {/* Golden Leaf Decoration */}

            <div className="sb-commitment-decoration">

              <span></span>

              <svg
                viewBox="0 0 60 45"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 39 C5 12 38 17 56 2
                  C55 29 35 46 5 39Z"
                  fill="#91c600"
                  stroke="#b9db43"
                />

                <path
                  d="M2 43 Q29 29 49 10"
                  stroke="#315c08"
                  strokeWidth="2"
                />

                <path
                  d="M18 32 L17 20 M29 25 L42 26"
                  stroke="#315c08"
                  strokeWidth="1.5"
                />
              </svg>

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>

{/* =====================================
    OUR COMMITMENT SECTION END
===================================== */}

    </>
  )
}

export default About

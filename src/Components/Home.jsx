import { useId, useState } from "react";
import { Link } from "react-router-dom";
import Carousel from "react-bootstrap/Carousel";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";

import {
  FaLeaf,
  FaShieldHalved,
  FaHandshake,
  FaGear,
  FaBoxesStacked,
  FaArrowRight,
} from "react-icons/fa6";

import "bootstrap/dist/css/bootstrap.min.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
// info code



  const features = [
    {
      icon: <FaShieldHalved />,
      title: "Premium Quality",
    },
    {
      icon: <FaGear />,
      title: "Custom Packaging",
    },
    {
      icon: <FaBoxesStacked />,
      title: "Flexible Quantity",
    },
    {
      icon: <FaHandshake />,
      title: "End-to-End Support",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

const gheeProcessData = [
  {
    id: 1,
    image: "/img/in1.png",
    title: "Milking with Care",
    description:
      "Fresh milk is collected with care, maintaining hygiene and quality throughout the process.",
  },
  {
    id: 2,
    image: "/img/in2.png",
    title: "Heating Milk and Preparing Curd",
    description:
      "Milk is carefully heated and fermented into rich curd for traditional ghee preparation.",
  },
  {
    id: 3,
    image: "/img/in3.png",
    title: "Traditionally Wood Churned",
    description:
      "The curd is churned using a traditional wooden bilona to extract rich and wholesome butter.",
  },
  {
    id: 4,
    image: "/img/in4.png",
    title: "Slow Cooking the Butter",
    description:
      "Butter is slowly heated to remove moisture and produce aromatic golden ghee.",
  },
  {
    id: 5,
    image: "/img/in5.png",
    title: "Filtering and Packaging",
    description:
      "The prepared ghee is carefully filtered and hygienically packaged to preserve its freshness and aroma.",
  },
];
// end info code
const categories = [
  {
    id: 1,
    name: "A2 Cow Ghee",
    image: "/img/A2 COW GHEE.png",
    link: "/a2-cow-ghee",
  },
  {
    id: 2,
    name: "Puja Ghee",
    image: "/img/puja ghee.png",
    link: "/puja-ghee",
  },
  
  {
    id: 4,
    name: "Ghee Diya",
    image: "/img/Ghee Diya.webp",
    link: "/ghee-diya",
  },
  {
    id: 3,
    name: "Buffalo Bilona Ghee",
    image: "/img/BUFFALO BILONA GHEE.png",
    link: "/cow-ghee",
  },
  {
    id: 5,
    name: "Desi Ghee",
    image: "/img/Desi Ghee.webp",
    link: "/desi-ghee",
  },
  {
    id: 6,
    name: "Cooking Medium Ghee",
    image: "/img/Cooking medium ghee.png",
    link: "/cooking-ghee",
  },
  
 
  {
    id: 9,
    name: "Gir Cow Ghee",
    image: "/img/Gir cow ghee.png",
    link: "/bilona-ghee",
  },
  {
    id: 10,
    name: "Ghee Wick",
    image: "/img/Ghee Diya Batti.webp",
    link: "/a2-ghee",
  },
  {
    id: 11,
    name: "Organic Cow Ghee",
    image: "/img/ORGANIC COW GHEE.png",
    link: "/organic-cow-ghee",
  },
];
// faq
const gheeFaqData = [
  {
    id: 1,
    question: "What types of ghee do you manufacture?",
    answer:
      "Shri Balaji Food Product manufactures and supplies Desi Ghee, Cow Ghee, Cooking Ghee, Pooja Ghee and Loose Premium Desi Ghee in different packaging sizes.",
  },
  {
    id: 2,
    question: "Do you provide private labelling services?",
    answer:
      "Yes, we provide private labelling and customized packaging solutions to help businesses launch their own ghee brands according to their requirements.",
  },
  {
    id: 3,
    question: "What is the difference between cooking ghee and pooja ghee?",
    answer:
      "Cooking ghee is intended for food preparation, while pooja ghee is intended for religious rituals, lighting diyas and other devotional purposes. Always check the product label before use.",
  },
  {
    id: 4,
    question: "Do you supply ghee in bulk quantities?",
    answer:
      "We offer ghee in different packaging sizes, including 1 litre, 10 litres and 15 litres. Contact our team for bulk order requirements, pricing and availability.",
  },
  {
    id: 5,
    question: "How do you maintain the quality of your ghee?",
    answer:
      "We focus on quality manufacturing, hygienic processing and consistent product quality to provide reliable ghee products to our customers.",
  },
];
// end faq
// LOGO - shared data for Home logo slider
const logos = [
  {
    id: 1,
    name: "IndiaMART",
    image: "/img/11.jfif",
    link: "https://www.indiamart.com/shribalaji-foodproduct/",
  },
  {
    id: 2,
    name: "ExportersIndia",
    image: "/img/12.jfif",
    link: "https://www.exportersindia.com/",
  },
  {
    id: 3,
    name: "TradeIndia",
    image: "/img/13.jfif",
    link: "https://www.shribalajifoodsproduct.com/",
  },
  {
    id: 4,
    name: "Justdial",
    image: "/img/14.jfif",
    link: "https://www.justdial.com/",
  },
  {
    id: 5,
    name: "Flipkart",
    image: "/img/15.png",
    link: "https://www.flipkart.com/store/rukman",
  },
  {
    id: 6,
    name: "Amazon",
    image: "/img/16.png",
    link: "https://www.amazon.in/s/ref=bl_dp_s_web_0?ie=UTF8&search-alias=aps&field-keywords=RUKMAN",
  },
  {
    id: 7,
    name: "Meesho",
    image: "/img/17.png",
    link: "https://www.meesho.com/RUKMANGHEE?ms=2",
  },
  {
    id: 8,
    name: "JioMart",
    image: "/img/18.png",
    link: "https://www.jiomart.com/",
  },
];
// END LOGO

const Home = () => {
  const gradientId = useId();
  const [activeFaq, setActiveFaq] = useState(null);
  const [certificateImage, setCertificateImage] = useState(null);
  
  const toggleFaq = (id) => {
    setActiveFaq((previous) =>
      previous === id ? null : id
    );
  };
  return (
   <>
  {/* Banner Section Start */}

<div className="home-banner">
  <Carousel
    controls={true}
    indicators={false}
    interval={3000}
    pause={false}
  >

    {/* Banner 1 */}
    <Carousel.Item>
      <picture>
        {/* Mobile Banner */}
        <source
          media="(max-width: 767px)"
          srcSet="/img/mb-banner11.png"
        />

        {/* Desktop Banner */}
        <img
          src="/img/banner11.png"
          className="d-block w-100"
          alt="Banner 1"
        />
      </picture>
    </Carousel.Item>

    {/* Banner 2 */}
    <Carousel.Item>
      <picture>
        {/* Mobile Banner */}
        <source
          media="(max-width: 767px)"
          srcSet="/img/mb-banner12.png"
        />

        {/* Desktop Banner */}
        <img
          src="/img/banner12.png"
          className="d-block w-100"
          alt="Banner 2"
        />
      </picture>
    </Carousel.Item>

    {/* Banner 3 */}
    <Carousel.Item>
      <picture>
        {/* Mobile Banner */}
        <source
          media="(max-width: 767px)"
          srcSet="/img/mb-banner13.png"
        />

        {/* Desktop Banner */}
        <img
          src="/img/banner3.png"
          className="d-block w-100"
          alt="Banner 3"
        />
      </picture>
    </Carousel.Item>

  </Carousel>
</div>

{/* Banner Section End */}
{/* category */}
<section className="ghee-category-section">

      <div className="ghee-category-container">

        {/* Section Heading */}

        <div className="ghee-category-heading">
          <h2>Explore Categories</h2>
        </div>

        {/* Category Slider */}

        <Swiper
          modules={[Navigation, Autoplay]}
          className="ghee-category-slider"
          direction="horizontal"
          slidesPerView={2}
          spaceBetween={12}
          slidesPerGroup={1}
          loop={true}
          speed={700}
          navigation={true}
          grabCursor={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            320: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            480: {
              slidesPerView: 2,
              spaceBetween: 15,
            },
            576: {
              slidesPerView: 3,
              spaceBetween: 15,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 18,
            },
            992: {
              slidesPerView: 6,
              spaceBetween: 20,
            },
            1200: {
              slidesPerView: 6,
              spaceBetween: 20,
            },
          }}
        >

          {categories.map((category) => (

            <SwiperSlide key={category.id}>

              <Link
                to={category.link}
                className="ghee-category-card"
              >

                {/* Category Image */}

                <div className="ghee-category-image">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                  />
                </div>

                {/* Category Name */}

                <h3>{category.name}</h3>

              </Link>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
{/* end category */}
{/* about  */}
{/* =====================================
    ABOUT DAIRY FARM SECTION START
===================================== */}

<section className="dairy-about-section">

  <div className="container">

    <div className="row align-items-center">

      {/* LEFT IMAGE */}

      <div className="col-lg-6 col-md-12 col-sm-12" data-aos="fade-right" data-aos-duration="1500">

        <div className="dairy-about-image-wrapper">

          <div className="dairy-about-shape"></div>

          <div className="dairy-about-dashed"></div>

          <div className="dairy-about-image">

            <img
              src="/img/about-ghee.png"
              alt="Our Dairy Farm"
              loading="lazy"
            />

          </div>

        </div>

      </div>

      {/* RIGHT CONTENT */}

      <div className="col-lg-6 col-md-12 col-sm-12" data-aos="fade-left" data-aos-duration="1500">

        <div className="dairy-about-content">

          <span className="dairy-about-subtitle">
            ABOUT US
          </span>

          <h2>
            Know About Our Ghee Manufacturing & Our Journey
          </h2>

          <p>
            Established in 2002, Shri Balaji Food Product is a Delhi-based manufacturer and supplier of premium-quality ghee products. We specialize in Desi Ghee, Cow Ghee, Cooking Ghee, Pooja Ghee, and Loose Ghee, manufactured with a focus on purity, hygiene, and consistent quality.
          </p>

          <p>
            With over two decades of experience, we also offer private labelling and customized packaging solutions, helping businesses establish their own ghee brands. Our commitment to quality manufacturing, reliable supply, and customer satisfaction drives our continued growth.
          </p>

          <Link
            to="/about"
            className="dairy-about-btn"
          >
            Read More
          </Link>

        </div>

      </div>

    </div>

  </div>

</section>

{/* =====================================
    ABOUT DAIRY FARM SECTION END
===================================== */}
{/* end about */}
{/* =====================================
    GHEE MANUFACTURING PROCESS START
===================================== */}

<section className="balaji-process-section">

  <div className="container-fluid">

    <div className="row align-items-center">

      {/* LEFT SIDE */}

      <div className="col-lg-5 col-md-12 col-sm-12">

        <div className="balaji-process-left">

          {/* Top Tree Image */}

          <div className="balaji-process-tree">
            <img
              src="/img/info1.png"
              alt="Natural Farm Tree"
              loading="lazy"
            />
          </div>

          {/* Heading */}

          <div className="balaji-process-heading" data-aos="fade-right" data-aos-duration="1500">

            <h2>
              The Traditional
              <br />
              Journey Of Our
              <br />
              Ghee
            </h2>

          </div>

          {/* Bottom Cow Image */}

          <div className="balaji-process-cow">
            <img
              src="/img/info2.png"
              alt="Traditional Dairy Farm"
              loading="lazy"
            />
          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="col-lg-7 col-md-12 col-sm-12">

        <div className="balaji-process-timeline">

          {gheeProcessData.map((item) => (

            <div
              className="balaji-process-item"
              key={item.id}
            >

              {/* Timeline Number */}

              <div className="balaji-process-number">
                {item.id}
              </div>

              {/* Information Card */}

              <div className="balaji-process-card">

                {/* Process Image */}

                <div className="balaji-process-image">

                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />

                </div>

                {/* Process Information */}

                <div className="balaji-process-info">

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  </div>

</section>

{/* =====================================
    GHEE MANUFACTURING PROCESS END
===================================== */}
{/* text */}
{/* =====================================
    GHEE QUALITY SECTION START
===================================== */}

<section className="balaji-quality-section">

  <div className="container">

    <div className="row align-items-center">

      {/* LEFT CONTENT */}

      <div className="col-lg-6 col-md-12 col-sm-12" data-aos="fade-right" data-aos-duration="1500">

        <div className="balaji-quality-content">

          <h2>Taste First, Then Decide</h2>

          <p>
            At Shri Balaji Food Product, we focus on purity,
            hygienic manufacturing and consistent quality.
            Our premium ghee products bring authentic taste
            and traditional goodness to every meal.
            Experience the quality and richness of our ghee
            with every spoonful.
          </p>

        </div>

      </div>

      {/* RIGHT IMAGE AREA */}

      <div className="col-lg-6 col-md-12 col-sm-12" data-aos="fade-left" data-aos-duration="1500">

        <div className="balaji-quality-images">

          {/* Decorative Border */}

          <div className="balaji-quality-border"></div>

          {/* Main Image */}

          <div className="balaji-quality-main">

            <img
              src="/img/check1.png"
              alt="Ghee Manufacturing and Quality Testing"
              loading="lazy"
            />

          </div>

          {/* Second Image */}

          <div className="balaji-quality-small">

            <img
              src="/img/check3.png"
              alt="Fresh Milk and Pure Ghee"
              loading="lazy"
            />

          </div>

          {/* Quality Badge */}

          <div className="balaji-quality-badge">

            <img
              src="/img/check2.png"
              alt="Quality Commitment"
              loading="lazy"
            />

          </div>

        </div>

      </div>

    </div>

  </div>

</section>

{/* =====================================
    GHEE QUALITY SECTION END
===================================== */}
{/* end text */}
{/* prp */}
<section className="sb-private-section">

      {/* PRIVATE LABEL MANUFACTURING */}
      <div className="sb-private-top">

        {/* Manufacturing Background */}
        <div className="sb-private-factory">
          <img
            src="/img/check3.png"
            alt="Ghee Manufacturing Plant"
            loading="lazy"
          />
        </div>

        <div className="sb-private-container">

          <div className="sb-private-row">

            {/* LEFT CONTENT */}
            <div className="sb-private-content">

              <span className="sb-private-subtitle">
                Partner with Us for
              </span>

              <h2>
                Private Label
                <br />
                Ghee Manufacturing
              </h2>

              <p>
                Have your own ghee brand with us.
                <br />
                We manufacture premium quality ghee
                under your brand name.
              </p>

              <Link
                to="/contact"
                onClick={scrollToTop}
                className="sb-private-gold-btn"
              >
                Start Your Own Brand
                <FaArrowRight />
              </Link>

            </div>

            {/* CENTER BRAND IMAGE */}
            <div className="sb-private-brand">

              <img
                src="/img/offer-image1.png"
                alt="Your Brand, Our Quality, Our Expertise"
                loading="lazy"
              />

            </div>

            {/* RIGHT FEATURES */}
            <div className="sb-private-features">

              {features.map((feature, index) => (
                <div
                  className="sb-private-feature"
                  key={index}
                >
                  <span className="sb-private-icon">
                    {feature.icon}
                  </span>

                  <span>{feature.title}</span>
                </div>
              ))}

            </div>

          </div>

        </div>

        {/* GOLDEN CURVED DIVIDER */}
        <div className="sb-private-wave">

          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradientId}>
                <stop
                  offset="0%"
                  stopColor="#d6a138"
                />
                <stop
                  offset="45%"
                  stopColor="#fff0b5"
                />
                <stop
                  offset="100%"
                  stopColor="#d6a138"
                />
              </linearGradient>
            </defs>

            <path
              d="M0 65 C240 -10 420 5 650 35
                 S990 55 1180 20
                 S1360 25 1440 65
                 L1440 100 L0 100 Z"
              fill="#fbefd0"
            />

            <path
              d="M0 65 C240 -10 420 5 650 35
                 S990 55 1180 20
                 S1360 25 1440 65"
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="6"
            />

          </svg>

        </div>

      </div>

      {/* TRADITIONAL PROCESS & ABOUT SECTION */}
      <div className="sb-private-bottom">

        {/* BILONA POT IMAGE */}
        <img
          src="/img/offer-image.png"
          alt="Traditional Bilona Ghee Process"
          className="sb-private-bilona"
          loading="lazy"
        />

        {/* COW DECORATION */}
        <img
          src="/img/cow-golden.png"
          alt=""
          className="sb-private-cow"
          aria-hidden="true"
          loading="lazy"
        />

        <div className="sb-private-container">

          <div className="sb-private-bottom-row">

            {/* OUR TRADITIONAL PROCESS */}
            <div className="sb-private-process">

              <h3>Our Traditional Process</h3>

              <p>
                Made using the traditional bilona
                method with the finest milk,
                ensuring unmatched taste and
                superior nutrition.
              </p>

              <Link
                to="/our-process"
                onClick={scrollToTop}
                className="sb-private-green-btn"
              >
                Know More
                <FaArrowRight />
              </Link>

            </div>

            {/* ABOUT COMPANY */}
            <div className="sb-private-about">

              <h3>
                About Shri Balaji Food Product
              </h3>

              <p>
                With a commitment to quality and
                purity, Shri Balaji Food Product
                is a trusted name in premium
                ghee manufacturing.
              </p>

              <Link
                to="/about"
                onClick={scrollToTop}
                className="sb-private-green-btn"
              >
                Our Story
                <FaArrowRight />
              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
{/* =====================================
    CERTIFICATION SECTION START
===================================== */}

{/* <section className="balaji-certification-section">

  <div className="container">

    

    <div className="balaji-certification-heading">

      <h2>Certifications</h2>

      <p>
        At Shri Balaji Food Product, we are committed to
        maintaining purity, safety and consistent quality
        across our ghee manufacturing process.
      </p>

      <p className="balaji-fssai-number">
        FSSAI Lic. No. 13318005000181
      </p>






    </div>



    <div className="balaji-certification-logos">

      <div className="row align-items-center justify-content-center">



        <div className="col-lg-3 col-md-4 col-6">

          <button
            type="button"
            className="balaji-certification-item"
            onClick={() => setCertificateImage("/img/cir.png")}
            aria-label="View FSSAI Certificate"
          >
            <img
              src="/img/cir.png"
              alt="FSSAI Certificate"
              loading="lazy"
            />
          </button>

        </div>

       

        <div className="col-lg-3 col-md-4 col-6">

          <button
            type="button"
            className="balaji-certification-item"
            onClick={() => setCertificateImage("/img/cir2.png")}
            aria-label="View Trademark Certificate"
          >
            <img
              src="/img/cir2.png"
              alt="Trademark Registration Certificate"
              loading="lazy"
            />
          </button>

        </div>

      </div>

    </div>

  </div>



  {certificateImage && (

    <div
      className="balaji-certificate-popup"
      onClick={() => setCertificateImage(null)}
      role="dialog"
      aria-modal="true"
      aria-label="Certificate Preview"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setCertificateImage(null);
        }
      }}
    >

      <button
        type="button"
        className="balaji-certificate-close"
        onClick={() => setCertificateImage(null)}
        aria-label="Close Certificate"
        autoFocus
      >
        &times;
      </button>

      <div
        className="balaji-certificate-popup-content"
        onClick={(event) => event.stopPropagation()}
      >

        <img
          src={certificateImage}
          alt="Full Size Certificate"
        />

      </div>

    </div>

  )}

</section> */}

{/* =====================================
    CERTIFICATION SECTION END
===================================== */}
{/* end prp */}
{/* faq */}
{/* =====================================
    GHEE FAQ SECTION START
===================================== */}

<section className="balaji-faq-section">

  <div className="container">

    {/* SECTION HEADING */}

    <div className="balaji-faq-heading">

      <h2>FAQ's</h2>

    </div>

    <div className="row align-items-center">

      {/* LEFT FAQ AREA */}

      <div className="col-lg-6 col-md-12 col-sm-12">

        <div className="balaji-faq-list">

          {gheeFaqData.map((item) => (

            <div
              key={item.id}
              className={`balaji-faq-item ${
                activeFaq === item.id ? "active" : ""
              }`}
            >

              {/* QUESTION */}

              <button
                type="button"
                className="balaji-faq-question"
                onClick={() => toggleFaq(item.id)}
                aria-expanded={activeFaq === item.id}
                aria-controls={`faq-answer-${item.id}`}
              >

                <span>{item.question}</span>

                <span
                  className="balaji-faq-icon"
                  aria-hidden="true"
                >
                  {activeFaq === item.id ? "−" : "+"}
                </span>

              </button>

              {/* ANSWER */}

              <div
                id={`faq-answer-${item.id}`}
                className="balaji-faq-answer"
                aria-hidden={activeFaq !== item.id}
              >

                <div className="balaji-faq-answer-inner">

                  <p>{item.answer}</p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* RIGHT IMAGE AREA */}

      <div className="col-lg-6 col-md-12 col-sm-12">

        <div className="balaji-faq-image">

          <img
            src="/img/faq-image.png"
            alt="Shri Balaji Food Product Ghee"
            loading="lazy"
          />

        </div>

      </div>

    </div>

  </div>

</section>

{/* =====================================
    GHEE FAQ SECTION END
===================================== */}
{/* end faq */}
{/* logo */}
<section className="brand-logo-section">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-12">

            {/* Section Heading */}
            <div className="brand-logo-heading">
              <span>OUR ONLINE PRESENCE</span>

              <h2>Our Trusted Platforms</h2>

              <p>
                Find us across leading online marketplaces.
              </p>
            </div>

            {/* Logo Slider */}
            <div className="brand-logo-slider">

              <Swiper
                modules={[
                  Navigation,
                  Autoplay,
                  Pagination,
                ]}
                slidesPerView={2}
                spaceBetween={15}
                loop={true}
                speed={800}
                navigation={true}
                pagination={{
                  clickable: true,
                  dynamicBullets: true,
                }}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                grabCursor={true}
                breakpoints={{
                  576: {
                    slidesPerView: 3,
                    spaceBetween: 15,
                  },
                  768: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                  },
                  1024: {
                    slidesPerView: 5,
                    spaceBetween: 20,
                  },
                  1200: {
                    slidesPerView: 6,
                    spaceBetween: 20,
                  },
                }}
              >
                {logos.map((logo) => (
                  <SwiperSlide key={logo.id}>
                    <a
                      href={logo.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brand-logo-card"
                      aria-label={`Visit ${logo.name}`}
                    >
                      <img
                        src={logo.image}
                        alt={logo.name}
                        loading="lazy"
                        draggable={false}
                      />
                    </a>
                  </SwiperSlide>
                ))}
              </Swiper>

            </div>
          </div>
        </div>
      </div>
            </section>    
{/* end logo part */}
{/* map */}
{/* Google Map Section Start */}

<section className="balaji-map-section">

  <div className="container-fluid p-0">

    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13998.32238702357!2d77.055922758211!3d28.70218998125427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d0682eb9deb1d%3A0x662b68fa3190c830!2sPart%204%2C%20Phase%203%2C%20Block%20G%2C%20Karan%20Vihar%2C%20Sultanpuri%2C%20Delhi%2C%20110086!5e0!3m2!1sen!2sin!4v1795774378941!5m2!1sen!2sin"
      width="100%"
      height="350"
      style={{ border: 0 }}
      allowFullScreen={true}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      title="Shri Balaji Food Product Location"
    ></iframe>

  </div>

</section>

{/* Google Map Section End */}
{/* brand */}
<section className="balaji-trust-section">
      <div className="container">
        <div className="balaji-trust-row">

          {/* 100% PURE & NATURAL */}
          <div className="balaji-trust-item">
            <FaLeaf className="balaji-trust-icon" />

            <div className="balaji-trust-text">
              <span>100% Pure</span>
              <span>& Natural</span>
            </div>
          </div>

          {/* PREMIUM QUALITY */}
          <div className="balaji-trust-item">
            <FaShieldHalved className="balaji-trust-icon" />

            <div className="balaji-trust-text">
              <span>Premium</span>
              <span>Quality</span>
            </div>
          </div>

          {/* FSSAI LOGO */}
          <div className="balaji-trust-item">
            <img
              src="/img/fssai1.png"
              alt="FSSAI"
              className="balaji-trust-fssai"
              loading="lazy"
            />
          </div>

          {/* ISO CERTIFICATION */}
          {/* <div className="balaji-trust-item">
            <img
              src="/img/iso1.png"
              alt="ISO 22000:2018"
              className="balaji-trust-iso"
              loading="lazy"
            />
          </div> */}

          {/* TRUSTED MANUFACTURER */}
          <div className="balaji-trust-item">
            <FaHandshake className="balaji-trust-icon" />

            <div className="balaji-trust-text">
              <span>Trusted</span>
              <span>Manufacturer</span>
            </div>
          </div>

        </div>
      </div>
    </section>
{/* end barnd */}

   </>
  )
}

export default Home

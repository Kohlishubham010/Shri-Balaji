import { useState } from "react";
import { Link } from "react-router-dom";
import Carousel from "react-bootstrap/Carousel";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "bootstrap/dist/css/bootstrap.min.css";
import "swiper/css";
import "swiper/css/navigation";
// info code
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
    image: "/img/A2 cow ghee.webp",
    link: "/a2-cow-ghee",
  },
  {
    id: 2,
    name: "Puja Ghee",
    image: "/img/pooja ghee.webp",
    link: "/puja-ghee",
  },
  {
    id: 3,
    name: "Cow Ghee",
    image: "/img/cow ghee.webp",
    link: "/cow-ghee",
  },
  {
    id: 4,
    name: "Ghee Diya",
    image: "/img/Ghee Diya.webp",
    link: "/ghee-diya",
  },
  {
    id: 5,
    name: "Desi Ghee",
    image: "/img/Desi Ghee.webp",
    link: "/desi-ghee",
  },
  {
    id: 6,
    name: "Cooking Ghee",
    image: "/img/Cooking Ghee.webp",
    link: "/cooking-ghee",
  },
  {
    id: 7,
    name: "Ghee Diya Batti",
    image: "/img/Ghee Diya Batti.webp",
    link: "/ghee-diya-batti",
  },
  {
    id: 8,
    name: "Pure Ghee",
    image: "/img/Pure Ghee.webp",
    link: "/Pure-ghee",
  },
  {
    id: 9,
    name: "Bilona Ghee",
    image: "/img/bilona ghee.webp",
    link: "/bilona-ghee",
  },
  {
    id: 10,
    name: "A2 Ghee",
    image: "/img/A2 Ghee.webp",
    link: "/a2-ghee",
  },
  {
    id: 11,
    name: "Organic Cow Ghee",
    image: "/img/organic cow ghee.webp",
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
const Home = () => {
  const [activeFaq, setActiveFaq] = useState(null);
  
  const toggleFaq = (id) => {
    setActiveFaq((previous) =>
      previous === id ? null : id
    );
  };
const [certificateImage, setCertificateImage] = useState(null);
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
      <img
        src="/img/banner1.png"
        className="d-block w-100"
        alt="Banner"
      />
    </Carousel.Item>

    {/* Banner 2 */}
    <Carousel.Item>
      <img
        src="/img/banner2.png"
        className="d-block w-100"
        alt="Banner"
      />
    </Carousel.Item>

    {/* Banner 3 */}
    <Carousel.Item>
      <img
        src="/img/banner3.png"
        className="d-block w-100"
        alt="Banner"
      />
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
{/* =====================================
    CERTIFICATION SECTION START
===================================== */}

<section className="balaji-certification-section">

  <div className="container">

    {/* Section Heading */}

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

    {/* Certification Images */}

    <div className="balaji-certification-logos">

      <div className="row align-items-center justify-content-center">

        {/* FSSAI Certificate */}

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

        {/* Trademark Certificate */}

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

  {/* CERTIFICATE IMAGE POPUP */}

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

</section>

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
   </>
  )
}

export default Home

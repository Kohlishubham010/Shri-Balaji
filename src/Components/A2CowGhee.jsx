import React, { useState } from "react";

const products = [
  {
  id: 1,
  name: "Private Labelling Of Cow Ghee",
  price: "850",
  unit: "Litre",
  moq: "",

  images: [
    "/img/product/A1.1.png",
    "/img/product/A1.2.webp",
    "/img/product/A1.3.png",
  ],

  video: "",
  brochure: "",

  // Add your actual contact number
  phone: "+919266773521",
  whatsapp: "+919266773521",

  specifications: [
    ["Made From Milk Type", "A2"],
    ["Net Quantity", "1 L"],
    ["Packaging Size", "1 L"],
    ["Cow Breed", "Desi"],
    ["Processing Method", "Cream Based"],
    ["Ghee Type", "Cow Ghee"],
    ["Packaging Type", "Glass Jar"],
    ["Dietary Preference", "Grass-fed"],
    ["Form", "Handmade"],
    ["Additives", "No Additives"],
    ["FSSAI Certified", "Lab Tested, FSSAI"],
  ],

  description:
    "Shri Balaji Food Product offers premium Private Labelling of Cow Ghee for businesses looking to build their own brand. Our pure and high-quality cow ghee is carefully processed, hygienically packed, and customized with your brand name, logo, and packaging requirements. We provide reliable manufacturing, consistent quality, and flexible packaging solutions to help you launch and grow your ghee brand with confidence.",
},
  {
  id: 2,
  name: "Private Labeling Services",
  price: "750",
  unit: "Litre",
  moq: "",

  images: [
    "/img/product/A2.1.png",
    "/img/product/A2.2.png",
    "/img/product/A1.4.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "+919266773521",

  specifications: [
    ["Made From Milk Type", "A1"],
    ["Net Quantity", "15 kg"],
    ["Packaging Size", "500 ml"],
    ["Cow Breed", "Desi"],
    ["Processing Method", "Cream Based"],
    ["Ghee Type", "Cow Ghee"],
    ["Dietary Preference", "Grass-fed"],
    ["Packaging Type", "Tin"],
    ["Form", "Handmade"],
    ["Additives", "No Additives"],
    ["FSSAI Certified", "Lab Tested, FSSAI"],
    ["Ghee Variant", "Plain"],
  ],

  description:
    "Shri Balaji Food Product offers premium Private Labelling of Cow Ghee for businesses looking to build their own brand. Our pure and high-quality cow ghee is carefully processed, hygienically packed, and customized with your brand name, logo, and packaging requirements. We provide reliable manufacturing, consistent quality, and flexible packaging solutions to help you launch and grow your ghee brand with confidence.",
},
  {
  id: 3,
  name: "Private Labelling Cow Ghee",
  price: "750",
  unit: "Litre",
  moq: "",

  images: [
    "/img/product/A3.1.png",
    "/img/product/A3.2.png",
    "/img/product/A1.4.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Made From Milk Type", "A2"],
    ["Net Quantity", "10 L"],
    ["Packaging Size", "1 L"],
    ["Cow Breed", "Desi"],
    ["Processing Method", "Cream Based"],
    ["Ghee Type", "Cow Ghee"],
    ["Dietary Preference", "Grass-fed"],
    ["Packaging Type", "Bucket"],
    ["Form", "Handmade"],
    ["Additives", "No Additives"],
    ["FSSAI Certified", "FSSAI, Lab Tested"],
  ],

  description:
    "Shri Balaji Food Product offers premium Private Labelling of Cow Ghee for businesses looking to build their own brand. Our pure and high-quality cow ghee is carefully processed, hygienically packed, and customized with your brand name, logo, and packaging requirements. We provide reliable manufacturing, consistent quality, and flexible packaging solutions to help you launch and grow your ghee brand with confidence.",
},
  {
  id: 4,
  name: "A2 Cow Ghee In Plastic Bucket",
  price: "900",
  unit: "Litre",
  moq: "",

  images: [
    "/img/product/A4.1.png",
    "/img/product/A3.2.png",
    "/img/product/A1.4.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Net Quantity", "10L"],
    ["Cow Breed", "Gir"],
    ["Processing Method", "Bilona"],
    ["Ghee Type", "Cow Ghee"],
    ["Packaging Type", "BUCKET"],
    ["Dietary Preference", "Organic Feed"],
    ["Form", "Handmade"],
    ["Additives", "No Additives"],
    ["FSSAI Certified", "Organic, Lab Tested, FSSAI"],
  ],

  description:
    "This A2 cow ghee is processed to maintain purity and traditional quality. Packaged in a sturdy plastic bucket, it is suitable for cooking and daily culinary use.",
},
];

// Reusable Product Card

const ProductCard = ({ product }) => {
  const [activeImage, setActiveImage] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [showGallery, setShowGallery] = useState(false);

  const handleEnquiry = () => {
    if (!product.whatsapp) {
      alert("Please configure your WhatsApp number.");
      return;
    }

    const message = `Hello, I am interested in ${product.name}. Please share more details and your best price.`;

    window.open(
      `https://wa.me/${product.whatsapp}?text=${encodeURIComponent(
        message
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCall = () => {
    if (product.phone) {
      window.location.href = `tel:${product.phone}`;
    } else {
      alert("Please configure your contact number.");
    }
  };

  const nextImage = () => {
    setActiveImage(
      (prev) => (prev + 1) % product.images.length
    );
  };

  const prevImage = () => {
    setActiveImage(
      (prev) =>
        (prev - 1 + product.images.length) %
        product.images.length
    );
  };

  return (
    <div className="pd-card">

      {/* Left Side Product Gallery */}

      <div className="pd-left">
        <div className="pd-gallery">

          {/* Product Thumbnails */}

          <div className="pd-thumbnails">
            {product.images.map((image, index) => (
              <button
                type="button"
                key={index}
                className={`pd-thumbnail ${activeImage === index && !showVideo
                    ? "pd-active"
                    : ""
                  }`}
                onClick={() => {
                  setActiveImage(index);
                  setShowVideo(false);
                }}
                aria-label={`View product image ${index + 1}`}
              >
                <img src={image} alt={product.name} />
              </button>
            ))}

            {/* Video Thumbnail */}

            {product.video && (
              <button
                type="button"
                className={`pd-thumbnail pd-video-thumb ${showVideo ? "pd-active" : ""
                  }`}
                onClick={() => setShowVideo(true)}
                aria-label="Play product video"
              >
                <img
                  src={product.images[0]}
                  alt="Product video"
                />

                <span className="pd-play-icon">▶</span>
              </button>
            )}
          </div>

          {/* Main Product Image */}

          <div className="pd-image-box">
            <div className="pd-main-media">
              {showVideo ? (
                <video
                  src={product.video}
                  controls
                  autoPlay
                  playsInline
                />
              ) : (
                <img
                  src={product.images[activeImage]}
                  alt={product.name}
                />
              )}
            </div>

            <button
              type="button"
              className="pd-more-photos"
              onClick={() => setShowGallery(true)}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="3" y="3" width="18" height="18" />
                <circle cx="8" cy="8" r="1.5" />
                <path d="M3 18l6-6 4 4 4-5 4 5" />
              </svg>

              Get More Photos
            </button>
          </div>
        </div>

        {/* Get Best Quote */}

        <div className="pd-quote">
          <p>Interested in this product?</p>

          <button type="button" onClick={handleEnquiry}>
            ⚑ &nbsp; Get Best Quote
          </button>
        </div>
      </div>

      {/* Right Side Product Information */}

      <div className="pd-right">

        <h2 className="pd-title">{product.name}</h2>

        <div className="pd-price-row">
          <div className="pd-price">
            ₹ {product.price}
            <span>/{product.unit}</span>
          </div>

          <button
            type="button"
            className="pd-latest-price"
            onClick={handleEnquiry}
          >
            Get Latest Price
          </button>
        </div>

        <p className="pd-moq">
          Minimum Order Quantity: <strong>{product.moq}</strong>
        </p>

        {/* Product Brochure */}

        {product.brochure && (
          <a
            href={product.brochure}
            className="pd-brochure"
            target="_blank"
            rel="noreferrer"
          >
            <span className="pd-pdf-icon">PDF</span>
            Product Brochure
          </a>
        )}

        {/* Product Specification Table */}

        <div className="pd-table-wrapper">
          <table className="pd-table">
            <tbody>
              {product.specifications.map(
                ([label, value], index) => (
                  <tr key={index}>
                    <th scope="row">{label}</th>
                    <td>{value}</td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>

        {/* Product Description */}

        <p className="pd-description">
          {product.description}
        </p>

        {/* Action Buttons */}

        <div className="pd-actions">
          <button
            type="button"
            className="pd-interest-btn"
            onClick={handleEnquiry}
          >
            Yes, I am interested!
          </button>

          <button
            type="button"
            className="pd-call-btn"
            onClick={handleCall}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.7 3a2 2 0 0 1-.6 2.1L8 10a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.6l3 .7a2 2 0 0 1 1.7 2z" />
            </svg>

            Call Now
          </button>
        </div>
      </div>

      {/* Full Image Gallery Popup */}

      {showGallery && (
        <div
          className="pd-modal"
          onClick={() => setShowGallery(false)}
        >
          <div
            className="pd-modal-content"
            role="dialog"
            aria-modal="true"
            aria-label="Product image gallery"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="pd-close"
              onClick={() => setShowGallery(false)}
              aria-label="Close gallery"
            >
              ×
            </button>

            <button
              type="button"
              className="pd-arrow pd-prev"
              onClick={prevImage}
              aria-label="Previous image"
            >
              ❮
            </button>

            <img
              src={product.images[activeImage]}
              alt={product.name}
            />

            <button
              type="button"
              className="pd-arrow pd-next"
              onClick={nextImage}
              aria-label="Next image"
            >
              ❯
            </button>

            <div className="pd-image-count">
              {activeImage + 1} / {product.images.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Main Product Section
const A2CowGhee = () => {
  return (
    <>
      {/* Contact Banner Section Start */}

      <section className="sb-contact-banner">

        <picture>

          {/* Mobile Banner Image */}

          <source
            media="(max-width: 767px)"
            srcSet="/img/mb-our-products-banner.png"
          />

          {/* Desktop Banner Image */}

          <img
            src="/img/our product banner.png"
            alt="Shri Balaji Food Product - Contact Us"
            className="sb-contact-banner-image"
            loading="eager"
            fetchPriority="high"
          />

        </picture>

      </section>

      {/* Contact Banner Section End */}
      <section className="sb-gallery-section">      <div className="container-fluid sb-gallery-container">
      <div className="sb-gallery-heading">

        <h2>Explore Our A2 Cow Ghee Product</h2>

        <div className="sb-gallery-decoration">

          <span></span>

          <div className="sb-gallery-diamond"></div>

          <span></span>

        </div>

        <p>
         We are a trusted ghee manufacturer and supplier, offering a wide range of premium-quality A2 Cow Ghee and other ghee products at competitive wholesale prices. Our manufacturing process focuses on purity, hygiene, and consistent quality. We cater to wholesalers, distributors, retailers, and businesses across India. With our customized private labelling and packaging services, we help you launch and grow your own ghee brand. Partner with us to manufacture high-quality ghee under your own brand name.
        </p>

      
    </div ></div></section>

      {/* heading */ }
      < section className = "pd-section" >
        <div className="pd-container">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
    </section >
    </>
  );
};

export default A2CowGhee;

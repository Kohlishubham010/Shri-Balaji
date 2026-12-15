import React, { useState } from "react";

const products = [
 {
  id: 1,
  name: "Rose Fragrance Ghee Diya Batti For Puja",
  price: "280",
  unit: "Kg",
  moq: "",

  images: [
    "/img/product/E5.1.png",
    "/img/product/E5.2.png",
    "/img/product/E5.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Material", "Ghee"],
    ["Pack Size", "Loose"],
    ["Burning Time", "25-30 min"],
    ["Fragrance", "Rose"],
    ["Color", "Pink"],
    ["Form", "Wick Only"],
    ["Packaging Type", "Plastic Jar"],
    ["Weight", "3 g"],
  ],

  description:
    "These pink rose fragrance ghee diya batti are specially crafted for daily puja rituals and festive occasions. Designed for clean, long-lasting burning, these ready-to-use ghee wicks simplify traditional lamp lighting.",
},

  {
  id: 2,
  name: "Rose Pink Ghee Diya Batti Wax Free",
  price: "280",
  unit: "Kg",
  moq: "",

  images: [
    "/img/product/E2.1.png",
    "/img/product/E2.2.png",
    "/img/product/E2.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Wick Shape", "Round"],
    ["Material", "Ghee"],
    ["Make", "Ghee"],
    ["Pack Size", "Loose"],
    ["Burning Time", "40-45 min"],
    ["Fragrance", "Rose"],
    ["Color", "Pink"],
    ["Form", "Wick Only"],
    ["Manufacturing Method", "Handmade"],
    ["Packaging Type", "Plastic Jar"],
    ["Weight", "2.5 g"],
  ],

  description:
    "These rose fragrance ghee diya batti are designed for convenient puja rituals. Known in the trade as rose ghee batti, these ready-to-use wicks ensure a clean and steady flame.",
},
  {
  id: 3,
  name: "Tulsi Fragrance Ghee Diya Batti",
  price: "280",
  unit: "Kg",
  moq: "",

  images: [
    "/img/product/E3.1.png",
    "/img/product/E3.2.png",
    "/img/product/E3.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Material", "Ghee"],
    ["Pack Size", "Loose"],
    ["Burning Time", "40-45 min"],
    ["Fragrance", "Tulsi"],
    ["Color", "Green"],
    ["Form", "Wick Only"],
    ["Packaging Type", "Plastic Jar"],
    ["Weight", "2.5 g"],
  ],

  description:
    "These green ghee diya batti, also known as ghee wicks, are designed for convenient use in daily puja rituals. Each unit is pre-formed for easy lighting and consistent burning.",
},
 {
  id: 4,
  name: "Green Ghee Diya Batti Wax Free",
  price: "280",
  unit: "Kg",
  moq: "",

  images: [
    "/img/product/E3.1.png",
    "/img/product/E3.2.png",
    "/img/product/E3.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Wick Shape", "Round"],
    ["Material", "Ghee"],
    ["Make", "Ghee"],
    ["Pack Size", "Loose"],
    ["Burning Time", "40-45 min"],
    ["Fragrance", "Tulsi"],
    ["Color", "Green"],
    ["Form", "Wick Only"],
    ["Manufacturing Method", "Handmade"],
    ["Packaging Type", "Plastic Jar"],
    ["Weight", "5 g"],
  ],

  description:
    "These green ghee diya batti, commonly known as puja ghee batti, are designed for daily rituals and religious ceremonies. Each piece features a cotton wick embedded in solidified ghee.",
},

  {
  id: 5,
  name: "Ghee Diya Wax Free Pooja Ghee Diya",
  price: "15",
  unit: "Piece",
  moq: "",

  images: [
    "/img/product/E51.1.png",
    "/img/product/E51.2.png",
    "/img/product/E51.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Material", "Ghee"],
    ["Pack Size", "Loose"],
    ["Burning Time", "120-150 min"],
    ["Fragrance", "Natural"],
    ["Color", "Yellow"],
    ["Packaging Type", "Plastic Jar"],
  ],

  description:
    "This ghee diya, also known as a ghee diya batti, is designed for daily puja rituals. It features a pre-filled ghee base with a cotton wick for convenient lighting. This wax-free ghee diya is suitable for traditional worship and religious ceremonies.",
},
 {
  id: 6,
  name: "Cow Ghee Diya Wax Free Pooja Ghee Diya",
  price: "20",
  unit: "Piece",
  moq: "",

  images: [
    "/img/product/E6.1.png",
    "/img/product/E6.2.png",
    "/img/product/E6.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Material", "Ghee"],
    ["Pack Size", "Loose"],
    ["Burning Time", "120-150 min"],
    ["Fragrance", "Natural"],
    ["Color", "Yellow"],
    ["Packaging Type", "Plastic Jar"],
  ],

  description:
    "This pre-filled, wax-free cow ghee diya, also known as a ghee diya batti, features a solid clay holder and is designed for convenient use in puja rituals. It is wax-free and ready to light.",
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

const GheeDiya = () => {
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

        <h2>Explore Our Ghee Diya Product</h2>

        <div className="sb-gallery-decoration">

          <span></span>

          <div className="sb-gallery-diamond"></div>

          <span></span>

        </div>

        <p>
         We are a trusted manufacturer and supplier of premium-quality Ghee Diyas, offering products at competitive wholesale prices. Our Ghee Diyas are carefully crafted for daily puja, religious ceremonies, festivals, and spiritual occasions. We cater to wholesalers, distributors, retailers, and religious product businesses across India. With our customized private labelling and packaging services, we help you launch and grow your own Ghee Diya brand. Partner with us for quality manufacturing, bulk supply, and customized branding solutions tailored to your business needs.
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
  )
}

export default GheeDiya

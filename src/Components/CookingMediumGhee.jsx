import React, { useState } from "react";

const products = [
  {
  id: 1,
  name: "500ml Rukman Gold Cooking Ghee",
  price: "100",
  unit: "Jar",
  moq: "100 Jar",

  images: [
    "/img/product/F1.1.png",
    "/img/product/F1.2.png",
    "/img/product/C2.2.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Made From Milk Type", "Vegetable Oil"],
    ["Type of Oil", "Blended Oil"],
    ["Packaging Size", "500 ml"],
    ["Processing Method", "Vegetable Oil"],
    ["Cow Breed", "Desi"],
    ["Brand", "Rukman"],
    ["Packaging Type", "Plastic Jar"],
    ["Shelf Life", "9 Months"],
    ["Usage/Application", "Cooking"],
    ["FSSAI Certified", "FSSAI"],
  ],

  description:
    "We are engaged in offering 500ml Rukman Gold Cooking Ghee. Our range of products is widely appreciated by our clients. Ingredients: Hydrogenated Vegetable Oils (70%), Refined Vegetable Oils (25%), and Milk Fat (5%). Processed under natural and hygienic conditions.",
},

  {
  id: 2,
  name: "15L Rukman Gold Cooking Ghee",
  price: "3500",
  unit: "Tin",
  moq: "100 Tin",

  images: [
    "/img/product/F2.1.png",
    "/img/product/C2.2.png",
    "/img/product/C1.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Net Quantity", "15 kg"],
    ["Milk Type", "Vegetable Oil"],
    ["Made From Milk Type", "Vegetable Oil"],
    ["Packaging Size", "15 kg"],
    ["Processing Method", "Vegetable Oil"],
    ["Cow Breed", "Desi"],
    ["Ghee Type", "A2"],
    ["Packaging Type", "Tin"],
    ["Shelf Life", "9 Months"],
    ["Usage/Application", "Cooking"],
    ["FSSAI Certified", "FSSAI"],
    ["Brand", "Rukman"],
  ],

  description:
    "We offer 15L Rukman Gold Cooking Medium, suitable for bulk cooking requirements. Ingredients: Hydrogenated Vegetable Oils (70%), Refined Vegetable Oils (25%), and Milk Fat (5%). Processed under natural and hygienic conditions.",
},
  {
  id: 3,
  name: "1L Rukman Gold Cooking Ghee",
  price: "200",
  unit: "Litre",
  moq: "100 Litre",

  images: [
    "/img/product/F3.1.png",
    "/img/product/F3.2.png",
    "/img/product/C2.2.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Net Quantity", "1 L"],
    ["Made From Milk Type", "Vegetable Oil"],
    ["Milk Type", "Vegetable Oil"],
    ["Packaging Size", "1 L"],
    ["Cow Breed", "Blended"],
    ["Ghee Type", "Vegetable Oil"],
    ["Processing Method", "Vegetable Oil"],
    ["Packaging Type", "Plastic Jar"],
    ["Shelf Life", "9 Months"],
    ["FSSAI Certified", "FSSAI"],
    ["Usage/Application", "Cooking"],
    ["Form", "Liquid"],
    ["Brand", "Rukman"],
  ],

  description:
    "We are engaged in offering 1L Rukman Gold Cooking Ghee. Our range of products is widely appreciated by our clients. Ingredients: Hydrogenated Vegetable Oils (70%), Refined Vegetable Oils (25%), and Milk Fat (5%). Processed under natural and hygienic conditions.",
},
  {
  id: 4,
  name: "Rukman Gold Cooking Ghee",
  price: "210",
  unit: "Litre",
  moq: "100 Litre",

  images: [
    "/img/product/F4.1.png",
    "/img/product/F4.2.png",
    "/img/product/C2.2.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Net Quantity", "200 ml"],
    ["Made From Milk Type", "Vegetable Oil"],
    ["Milk Type", "Vegetable Oil"],
    ["Packaging Size", "200 ml"],
    ["Processing Method", "Cream Based"],
    ["Cow Breed", "Desi"],
    ["Ghee Type", "Vegetable Oil"],
    ["Packaging Type", "Plastic Jar"],
    ["Shelf Life", "9 Months"],
    ["Usage/Application", "Cooking"],
    ["FSSAI Certified", "FSSAI"],
    ["Brand", "Rukman"],
  ],

  description:
    "We are engaged in offering 200ml Rukman Gold Cooking Ghee. Our range of products is widely appreciated by our clients. Ingredients: Hydrogenated Vegetable Oils (70%), Refined Vegetable Oils (25%), and Milk Fat (5%). Processed under natural and hygienic conditions.",
},

 {
  id: 5,
  name: "1L Rukman Yellow Lite Cooking Ghee",
  price: "220",
  unit: "Litre",
  moq: "100 Litre",

  images: [
    "/img/product/F5.1.png",
    "/img/product/F5.2.png",
    "/img/product/F5.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Type of Oil", "Blended Oil"],
    ["Milk Type", "Vegetable Oil"],
    ["Net Quantity", "1 L"],
    ["Packaging Size", "1 L"],
    ["Processing Method", "Cream Based"],
    ["Cow Breed", "Desi"],
    ["Ghee Type", "Vegetable Oil"],
    ["Packaging Type", "Tetra Pack"],
    ["Shelf Life", "12 Months"],
    ["FSSAI Certified", "FSSAI"],
    ["Dietary Preference", "Grass-fed"],
    ["Form", "Liquid"],
    ["Brand", "Rukman"],
  ],

  description:
    "We are engaged in offering 1L Rukman Yellow Cooking Ghee. Our range of products is widely appreciated by our clients.",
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

const CookingMediumGhee = () => {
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

        <h2>Explore Our Cooking Medium Ghee Product</h2>

        <div className="sb-gallery-decoration">

          <span></span>

          <div className="sb-gallery-diamond"></div>

          <span></span>

        </div>

        <p>
         We are a trusted manufacturer and supplier of high-quality Cooking Medium Ghee, offering products at competitive wholesale prices. Our products are processed with a focus on rich taste, quality, and consistency, making them suitable for everyday cooking and commercial food preparation. We cater to wholesalers, distributors, retailers, hotels, restaurants, and food businesses across India. With our customized private labelling and packaging services, we help you establish and grow your own ghee brand. Partner with us for reliable manufacturing, bulk supply, and cost-effective ghee solutions tailored to your business requirements.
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

export default CookingMediumGhee

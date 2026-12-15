import React, { useState } from "react";

const products = [
 {
  id: 1,
  name: "1L Rukman Puja Ghee",
  price: "200",
  unit: "Pack",
  moq: "100 Pack",

  images: [
    "/img/product/2P1.1.png",
    "/img/product/2P1.2.png",
    "/img/product/2P1.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Net Quantity", "1 L"],
    ["Cow Breed", "Desi Cow"],
    ["Ghee Type", "Cow"],
    ["Processing Method", "Cream Based"],
    ["Packaging Type", "Plastic Jar"],
    ["Brand", "Rukman"],
    ["Shelf Life", "18 Months"],
    ["Usage/Application", "Puja"],
    ["Material", "Ghee"],
  ],

  description:
    "We are engaged in offering 1L Rukman Puja Ghee. Our range of products is widely appreciated by our clients.",
},
  {
  id: 2,
  name: "1L Rukman Bella Pooja Ghee",
  price: "250",
  unit: "Litre",
  moq: "100 Litre",

  images: [
    "/img/product/2P2.1.png",
    "/img/product/2P2.2.png",
    
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Material", "Ghee"],
    ["Processing Method", "Cream Based"],
    ["Fragrance", "Bella"],
    ["Packaging Type", "Plastic Jar"],
    ["Packaging Size", "1 L"],
    ["Shelf Life", "9 Months"],
    ["Usage/Application", "Pooja"],
  ],

  description:
    "We are engaged in offering 1L Rukman Bella Pooja Ghee. Our range of products is widely appreciated by our clients.",
},
  {
  id: 3,
  name: "1L Rukman Puja Ghee",
  price: "200",
  unit: "Pack",
  moq: "100",

  images: [
    "/img/product/2P3.1.png",
    "/img/product/2P3.2.png",
    "/img/product/2P3.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Brand", "Rukman"],
    ["Usage/Application", "Puja"],
    ["Shelf Life", "18 Months"],
    ["Packaging Type", "Plastic Jar"],
    ["Material", "Ghee"],
    ["Processing Method", "Cream Based"],
    ["Packaging Size", "1 L"],
  ],

  description:
    "We are engaged in offering 1L Rukman Puja Ghee. Our range of products is widely appreciated by our clients.",
},
   {
  id: 4,
  name: "500ml Rukman Bella Pooja Ghee",
  price: "200",
  unit: "Pack",
  moq: "100",

  images: [
    "/img/product/2P4.1.png",
    "/img/product/2P4.2.png",
    "/img/product/2P4.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Material", "Ghee"],
    ["Fragrance", "Bella"],
    ["Packaging Type", "Plastic Jar"],
    ["Brand", "Rukman"],
    ["Packaging Size", "500 ml"],
    ["Usage/Application", "Pooja"],
    ["Shelf Life", "9 Months"],
  ],

  description:
    "We are engaged in offering 500ml Rukman Bella Pooja Ghee. Our range of products is widely appreciated by our clients.",
},
  {
  id: 5,
  name: "15L Rukman Puja Ghee",
  price: "",
  unit: "Pack",
  moq: "100",

  images: [
    "/img/product/2P5.1.png",
    "/img/product/2P5.2.png",
    "/img/product/2P5.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Usage/Application", "Puja"],
    ["Shelf Life", "18 Months"],
    ["Packaging Type", "Plastic Jar"],
    ["Material", "Ghee"],
    ["Processing Method", "Cream Based"],
    ["Brand", "Rukman"],
    ["Packaging Size", "15 L"],
  ],

  description:
    "We are engaged in offering 15L Rukman Puja Ghee. Our range of products is widely appreciated by our clients.",
},
  {
  id: 6,
  name: "200ml Rukman Puja Ghee",
  price: "",
  unit: "Pack",
  moq: "100",

  images: [
    "/img/product/2P6.1.png",
    "/img/product/2P6.2.png",
    "/img/product/2P6.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Packaging Size", "200 ml"],
    ["Packaging Type", "Plastic Jar"],
    ["Brand", "Rukman"],
    ["Certification", "FSSAI"],
    ["Shelf Life", "18 Months"],
    ["Ghee Color", "White"],
    ["Manufactured & Packed By", "Shri Balaji Food Product"],
    ["Use", "Puja"],
  ],

  description:
    "Rukman Puja Ghee is carefully formulated using vanaspati ghee blended with vegetable oils. It is specially designed for lighting diyas and lamps, daily puja rituals, and hawan ceremonies. Ingredients: Hydrogenated Vegetable Oils (70%), Refined Vegetable Oil (25%), and Milk Fat (5%). Processed under natural and hygienic conditions. Best before 18 months from the manufacturing date. Store in a cool and dry place. Not for edible use or human consumption.",
},
// part 2
 {
  id: 7,
  name: "Rukman Puja Ghee",
  price: "",
  unit: "Pack",
  moq: "100",

  images: [
    "/img/product/2P5.1.png",
    "/img/product/2P5.2.png",
    "/img/product/2P5.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Net Quantity", "15 kg"],
    ["Cow Breed", "Pure"],
    ["Ghee Type", "Pure"],
    ["Processing Method", "Cream Based"],
    ["Packaging Type", "Plastic Jar"],
    ["Brand", "Rukman"],
    ["Shelf Life", "18 Months"],
    ["Usage/Application", "Puja"],
    ["Material", "Ghee"],
    ["Packaging Size", "12 L"],
  ],

  description:
    "We are engaged in offering 12L Rukman Puja Ghee. Our range of products is widely appreciated by our clients.",
},

  {
  id: 8,
  name: "200ml Rukman Puja Ghee",
  price: "",
  unit: "Pack",
  moq: "100",

  images: [
    "/img/product/2P8.1.png",
    "/img/product/2P8.2.png",
    "/img/product/2P8.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Brand", "Rukman"],
    ["Usage/Application", "Puja"],
    ["Shelf Life", "18 Months"],
    ["Packaging Type", "Plastic Jar"],
    ["Material", "Ghee"],
    ["Processing Method", "Cream Based"],
    ["Packaging Size", "200 ml"],
  ],

  description:
    "Rukman Puja Ghee is carefully formulated using vanaspati ghee blended with vegetable oils. It is specially designed for lighting diyas and lamps, daily puja rituals, and hawan ceremonies. Ingredients: Hydrogenated Vegetable Oils (70%), Refined Vegetable Oil (25%), and Milk Fat (5%). Processed under natural and hygienic conditions. Best before 18 months from the manufacturing date. Store in a cool and dry place. Not for edible use or human consumption.",
},
  {
  id: 9,
  name: "500ml Rukman Puja Ghee",
  price: "",
  unit: "Pack",
  moq: "100",

  images: [
    "/img/product/2P9.1.png",
    "/img/product/2P9.2.png",
    "/img/product/2P9.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Packaging Size", "500 ml"],
    ["Processing Method", "Vegetable Oils"],
    ["Type", "Vegetable Oils"],
    ["Packaging Type", "Plastic Jar"],
    ["Brand", "Rukman"],
    ["Certification", "FSSAI"],
    ["Shelf Life", "18 Months"],
    ["Ghee Color", "White"],
    ["Manufactured & Packed By", "Shri Balaji Food Product"],
    ["Use", "Puja"],
  ],

  description:
    "Rukman Puja Ghee is carefully formulated using vanaspati ghee blended with vegetable oils. It is specially designed for lighting diyas and lamps, daily puja rituals, and hawan ceremonies. Ingredients: Hydrogenated Vegetable Oils (70%), Refined Vegetable Oil (25%), and Milk Fat (5%). Processed under natural and hygienic conditions. Best before 18 months from the manufacturing date. Store in a cool and dry place. Not for edible use or human consumption.",
},
   {
  id: 10,
  name: "Yellow Pooja Ghee",
  price: "",
  unit: "Pack",
  moq: "30",

  images: [
    "/img/product/2P10.1.png",
    "/img/product/2P10.2.png",
    "/img/product/2P10.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Net Quantity", "1 L"],
    ["Cow Breed", "Vegetable Oils"],
    ["Processing Method", "Vegetable Oils"],
    ["Ghee Type", "Vegetable Oils"],
    ["Packaging Type", "Plastic Jar"],
    ["Brand", "Rukman"],
    ["Shelf Life", "18 Months"],
    ["Packaging Details", "As Per Buyer Requirement"],
  ],

  description:
    "Rukman Yellow Pooja Ghee is specially formulated for pooja, diya lighting, havan, and other spiritual rituals. Its rich yellow appearance and smooth consistency make it suitable for traditional religious practices, helping create a bright and devotional atmosphere during prayers and ceremonies. Designed exclusively for pooja purposes, it can be used for lighting diyas, performing havan, and making religious offerings. It is carefully prepared for convenient everyday use in temples, homes, and during festive occasions. Packaging is available as per buyer requirements. Not for edible use.",
},

 {
  id: 11,
  name: "500ml Rukman Jasmine Pooja Ghee",
  price: "",
  unit: "Pack",
  moq: "100",

  images: [
    "/img/product/2P11.1.png",
    "/img/product/2P11.2.png",
    "/img/product/2P11.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Material", "Ghee"],
    ["Fragrance", "Jasmine"],
    ["Packaging Type", "Plastic Jar"],
    ["Packaging Size", "500 ml"],
    ["Usage/Application", "Pooja"],
    ["Shelf Life", "9 Months"],
  ],

  description:
    "We are engaged in offering 500ml Rukman Jasmine Pooja Ghee. Our range of products is widely appreciated by our clients.",
},
  {
  id: 12,
  name: "1L Rukman Rose Pooja Ghee",
  price: "",
  unit: "Pack",
  moq: "100",

  images: [
    "/img/product/2P12.1.png",
    "/img/product/2P12.2.png",
    "/img/product/2P12.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Material", "Ghee"],
    ["Fragrance", "Camphor"],
    ["Packaging Type", "Plastic Jar"],
    ["Shelf Life", "9 Months"],
    ["Usage/Application", "Pooja"],
    ["Packaging Size", "1 L"],
  ],

  description:
    "We are engaged in offering 1L Rukman Rose Pooja Ghee. Our range of products is widely appreciated by our clients.",
},
  // part 3
   {
  id: 13,
  name: "500ml Rukman Rose Pooja Ghee",
  price: "",
  unit: "Pack",
  moq: "100",

  images: [
    "/img/product/2P13.1.png",
    "/img/product/2P13.2.png",
    "/img/product/2P13.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Packaging Size", "500 ml"],
    ["Brand", "Rukman"],
    ["Packaging Type", "Plastic Jar"],
    ["Usage/Application", "Pooja"],
    ["Shelf Life", "9 Months"],
    ["Fragrance", "Rose"],
  ],

  description:
    "We are engaged in offering 500ml Rukman Rose Pooja Ghee. Our range of products is widely appreciated by our clients.",
},
  {
  id: 14,
  name: "Rukman Jasmine Pooja Ghee",
  price: "",
  unit: "Pack",
  moq: "100",

  images: [
    "/img/product/2P14.1.png",
    "/img/product/2P14.2.png",
    "/img/product/2P14.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Material", "Ghee"],
    ["Fragrance", "Jasmine"],
    ["Packaging Type", "Plastic Jar"],
    ["Packaging Size", "1 L"],
    ["Usage/Application", "Pooja"],
    ["Shelf Life", "9 Months"],
  ],

  description:
    "We are engaged in offering 1L Rukman Jasmine Pooja Ghee. Our range of products is widely appreciated by our clients.",
},
  {
  id: 15,
  name: "Pooja Ghee White",
  price: "200",
  unit: "Litre",
  moq: "",

  images: [
    "/img/product/2P15.1.png",
    "/img/product/2P15.2.png",
    "/img/product/2P15.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Net Quantity", "1 L"],
    ["Cow Breed", "Vegetable Oils"],
    ["Processing Method", "Vegetable Oils"],
    ["Ghee Type", "Vegetable Oils"],
    ["Packaging Type", "Plastic Jar"],
    ["Brand", "Rukman"],
    ["Shelf Life", "18 Months"],
  ],

  description:
    "Rukman White Pooja Ghee is specially formulated for pooja, diya lighting, havan, and other spiritual rituals. Its white appearance and smooth consistency make it suitable for traditional religious practices, helping create a bright and devotional atmosphere during prayers and ceremonies. Designed exclusively for pooja purposes, it can be used for lighting diyas, performing havan, and making religious offerings. It is carefully prepared for convenient everyday use in temples, homes, and during festive occasions. Not for edible use.",
},
   {
  id: 16,
  name: "Pooja Pure Ghee",
  price: "",
  unit: "Pack",
  moq: "100",

  images: [
    "/img/product/2P16.1.png",
    "/img/product/2P16.2.png",
    "/img/product/2P16.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Net Quantity", "1 L"],
    ["Packaging Type", "Plastic Jar"],
    ["Brand", "Rukman"],
    ["FSSAI Certified", "FSSAI"],
    ["Shelf Life", "18 Months"],
    ["Ghee Color", "Yellow"],
    ["Manufactured & Packed By", "Shri Balaji Food Product"],
    ["Use", "Puja"],
  ],

  description:
    "Rukman Puja Ghee is carefully formulated using vanaspati ghee blended with vegetable oils. It is specially designed for lighting diyas and lamps, daily puja rituals, and hawan ceremonies. Ingredients: Hydrogenated Vegetable Oils (70%), Refined Vegetable Oil (25%), and Milk Fat (5%). Processed under natural and hygienic conditions. Best before 18 months from the manufacturing date. Store in a cool and dry place. Not for edible use or human consumption.",
},

  {
  id: 17,
  name: "Pooja Ghee Polypack",
  price: "220",
  unit: "Pack",
  moq: "",

  images: [
    "/img/product/2P17.1.png",
    "/img/product/2P17.2.png",
    "/img/product/2P17.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Net Quantity", "1 L"],
    ["Cow Breed", "Vegetable Oils"],
    ["Processing Method", "Vegetable Oils"],
    ["Ghee Type", "Vegetable Oils"],
    ["Packaging Type", "Pouch"],
    ["Brand", "Rukman"],
    ["Shelf Life", "18 Months"],
  ],

  description:
    "Rukman Pooja Ghee is specially formulated for pooja, diya lighting, havan, and other religious rituals. Packed in a convenient poly pack, it is easy to store, handle, and use for regular spiritual practices at home, temples, and during festive occasions. Its smooth consistency makes it suitable for lighting diyas and lamps, havan ceremonies, and traditional religious offerings. The convenient poly pack provides a practical and economical option for everyday pooja requirements. For pooja purposes only. Not for edible use.",
},
 {
  id: 18,
  name: "Pooja Ghee Mogra Fragrance",
  price: "",
  unit: "Pack",
  moq: "",

  images: [
    "/img/product/2P18.1.png",
    "/img/product/2P18.2.png",
    "/img/product/2P18.3.png",
  ],

  video: "",
  brochure: "",

  phone: "+919266773521",
  whatsapp: "919266773521",

  specifications: [
    ["Pack Size", "1 L"],
    ["Material", "Ghee"],
  ],

  description:
    "Rukman Mogra Fragrance Pooja Ghee is specially formulated for pooja, diya lighting, havan, and other religious rituals. Infused with a pleasant Mogra fragrance, it adds a soothing and devotional ambience to your prayer space. Ideal for lighting diyas and lamps, temple rituals, havan ceremonies, and religious offerings, its fragrant experience makes everyday prayers and festive occasions feel more peaceful and auspicious.",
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

const PoojaGhee = () => {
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

        <h2>Explore Our Pooja Ghee Product</h2>

        <div className="sb-gallery-decoration">

          <span></span>

          <div className="sb-gallery-diamond"></div>

          <span></span>

        </div>

        <p>
       We are a trusted manufacturer and supplier of high-quality Pooja Ghee, offering a wide range of products at competitive wholesale prices. Our Pooja Ghee is specially crafted for daily worship, lighting diyas, religious ceremonies, and festive occasions. We cater to wholesalers, distributors, retailers, temples, and religious product businesses across India. With our customized private labelling and packaging services, we help you launch and grow your own Pooja Ghee brand. Partner with us for reliable manufacturing, bulk supply, consistent quality, and customized branding solutions tailored to your business requirements.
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

export default PoojaGhee

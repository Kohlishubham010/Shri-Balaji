import React, { useEffect, useRef, useState } from "react";
import {
  FaMagnifyingGlassPlus,
  FaChevronLeft,
  FaChevronRight,
  FaXmark,
  FaArrowRight,
} from "react-icons/fa6";

const categories = [
  "All Images",
  "Our Products",
  "Manufacturing Unit",
  "Packaging",
  "Private Labelling",
];

// =====================================
// GALLERY IMAGE APPLY OPTIONS
// =====================================

const galleryImages = [
  {
    id: 1,
    image: "/img/gallery/1.png",
    title: "Pooja Ghee – 1L",
    category: ["Our Products", "Private Labelling"],
  },
  {
    id: 2,
    image: "/img/gallery/2.png",
    title: "Pure Cooking Ghee – 15L",
    category: ["Our Products", "Packaging"],
  },
  {
    id: 3,
    image: "/img/gallery/3.png",
    title: "Private Label Cow Ghee – 10L",
    category: ["Our Products", "Private Labelling"],
  },
  {
    id: 4,
    image: "/img/gallery/4.png",
    title: "Premium Desi Ghee",
    category: ["Our Products"],
  },
  {
    id: 5,
    image: "/img/gallery/5.png",
    title: "Traditional Cow Ghee",
    category: ["Our Products"],
  },
  {
    id: 6,
    image: "/img/gallery/6.png",
    title: "Fresh & Pure Ghee",
    category: ["Our Products"],
  },
  {
    id: 7,
    image: "/img/gallery/7.png",
    title: "Premium Ghee Range",
    category: ["Our Products", "Packaging"],
  },
  {
    id: 8,
    image: "/img/gallery/8.png",
    title: "Gir Cow Ghee",
    category: ["Our Products"],
  },
  {
    id: 9,
    image: "/img/gallery/9.png",
    title: "Milk Pasteurization",
    category: ["Manufacturing Unit"],
  },
  {
    id: 10,
    image: "/img/gallery/10.png",
    title: "Ghee Processing",
    category: ["Manufacturing Unit"],
  },
  {
    id: 11,
    image: "/img/gallery/11.png",
    title: "Hygienic Filling",
    category: ["Manufacturing Unit", "Packaging"],
  },
  {
    id: 12,
    image: "/img/gallery/12.png",
    title: "Packaging & Dispatch",
    category: ["Packaging", "Manufacturing Unit"],
  },

  // Additional Gallery Image Options

  {
    id: 13,
    image: "/img/gallery/13.png",
    title: "Buffalo Bilona Ghee",
    category: ["Our Products"],
  },
  {
    id: 14,
    image: "/img/gallery/8.png",
    title: "Organic Cow Ghee",
    category: ["Our Products"],
  },
  {
    id: 15,
    image: "/img/gallery/15.png",
    title: "A2 Cow Ghee",
    category: ["Our Products", "Private Labelling"],
  },
  {
    id: 16,
    image: "/img/gallery/16.png",
    title: "Customized Ghee Packaging",
    category: ["Packaging", "Private Labelling"],
  },
];


const Gallery = () => {

    // GALLERY STATES
  // =====================================

  const initialCount = 12;
  const loadMoreCount = 4;

  const [activeCategory, setActiveCategory] =
    useState("All Images");

  const [visibleCount, setVisibleCount] =
    useState(initialCount);

  const [selectedIndex, setSelectedIndex] =
    useState(null);

  const dialogRef = useRef(null);

  // =====================================
  // CATEGORY FILTER FUNCTION
  // =====================================

  const filteredImages =
    activeCategory === "All Images"
      ? galleryImages
      : galleryImages.filter((item) =>
          item.category.includes(activeCategory)
        );

  const visibleImages = filteredImages.slice(
    0,
    visibleCount
  );

  const selectedImage =
    selectedIndex !== null
      ? filteredImages[selectedIndex]
      : null;

  // =====================================
  // CATEGORY BUTTON FUNCTION
  // =====================================

  const handleCategory = (category) => {
    setActiveCategory(category);
    setVisibleCount(initialCount);
    setSelectedIndex(null);
  };

  // =====================================
  // OPEN IMAGE PREVIEW
  // =====================================

  const openImage = (index) => {
    setSelectedIndex(index);
  };

  // =====================================
  // CLOSE IMAGE PREVIEW
  // =====================================

  const closeImage = () => {
    setSelectedIndex(null);
  };

  // =====================================
  // NEXT IMAGE FUNCTION
  // =====================================

  const nextImage = () => {
    setSelectedIndex((prev) =>
      prev === null || !filteredImages.length
        ? prev
        : (prev + 1) % filteredImages.length
    );
  };

  // =====================================
  // PREVIOUS IMAGE FUNCTION
  // =====================================

  const previousImage = () => {
    setSelectedIndex((prev) =>
      prev === null || !filteredImages.length
        ? prev
        : (prev - 1 + filteredImages.length) %
          filteredImages.length
    );
  };

  // =====================================
  // OPEN AND CLOSE NATIVE DIALOG
  // =====================================

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (selectedIndex !== null && !dialog.open) {
      dialog.showModal();
    }

    if (selectedIndex === null && dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  // =====================================
  // DISABLE BODY SCROLL ON IMAGE PREVIEW
  // =====================================

  const isPreviewOpen = selectedIndex !== null;

  useEffect(() => {
    if (!isPreviewOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isPreviewOpen]);

  // =====================================
  // KEYBOARD IMAGE NAVIGATION
  // =====================================

  const handleKeyboard = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextImage();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousImage();
    }
  };

  return (
    <>
    {/* Contact Banner Section Start */}

<section className="sb-contact-banner">

  <picture>

    {/* Mobile Banner Image */}

    <source
      media="(max-width: 767px)"
      srcSet="/img/mb-gallery-banner.png"
    />

    {/* Desktop Banner Image */}

    <img
      src="/img/gallery-banner.png"
      alt="Shri Balaji Food Product - Contact Us"
      className="sb-contact-banner-image"
      loading="eager"
      fetchPriority="high"
    />

  </picture>

</section>

{/* Contact Banner Section End */}
     

      <section className="sb-gallery-section">

        <div className="container-fluid sb-gallery-container">

          {/* SECTION HEADING */}

          <div className="sb-gallery-heading">

            <h2>Explore Our Gallery</h2>

            <div className="sb-gallery-decoration">

              <span></span>

              <div className="sb-gallery-diamond"></div>

              <span></span>

            </div>

            <p>
              Take a closer look at our products,
              manufacturing process, packaging and
              private labelling capabilities.
            </p>

          </div>

          {/* CATEGORY FILTER BUTTONS */}

          <div
            className="sb-gallery-filter"
            role="group"
            aria-label="Gallery Categories"
          >

            {categories.map((category) => (

              <button
                key={category}
                type="button"
                aria-pressed={
                  activeCategory === category
                }
                className={`sb-gallery-filter-btn ${
                  activeCategory === category
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  handleCategory(category)
                }
              >

                {category}

              </button>

            ))}

          </div>

          {/* GALLERY IMAGE CARDS */}

          <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3 g-lg-4 justify-content-center">

            {visibleImages.map((item, index) => (

              <div className="col" key={item.id}>

                <button
                  type="button"
                  className="sb-gallery-card"
                  onClick={() => openImage(index)}
                  aria-label={`View ${item.title}`}
                >

                  {/* Gallery Image */}

                  <div className="sb-gallery-image">

                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      draggable={false}
                    />

                    {/* Hover Overlay */}

                    <div
                      className="sb-gallery-overlay"
                      aria-hidden="true"
                    >

                      <span className="sb-gallery-overlay-icon">

                        <FaMagnifyingGlassPlus />

                      </span>

                    </div>

                  </div>

                  {/* Image Title */}

                  <div className="sb-gallery-card-info">

                    <span className="sb-gallery-card-title">
                      {item.title}
                    </span>

                    <span
                      className="sb-gallery-zoom-btn"
                      aria-hidden="true"
                    >

                      <FaMagnifyingGlassPlus />

                    </span>

                  </div>

                </button>

              </div>

            ))}

          </div>

          {/* EMPTY CATEGORY MESSAGE */}

          {filteredImages.length === 0 && (

            <div className="sb-gallery-empty">

              <p>No images available in this category.</p>

            </div>

          )}

          {/* VIEW MORE AND SHOW LESS BUTTONS */}

          {(visibleCount < filteredImages.length ||
            visibleCount > initialCount) && (

            <div className="sb-gallery-more">

              {visibleCount < filteredImages.length ? (

                <button
                  type="button"
                  className="sb-gallery-more-btn"
                  onClick={() =>
                    setVisibleCount((prev) =>
                      Math.min(
                        prev + loadMoreCount,
                        filteredImages.length
                      )
                    )
                  }
                >

                  View More

                  <FaArrowRight />

                </button>

              ) : (

                <button
                  type="button"
                  className="sb-gallery-more-btn"
                  onClick={() =>
                    setVisibleCount(initialCount)
                  }
                >

                  Show Less

                </button>

              )}

            </div>

          )}

        </div>

      </section>

      {/* =====================================
          FULL SCREEN IMAGE LIGHTBOX
      ===================================== */}

      <dialog
        ref={dialogRef}
        className="sb-gallery-lightbox"
        aria-label="Gallery Image Preview"
        onClose={closeImage}
        onKeyDown={handleKeyboard}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeImage();
          }
        }}
      >

        {selectedImage && (

          <div className="sb-gallery-lightbox-content">

            {/* CLOSE BUTTON */}

            <button
              type="button"
              className="sb-gallery-close"
              onClick={closeImage}
              aria-label="Close image preview"
            >

              <FaXmark />

            </button>

            {/* PREVIOUS BUTTON */}

            {filteredImages.length > 1 && (

              <button
                type="button"
                className="sb-gallery-prev"
                onClick={previousImage}
                aria-label="Previous image"
              >

                <FaChevronLeft />

              </button>

            )}

            {/* FULL IMAGE */}

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="sb-gallery-full-image"
            />

            {/* NEXT BUTTON */}

            {filteredImages.length > 1 && (

              <button
                type="button"
                className="sb-gallery-next"
                onClick={nextImage}
                aria-label="Next image"
              >

                <FaChevronRight />

              </button>

            )}

            {/* IMAGE TITLE AND COUNTER */}

            <div
              className="sb-gallery-lightbox-info"
              aria-live="polite"
            >

              <h3>{selectedImage.title}</h3>

              <span>
                {selectedIndex + 1} / {filteredImages.length}
              </span>

            </div>

          </div>

        )}

      </dialog>

      {/* Apply Your Other Gallery Sections Here */}
    </>
  )
}

export default Gallery

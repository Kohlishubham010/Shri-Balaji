import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";


// ======================================
// ANNOUNCEMENT DATA
// ======================================

const announcements = [
    "DISCOVER OUR PREMIUM QUALITY GHEE COLLECTION",
    "TRADITIONAL GOODNESS FOR YOUR EVERYDAY LIFE",
    "EXPLORE OUR POOJA GHEE, DESI GHEE & A2 COW GHEE",
    "CONTACT US FOR BULK ORDERS & PRODUCT ENQUIRIES",
];

// ======================================
// CATEGORY DATA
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
// ANNOUNCEMENT BAR
// ======================================

const AnnouncementBar = () => {
    const [activeSlide, setActiveSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return;

        const slider = setInterval(() => {
            setActiveSlide(
                (prev) => (prev + 1) % announcements.length
            );
        }, 4000);

        return () => clearInterval(slider);
    }, [isPaused]);

    return (
        <div
            className="oe-announcement"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            aria-label="Company announcements"
        >
            <div className="oe-announcement-container">

                <span className="oe-announcement-decor">
                    ✦
                </span>

                <div className="oe-announcement-window">
                    <div
                        key={activeSlide}
                        className="oe-announcement-slide"
                    >
                        {announcements[activeSlide]}
                    </div>
                </div>

                <span className="oe-announcement-decor">
                    ✦
                </span>

            </div>

            <div className="oe-announcement-dots">
                {announcements.map((_, index) => (
                    <button
                        key={index}
                        type="button"
                        className={`oe-announcement-dot ${
                            activeSlide === index ? "active" : ""
                        }`}
                        onClick={() => setActiveSlide(index)}
                        aria-label={`Show announcement ${index + 1}`}
                        aria-current={
                            activeSlide === index ? "true" : undefined
                        }
                    />
                ))}
            </div>
        </div>
    );
};

// ======================================
// ARROW ICON
// ======================================

const ArrowIcon = () => (
    <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
    </svg>
);

// ======================================
// MAIN NAVBAR
// ======================================

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [productOpen, setProductOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const navbarRef = useRef(null);

    const closeMenu = () => {
        setMenuOpen(false);
        setProductOpen(false);
    };

    const toggleMenu = () => {
        setMenuOpen((prev) => !prev);
        setProductOpen(false);
    };

    // ======================================
    // SCROLL EFFECT
    // ======================================

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // ======================================
    // CLOSE MENU ON ESCAPE & OUTSIDE CLICK
    // ======================================

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        };

        const handleOutsideClick = (event) => {
            if (
                navbarRef.current &&
                !navbarRef.current.contains(event.target)
            ) {
                closeMenu();
            }
        };

        document.addEventListener("keydown", handleEscape);
        document.addEventListener("pointerdown", handleOutsideClick);

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.removeEventListener(
                "pointerdown",
                handleOutsideClick
            );
        };
    }, []);

    // ======================================
    // CLOSE MOBILE MENU ON DESKTOP RESIZE
    // ======================================

    useEffect(() => {
        const media = window.matchMedia("(min-width: 1101px)");

        const handleResize = () => {
            if (media.matches) {
                closeMenu();
            }
        };

        media.addEventListener("change", handleResize);

        return () => {
            media.removeEventListener("change", handleResize);
        };
    }, []);

    const navClass = ({ isActive }) =>
        `oe-nav-link ${isActive ? "active" : ""}`;

    return (
        <>
            <AnnouncementBar />

            <header
                ref={navbarRef}
                className={`oe-header ${
                    scrolled ? "oe-scrolled" : ""
                }`}
            >
                <nav
                    className="oe-navbar"
                    aria-label="Main navigation"
                >
                    <div className="oe-navbar-container">

                        {/* =========================
                            LOGO
                        ========================= */}

                        <Link
                            to="/"
                            className="oe-navbar-logo"
                            onClick={closeMenu}
                        >
                            <img
                                src="/img/logo.png"
                                alt="Shri Balaji"
                            />
                        </Link>

                        {/* =========================
                            MOBILE TOGGLE
                        ========================= */}

                        <button
                            className={`oe-menu-toggle ${
                                menuOpen ? "active" : ""
                            }`}
                            type="button"
                            onClick={toggleMenu}
                            aria-label={
                                menuOpen
                                    ? "Close menu"
                                    : "Open menu"
                            }
                            aria-expanded={menuOpen}
                            aria-controls="oe-main-menu"
                        >
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>

                        {/* =========================
                            MAIN MENU
                        ========================= */}

                        <div
                            id="oe-main-menu"
                            className={`oe-navbar-menu ${
                                menuOpen ? "show" : ""
                            }`}
                        >
                            <ul className="oe-nav-links">

                                {/* HOME */}

                                <li>
                                    <NavLink
                                        to="/"
                                        end
                                        onClick={closeMenu}
                                        className={navClass}
                                    >
                                        Home
                                    </NavLink>
                                </li>

                                {/* ABOUT US */}

                                <li>
                                    <NavLink
                                        to="/about"
                                        onClick={closeMenu}
                                        className={navClass}
                                    >
                                        About Us
                                    </NavLink>
                                </li>

                                {/* =========================
                                    CATEGORY DROPDOWN
                                ========================= */}

                                <li
                                    className={`oe-products-menu ${
                                        productOpen ? "open" : ""
                                    }`}
                                    onMouseEnter={() => {
                                        if (
                                            window.matchMedia(
                                                "(min-width: 1101px) and (hover: hover)"
                                            ).matches
                                        ) {
                                            setProductOpen(true);
                                        }
                                    }}
                                    onMouseLeave={() => {
                                        if (
                                            window.matchMedia(
                                                "(min-width: 1101px) and (hover: hover)"
                                            ).matches
                                        ) {
                                            setProductOpen(false);
                                        }
                                    }}
                                >
                                    <button
                                        type="button"
                                        className="oe-nav-link oe-product-button"
                                        onClick={() =>
                                            setProductOpen(
                                                (prev) => !prev
                                            )
                                        }
                                        aria-expanded={productOpen}
                                        aria-controls="oe-products-dropdown"
                                    >
                                        Our Category

                                        <svg
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            className={`oe-dropdown-arrow ${
                                                productOpen
                                                    ? "rotate"
                                                    : ""
                                            }`}
                                        >
                                            <path d="m6 9 6 6 6-6" />
                                        </svg>
                                    </button>

                                    <div
                                        id="oe-products-dropdown"
                                        className={`oe-products-dropdown ${
                                            productOpen ? "show" : ""
                                        }`}
                                    >
                                        <div className="oe-dropdown-heading">
                                            <span className="oe-dropdown-label">
                                                ✦ OUR COLLECTION
                                            </span>

                                            <h3>Explore Our Categories</h3>

                                            <p>
                                                Discover the goodness of ghee
                                            </p>
                                        </div>

                                        <ul className="oe-category-list">

                                            {products.map(
                                                (product, index) => (
                                                    <li
                                                        key={product.path}
                                                        style={{
                                                            "--item-index": index,
                                                        }}
                                                    >
                                                        <NavLink
                                                            to={product.path}
                                                            onClick={closeMenu}
                                                            className={({
                                                                isActive,
                                                            }) =>
                                                                isActive
                                                                    ? "category-active"
                                                                    : ""
                                                            }
                                                        >
                                                            <span className="oe-category-number">
                                                                {String(
                                                                    index + 1
                                                                ).padStart(
                                                                    2,
                                                                    "0"
                                                                )}
                                                            </span>

                                                            <span className="oe-category-name">
                                                                {product.name}
                                                            </span>

                                                            <span className="oe-product-arrow">
                                                                <ArrowIcon />
                                                            </span>
                                                        </NavLink>
                                                    </li>
                                                )
                                            )}

                                        </ul>

                                        <div className="oe-dropdown-footer">
                                            <span>✦</span>
                                            Tradition & Goodness
                                            <span>✦</span>
                                        </div>
                                    </div>
                                </li>

                                {/* GALLERY */}

                                <li>
                                    <NavLink
                                        to="/gallery"
                                        onClick={closeMenu}
                                        className={navClass}
                                    >
                                        Gallery
                                    </NavLink>
                                </li>

                                {/* BLOG */}

                                <li>
                                    <NavLink
                                        to="/blogs"
                                        onClick={closeMenu}
                                        className={navClass}
                                    >
                                        Blog
                                    </NavLink>
                                </li>

                                {/* CONTACT */}

                                <li>
                                    <NavLink
                                        to="/contact"
                                        onClick={closeMenu}
                                        className={navClass}
                                    >
                                        Contact
                                    </NavLink>
                                </li>
                            </ul>

                            {/* =========================
                                RIGHT SIDE ACTIONS
                            ========================= */}

                            <div className="oe-navbar-actions">

                                <a
                                    href="tel:092667 73521"
                                    className="oe-phone"
                                >
                                    <span className="oe-phone-icon">
                                        <svg
                                            width="19"
                                            height="19"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.09 5.18 2 2 0 0 1 5.08 3h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.68 2.81a2 2 0 0 1-.45 2.11L9.03 10.9a16 16 0 0 0 4.07 4.07l1.27-1.28a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.68A2 2 0 0 1 22 16.92Z" />
                                        </svg>
                                    </span>

                                    <span className="oe-phone-content">
                                        <small>Call Us Now</small>
                                        <strong>092667 73521</strong>
                                    </span>
                                </a>

                                <Link
                                    to="/contact"
                                    className="oe-contact-btn"
                                    onClick={closeMenu}
                                >
                                    <span>Get a Quote</span>
                                    <ArrowIcon />
                                </Link>

                            </div>
                        </div>
                    </div>
                </nav>
            </header>
        </>
    );
};

export default Navbar;
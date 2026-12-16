import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaAward,
  FaLeaf,
  FaHandshake,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

// Change contact details here when required.
const contact = {
  phone: "+91 9266773521",
  phoneHref: "tel:+919266773521",
  email: "shreebalajifoodproduct3@gmail.com",
  facebook: "https://www.facebook.com/shribalajifood",
  instagram: "https://www.instagram.com/shribalajifood.ig",
  // Add your actual YouTube channel URL to display its icon.
  youtube: "",
};

const products = [
  { name: "A2 Cow Ghee", path: "/a2CowGhee" },
  { name: "Pooja Ghee", path: "/poojaGhee" },
  { name: "Buffalo Bilona Ghee", path: "/bilonaGhee" },
  { name: "Desi Ghee", path: "/desiGhee" },
  { name: "Ghee Diya", path: "/gheeDiya" },
  { name: "Cooking Medium Ghee", path: "/cookingMediumGhee" },
  { name: "Ghee Wick", path: "/gheeWick" },
  { name: "Gir Cow Ghee", path: "/girCowGhee" },
  { name: "Organic Cow Ghee", path: "/organicCowGhee" },
];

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
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
);

const TopBar = () => (
  <div className="sb-topbar">
    <div className="sb-topbar__container">
      <div className="sb-topbar__benefits">
        <span className="sb-topbar__benefit">
          <FaAward aria-hidden="true" />
          <span>Premium Quality</span>
        </span>

        <span className="sb-topbar__benefit">
          <FaLeaf aria-hidden="true" />
          <span>Pure &amp; Natural</span>
        </span>

        <span className="sb-topbar__benefit">
          <FaHandshake aria-hidden="true" />
          <span>Trusted by Thousands</span>
        </span>
      </div>

      <div className="sb-topbar__right">
        <div className="sb-topbar__contacts">
          <a href={contact.phoneHref}>
            <FaPhoneAlt aria-hidden="true" />
            <span>{contact.phone}</span>
          </a>

          <a href={`mailto:${contact.email}`}>
            <FaEnvelope aria-hidden="true" />
            <span>{contact.email}</span>
          </a>
        </div>

        <div className="sb-topbar__socials" aria-label="Social media">
          <a
            href={contact.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Shri Balaji on Facebook"
          >
            <FaFacebookF aria-hidden="true" />
          </a>

          <a
            href={contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Shri Balaji on Instagram"
          >
            <FaInstagram aria-hidden="true" />
          </a>

          {contact.youtube && (
            <a
              href={contact.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shri Balaji on YouTube"
            >
              <FaYoutube aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  </div>
);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navbarRef = useRef(null);
  const menuRef = useRef(null);

  const closeMenu = () => {
    setMenuOpen(false);
    setProductOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen((previous) => !previous);
    setProductOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key !== "Escape") return;

      const focusWasInside = navbarRef.current?.contains(
        document.activeElement
      );

      setMenuOpen(false);
      setProductOpen(false);

      if (focusWasInside) {
        const selector = window.matchMedia("(max-width: 1100px)").matches
          ? ".oe-menu-toggle"
          : ".oe-product-button";

        navbarRef.current?.querySelector(selector)?.focus();
      }
    };

    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
        setProductOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1101px)");

    const handleResize = () => {
      setMenuOpen(false);
      setProductOpen(false);
    };

    media.addEventListener("change", handleResize);

    return () => media.removeEventListener("change", handleResize);
  }, []);

  // Mobile menu: calculate the real available height below the header,
  // including the top bar and the mobile browser's changing viewport.
  useLayoutEffect(() => {
    if (!menuOpen || !window.matchMedia("(max-width: 1100px)").matches) {
      return;
    }

    const panel = menuRef.current;
    const header = navbarRef.current;
    if (!panel || !header) return;

    const root = document.documentElement;
    const previousOverflowY = root.style.overflowY;
    root.style.overflowY = "hidden";

    const viewport = window.visualViewport;

    const updateMenuHeight = () => {
      const viewportBottom = viewport
        ? viewport.offsetTop + viewport.height
        : window.innerHeight;

      const panelTop = panel.getBoundingClientRect().top;
      const availableHeight = Math.max(
        0,
        Math.floor(viewportBottom - panelTop - 8)
      );

      panel.style.setProperty(
        "--oe-mobile-menu-height",
        `${availableHeight}px`
      );
    };

    panel.scrollTop = 0;
    updateMenuHeight();

    window.addEventListener("resize", updateMenuHeight);
    window.addEventListener("scroll", updateMenuHeight, { passive: true });
    viewport?.addEventListener("resize", updateMenuHeight);
    viewport?.addEventListener("scroll", updateMenuHeight);

    const observer = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(updateMenuHeight)
      : null;

    observer?.observe(header);
    const topbar = document.querySelector(".sb-topbar");
    if (topbar) observer?.observe(topbar);

    return () => {
      root.style.overflowY = previousOverflowY;
      panel.style.removeProperty("--oe-mobile-menu-height");
      window.removeEventListener("resize", updateMenuHeight);
      window.removeEventListener("scroll", updateMenuHeight);
      viewport?.removeEventListener("resize", updateMenuHeight);
      viewport?.removeEventListener("scroll", updateMenuHeight);
      observer?.disconnect();
    };
  }, [menuOpen]);

  const supportsDesktopHover = () =>
    window.matchMedia(
      "(min-width: 1101px) and (hover: hover)"
    ).matches;

  const navClass = ({ isActive }) =>
    `oe-nav-link${isActive ? " active" : ""}`;

  return (
    <>
      <TopBar />

      <header
        ref={navbarRef}
        className={`oe-header${scrolled ? " oe-scrolled" : ""}${menuOpen ? " oe-menu-open" : ""}`}
      >
        <nav className="oe-navbar" aria-label="Main navigation">
          <div className="oe-navbar-container">
            <Link
              to="/"
              className="oe-navbar-logo"
              onClick={closeMenu}
              aria-label="Shri Balaji home"
            >
              <img src="/img/logo.png" alt="Shri Balaji" />
            </Link>

            <button
              className={`oe-menu-toggle${menuOpen ? " active" : ""}`}
              type="button"
              onClick={toggleMenu}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="oe-main-menu"
            >
              <span />
              <span />
              <span />
            </button>

            <div
              id="oe-main-menu"
              ref={menuRef}
              className={`oe-navbar-menu${menuOpen ? " show" : ""}`}
            >
              <ul className="oe-nav-links">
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

                <li>
                  <NavLink
                    to="/about"
                    onClick={closeMenu}
                    className={navClass}
                  >
                    About Us
                  </NavLink>
                </li>

                <li
                  className={`oe-products-menu${
                    productOpen ? " open" : ""
                  }`}
                  onMouseEnter={() => {
                    if (supportsDesktopHover()) setProductOpen(true);
                  }}
                  onMouseLeave={(event) => {
                    if (
                      supportsDesktopHover() &&
                      !event.currentTarget.contains(
                        document.activeElement
                      )
                    ) {
                      setProductOpen(false);
                    }
                  }}
                  onBlur={(event) => {
                    // On mobile, tapping or swiping inside the list must not close it.
                    if (
                      window.matchMedia("(min-width: 1101px)").matches &&
                      !event.currentTarget.contains(event.relatedTarget)
                    ) {
                      setProductOpen(false);
                    }
                  }}
                >
                  <button
                    type="button"
                    className="oe-nav-link oe-product-button"
                    onClick={() => setProductOpen((previous) => !previous)}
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
                      className={`oe-dropdown-arrow${
                        productOpen ? " rotate" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>

                  <div
                    id="oe-products-dropdown"
                    className={`oe-products-dropdown${
                      productOpen ? " show" : ""
                    }`}
                    hidden={!productOpen}
                  >
                    <div className="oe-dropdown-heading">
                      <span className="oe-dropdown-label">
                        ✦ OUR COLLECTION
                      </span>
                      <h3>Explore Our Categories</h3>
                      <p>Discover the goodness of ghee</p>
                    </div>

                    <ul className="oe-category-list">
                      {products.map((product, index) => (
                        <li key={product.path}>
                          <NavLink
                            to={product.path}
                            onClick={closeMenu}
                            className={({ isActive }) =>
                              isActive ? "category-active" : ""
                            }
                          >
                            <span className="oe-category-number">
                              {String(index + 1).padStart(2, "0")}
                            </span>

                            <span className="oe-category-name">
                              {product.name}
                            </span>

                            <span className="oe-product-arrow">
                              <ArrowIcon />
                            </span>
                          </NavLink>
                        </li>
                      ))}
                    </ul>

                    <div className="oe-dropdown-footer">
                      <span>✦</span>
                      Tradition &amp; Goodness
                      <span>✦</span>
                    </div>
                  </div>
                </li>

                <li>
                  <NavLink
                    to="/gallery"
                    onClick={closeMenu}
                    className={navClass}
                  >
                    Gallery
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/shop"
                    onClick={closeMenu}
                    className={navClass}
                  >
                    Shop
                  </NavLink>
                </li>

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

              <div className="oe-navbar-actions">
                <a href={contact.phoneHref} className="oe-phone">
                  <span className="oe-phone-icon">
                    <FaPhoneAlt aria-hidden="true" />
                  </span>

                  <span className="oe-phone-content">
                    <small>Call Us Now</small>
                    <strong>{contact.phone}</strong>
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

      <style>{`
        .sb-topbar,
        .sb-topbar *,
        .oe-header,
        .oe-header * {
          box-sizing: border-box;
        }

        /* GREEN TOP BAR */

        .sb-topbar {
          background: linear-gradient(100deg, #193f12, #10330d);
          color: #fff9e7;
          border-bottom: 1px solid #c5a64b;
          font-family: inherit;
        }

        .sb-topbar__container {
          width: min(100% - 48px, 1440px);
          min-height: 38px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 7px 0;
        }

        .sb-topbar__benefits,
        .sb-topbar__right,
        .sb-topbar__contacts,
        .sb-topbar__socials {
          display: flex;
          align-items: center;
        }

        .sb-topbar__benefit {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 500;
          line-height: 1.4;
          white-space: nowrap;
        }

        .sb-topbar__benefit + .sb-topbar__benefit {
          margin-left: 16px;
          padding-left: 16px;
          border-left: 1px solid rgba(236, 211, 133, 0.35);
        }

        .sb-topbar__benefit svg,
        .sb-topbar__contacts svg {
          color: #e5c56d;
          flex-shrink: 0;
          font-size: 14px;
        }

        .sb-topbar__right {
          gap: 20px;
        }

        .sb-topbar__contacts {
          gap: 16px;
        }

        .sb-topbar a {
          color: #fff9e7;
          text-decoration: none;
        }

        .sb-topbar__contacts a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          line-height: 1.4;
          white-space: nowrap;
        }

        .sb-topbar__contacts a + a {
          padding-left: 16px;
          border-left: 1px solid rgba(236, 211, 133, 0.35);
        }

        .sb-topbar__socials {
          gap: 10px;
          padding-left: 18px;
          border-left: 1px solid rgba(236, 211, 133, 0.35);
        }

        .sb-topbar__socials a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #f5edce;
          color: #21451a;
          font-size: 12px;
          transition: background 0.2s ease;
        }

        .sb-topbar__socials a:hover {
          background: #e5c56d;
        }

        .sb-topbar a:focus-visible,
        .oe-header a:focus-visible,
        .oe-header button:focus-visible {
          outline: 2px solid #c4a14b;
          outline-offset: 4px;
        }

        /* MAIN NAVBAR */

        .oe-header {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: #fffdf7;
          border-bottom: 1px solid #eae4d8;
          transition: box-shadow 0.2s ease;
        }

        .oe-header.oe-scrolled {
          box-shadow: 0 5px 22px rgba(28, 49, 20, 0.1);
        }

        .oe-navbar-container {
          position: relative;
          width: min(100% - 48px, 1440px);
          min-height: 92px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .oe-navbar-logo {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
        }

        .oe-navbar-logo img {
          display: block;
          width: 112px;
          height: 76px;
          object-fit: contain;
        }

        .oe-navbar-menu {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 32px;
          flex: 1;
        }

        .oe-nav-links {
          display: flex;
          align-items: center;
          gap: 25px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .oe-nav-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 14px 0;
          border: 0;
          background: transparent;
          color: #283223;
          font-family: inherit;
          font-size: 14px;
          font-weight: 600;
          line-height: 1.4;
          text-decoration: none;
          cursor: pointer;
          white-space: nowrap;
        }

        .oe-nav-link:hover,
        .oe-nav-link.active,
        .oe-products-menu.open > .oe-product-button {
          color: #967221;
        }

        .oe-dropdown-arrow {
          transition: transform 0.2s ease;
        }

        .oe-dropdown-arrow.rotate {
          transform: rotate(180deg);
        }

        .oe-navbar-actions {
          display: flex;
          align-items: center;
          gap: 22px;
        }

        .oe-phone {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #24451b;
          text-decoration: none;
          white-space: nowrap;
        }

        .oe-phone-icon {
          display: grid;
          place-items: center;
          width: 39px;
          height: 39px;
          border: 1px solid #e5ddca;
          border-radius: 50%;
          color: #a18033;
          font-size: 15px;
        }

        .oe-phone-content {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .oe-phone-content small {
          color: #77796e;
          font-size: 11px;
        }

        .oe-phone-content strong {
          font-size: 14px;
        }

        .oe-contact-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 13px 18px;
          border-radius: 5px;
          background: #244b1b;
          color: #fff9e7;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          white-space: nowrap;
        }

        .oe-contact-btn:hover {
          background: #173810;
          color: #fff;
        }

        /* CATEGORY DROPDOWN */

        .oe-products-menu {
          position: relative;
        }

        .oe-products-dropdown {
          position: absolute;
          top: 100%;
          left: -35px;
          width: 360px;
          max-height: calc(100dvh - 130px);
          overflow-y: auto;
          background: #fffdf8;
          border: 1px solid #e6dec9;
          border-radius: 10px;
          box-shadow: 0 16px 45px rgba(29, 44, 19, 0.15);
          z-index: 1100;
        }

        .oe-products-dropdown[hidden] {
          display: none !important;
        }

        .oe-dropdown-heading {
          padding: 22px 24px 17px;
          border-bottom: 1px solid #ece5d7;
        }

        .oe-dropdown-label {
          color: #9c7a2b;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.7px;
        }

        .oe-dropdown-heading h3 {
          margin: 8px 0 5px;
          color: #23471b;
          font-size: 21px;
        }

        .oe-dropdown-heading p {
          margin: 0;
          color: #7b7c71;
          font-size: 12px;
        }

        .oe-category-list {
          list-style: none;
          padding: 9px 12px;
          margin: 0;
        }

        .oe-category-list a {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          color: #30392a;
          border-radius: 5px;
          text-decoration: none;
          font-size: 13px;
        }

        .oe-category-list a:hover,
        .oe-category-list a.category-active {
          background: #f0ecdd;
          color: #244b1b;
        }

        .oe-category-number {
          color: #a78a46;
          font-size: 11px;
        }

        .oe-category-name {
          flex: 1;
        }

        .oe-product-arrow {
          display: inline-flex;
          color: #a78a46;
        }

        .oe-dropdown-footer {
          display: flex;
          justify-content: center;
          gap: 12px;
          padding: 13px;
          background: #f3efdf;
          color: #806b37;
          font-size: 11px;
        }

        /* MOBILE MENU BUTTON */

        .oe-menu-toggle {
          display: none;
          width: 42px;
          height: 42px;
          padding: 9px;
          background: transparent;
          border: 1px solid #ddd8c9;
          border-radius: 5px;
          cursor: pointer;
        }

        .oe-menu-toggle span {
          display: block;
          width: 22px;
          height: 2px;
          margin: 5px 0;
          background: #244b1b;
          transition: transform 0.2s ease, opacity 0.2s ease;
        }

        .oe-menu-toggle.active span:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }

        .oe-menu-toggle.active span:nth-child(2) {
          opacity: 0;
        }

        .oe-menu-toggle.active span:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }

        @media (min-width: 1101px) and (max-width: 1280px) {
          .oe-navbar-menu {
            gap: 20px;
          }

          .oe-nav-links {
            gap: 18px;
          }

          .oe-navbar-actions {
            gap: 14px;
          }

          .oe-phone-icon {
            display: none;
          }

          .sb-topbar__benefit + .sb-topbar__benefit {
            margin-left: 10px;
            padding-left: 10px;
          }

          .sb-topbar__right {
            gap: 12px;
          }
        }

        @media (max-width: 1100px) {
          .sb-topbar__container {
            flex-wrap: wrap;
            justify-content: center;
            gap: 8px 20px;
          }

          .sb-topbar__right {
            justify-content: center;
          }

          .oe-navbar-container {
            min-height: 80px;
          }

          /* Keep the expanded menu above floating WhatsApp / Call icons. */
          .oe-header.oe-menu-open {
            z-index: 10001;
          }

          .oe-navbar-logo img {
            width: 96px;
            height: 66px;
          }

          .oe-menu-toggle {
            display: block;
          }

          .oe-navbar-menu {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            /* Fallback height, then the measured visible viewport height. */
            max-height: calc(100vh - 95px);
            max-height: var(--oe-mobile-menu-height, calc(100dvh - 95px));
            min-height: 0;
            overflow-x: hidden;
            overflow-y: auto;
            overscroll-behavior-y: contain;
            touch-action: pan-y;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: thin;
            padding: 16px 20px calc(22px + env(safe-area-inset-bottom, 0px));
            background: #fffdf7;
            border: 1px solid #e6dec9;
            border-radius: 0 0 10px 10px;
            box-shadow: 0 15px 25px rgba(28, 49, 20, 0.12);
          }

          .oe-navbar-menu.show {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            /* Critical fix: overflow must start from the top, not the end. */
            justify-content: flex-start;
            gap: 18px;
          }

          .oe-navbar-menu.show > .oe-nav-links,
          .oe-navbar-menu.show > .oe-navbar-actions {
            flex: 0 0 auto;
            min-height: 0;
          }

          .oe-nav-links {
            flex-direction: column;
            align-items: stretch;
            gap: 0;
          }

          .oe-nav-links > li {
            border-bottom: 1px solid #eee8da;
          }

          .oe-nav-link {
            width: 100%;
            justify-content: space-between;
            padding: 14px 0;
          }

          .oe-products-dropdown {
            position: static;
            width: 100%;
            max-height: none;
            overflow: visible;
            margin-bottom: 14px;
            box-shadow: none;
          }

          .oe-navbar-actions {
            flex-wrap: wrap;
            justify-content: space-between;
          }
        }

        @media (max-width: 600px) {
          .sb-topbar__container,
          .oe-navbar-container {
            width: calc(100% - 28px);
          }

          .sb-topbar__benefits {
            width: 100%;
            justify-content: center;
          }

          .sb-topbar__benefit {
            gap: 4px;
            font-size: 9px;
          }

          .sb-topbar__benefit svg {
            font-size: 11px;
          }

          .sb-topbar__benefit + .sb-topbar__benefit {
            margin-left: 7px;
            padding-left: 7px;
          }

          .sb-topbar__right {
            width: 100%;
            flex-wrap: wrap;
            gap: 8px;
          }

          .sb-topbar__contacts {
            flex-wrap: wrap;
            justify-content: center;
            gap: 6px 10px;
          }

          .sb-topbar__contacts a {
            font-size: 10px;
            gap: 5px;
          }

          .sb-topbar__contacts a + a {
            padding-left: 10px;
          }

          .sb-topbar__contacts svg {
            font-size: 11px;
          }

          .sb-topbar__socials {
            padding-left: 10px;
            gap: 7px;
          }

          .sb-topbar__socials a {
            width: 19px;
            height: 19px;
            font-size: 10px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .sb-topbar *,
          .oe-header * {
            transition: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;


import React, { useId, useState } from "react";

import {
  FaRegUser,
  FaRegEnvelope,
  FaPhone,
  FaRegBuilding,
  FaListUl,
  FaRegCommentDots,
  FaPaperPlane,
  FaLocationDot,
  FaRegClock,
} from "react-icons/fa6";

import "bootstrap/dist/css/bootstrap.min.css";

// Import your separate CSS file if required
// import "./Contact.css";

const Contact = () => {
  const formId = useId();

  // ==============================
  // CONTACT INFORMATION CONTROLS
  // ==============================

  const phone = "+91 9266773521";
  const email = "shreebalajifoodproduct3@gmail.com";
  const businessHours = "Contact our team, Monday to Saturday  10:00 AM - 6:00 PM";

  const address =
    "Karan Vihar, Sultanpuri, Delhi - 110086";

  // Apply your backend API endpoint
  const submitEndpoint = "";

  // Apply transparent cow and bilona image
  const decorationImage = "/img/contact-cow.png";

  // ==============================
  // FORM STATES
  // ==============================

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  // ==============================
  // ENQUIRY TYPE OPTIONS
  // ==============================

  const enquiryTypes = [
    "Product Enquiry",
    "Bulk Order Enquiry",
    "Private Labelling",
    "Dealership & Distribution",
    "Wholesale Enquiry",
    "General Enquiry",
    "Other",
  ];

  // ==============================
  // FORM SUBMIT FUNCTION
  // ==============================

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = Object.fromEntries(
      Array.from(formData.entries()).map(
        ([key, value]) => [key, String(value).trim()]
      )
    );

    setStatus({
      type: "",
      message: "",
    });

    // Required field validation

    if (
      !data.fullName ||
      !data.email ||
      !data.phone ||
      !data.enquiryType ||
      !data.message
    ) {
      setStatus({
        type: "error",
        message: "Please fill all required fields.",
      });

      return;
    }

    // Phone number validation

    const phoneDigits = data.phone.replace(/\D/g, "");

    if (
      phoneDigits.length < 10 ||
      phoneDigits.length > 15 ||
      /[^\d+\s()-]/.test(data.phone)
    ) {
      setStatus({
        type: "error",
        message: "Please enter a valid phone number.",
      });

      return;
    }

    // Backend API submission

    if (submitEndpoint) {
      setLoading(true);

      try {
        const response = await fetch(submitEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          throw new Error("Submission failed");
        }

        setStatus({
          type: "success",
          message:
            "Thank you! Your enquiry has been received.",
        });

        form.reset();
      } catch (error) {
        setStatus({
          type: "error",
          message:
            "Unable to send your enquiry. Please try again.",
        });
      } finally {
        setLoading(false);
      }

      return;
    }

    // Email submission option

    if (email) {
      const subject = `Website Enquiry - ${data.enquiryType}`;

      const body = [
        `Full Name: ${data.fullName}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `Company: ${data.company || "Not provided"}`,
        `Enquiry Type: ${data.enquiryType}`,
        "",
        `Message: ${data.message}`,
      ].join("\n");

      window.location.href =
        `mailto:${email}?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

      setStatus({
        type: "info",
        message:
          "Please complete your enquiry in your email application.",
      });

      return;
    }

    setStatus({
      type: "error",
      message:
        "Enquiry service is not configured yet. Please contact our team.",
    });
  };

  return (
    <>
    {/* Contact Banner Section Start */}

<section className="sb-contact-banner">

  <picture>

    {/* Mobile Banner Image */}

    <source
      media="(max-width: 767px)"
      srcSet="/img/mb-contact-banner.png"
    />

    {/* Desktop Banner Image */}

    <img
      src="/img/contact-banner.png"
      alt="Shri Balaji Food Product - Contact Us"
      className="sb-contact-banner-image"
      loading="eager"
      fetchPriority="high"
    />

  </picture>

</section>

{/* Contact Banner Section End */}

      {/* ==============================
          CONTACT SECTION START
      ============================== */}

      <section className="sb-contact-section">

        <div className="container">

          <div className="row g-4 align-items-stretch">

            {/* ==============================
                LEFT SIDE - CONTACT FORM
            ============================== */}

            <div className="col-lg-7 col-md-12 col-12">

              <div className="sb-contact-form-card">

                {/* Contact Heading */}

                <div className="sb-contact-heading">

                  <h2>Get in Touch</h2>

                  <div className="sb-contact-line"></div>

                  <p>
                    Have a question, business enquiry or
                    private labelling requirement? Fill in
                    the form below and our team will get
                    back to you shortly.
                  </p>

                </div>

                {/* Contact Form */}

                <form onSubmit={handleSubmit}>

                  <div className="row g-3">

                    {/* Full Name */}

                    <div className="col-md-6 col-12">

                      <label htmlFor={`${formId}-name`}>
                        Full Name <span>*</span>
                      </label>

                      <div className="sb-contact-input">

                        <FaRegUser aria-hidden="true" />

                        <input
                          id={`${formId}-name`}
                          type="text"
                          name="fullName"
                          placeholder="Enter your full name"
                          autoComplete="name"
                          required
                        />

                      </div>

                    </div>

                    {/* Email Address */}

                    <div className="col-md-6 col-12">

                      <label htmlFor={`${formId}-email`}>
                        Email Address <span>*</span>
                      </label>

                      <div className="sb-contact-input">

                        <FaRegEnvelope aria-hidden="true" />

                        <input
                          id={`${formId}-email`}
                          type="email"
                          name="email"
                          placeholder="Enter your email address"
                          autoComplete="email"
                          required
                        />

                      </div>

                    </div>

                    {/* Phone Number */}

                    <div className="col-md-6 col-12">

                      <label htmlFor={`${formId}-phone`}>
                        Phone Number <span>*</span>
                      </label>

                      <div className="sb-contact-input">

                        <FaPhone aria-hidden="true" />

                        <input
                          id={`${formId}-phone`}
                          type="tel"
                          name="phone"
                          placeholder="Enter your phone number"
                          autoComplete="tel"
                          maxLength={20}
                          required
                        />

                      </div>

                    </div>

                    {/* Company Name */}

                    <div className="col-md-6 col-12">

                      <label htmlFor={`${formId}-company`}>
                        Company Name
                      </label>

                      <div className="sb-contact-input">

                        <FaRegBuilding aria-hidden="true" />

                        <input
                          id={`${formId}-company`}
                          type="text"
                          name="company"
                          placeholder="Enter your company name"
                          autoComplete="organization"
                        />

                      </div>

                    </div>

                    {/* Enquiry Type */}

                    <div className="col-12">

                      <label htmlFor={`${formId}-enquiry`}>
                        Enquiry Type <span>*</span>
                      </label>

                      <div className="sb-contact-input">

                        <FaListUl aria-hidden="true" />

                        <select
                          id={`${formId}-enquiry`}
                          name="enquiryType"
                          defaultValue=""
                          required
                        >

                          <option value="" disabled>
                            Select Enquiry Type
                          </option>

                          {enquiryTypes.map((item) => (

                            <option key={item} value={item}>
                              {item}
                            </option>

                          ))}

                        </select>

                      </div>

                    </div>

                    {/* Message */}

                    <div className="col-12">

                      <label htmlFor={`${formId}-message`}>
                        Message <span>*</span>
                      </label>

                      <div className="sb-contact-input sb-contact-textarea">

                        <FaRegCommentDots aria-hidden="true" />

                        <textarea
                          id={`${formId}-message`}
                          name="message"
                          placeholder="Write your message here..."
                          rows={4}
                          required
                        />

                      </div>

                    </div>

                    {/* Send Enquiry Button */}

                    <div className="col-12">

                      <button
                        type="submit"
                        className="sb-contact-submit"
                        disabled={loading}
                      >

                        <FaPaperPlane aria-hidden="true" />

                        {loading
                          ? "Sending Enquiry..."
                          : "Send Enquiry"}

                      </button>

                      {/* Success and Error Message */}

                      <div aria-live="polite">

                        {status.message && (

                          <div
                            className={`sb-contact-status ${status.type}`}
                          >
                            {status.message}
                          </div>

                        )}

                      </div>

                    </div>

                  </div>

                </form>

              </div>

            </div>

            {/* ==============================
                RIGHT SIDE - CONTACT INFORMATION
            ============================== */}

            <div className="col-lg-5 col-md-12 col-12">

              <div className="sb-contact-info-card">

                {/* Information Heading */}

                <div className="sb-contact-info-heading">

                  <h2>Contact Information</h2>

                  <div className="sb-contact-line"></div>

                  <p>
                    Reach out to Shri Balaji Food Product for
                    product enquiries, bulk supply or private
                    labelling partnerships.
                  </p>

                </div>

                <div className="sb-contact-info-list">

                  {/* Company Address */}

                  <div className="sb-contact-info-item">

                    <div className="sb-contact-icon">
                      <FaLocationDot />
                    </div>

                    <div className="sb-contact-details">

                      <h3>Our Address</h3>

                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {address}
                      </a>

                    </div>

                  </div>

                  {/* Phone Number */}

                  <div className="sb-contact-info-item">

                    <div className="sb-contact-icon">
                      <FaPhone />
                    </div>

                    <div className="sb-contact-details">

                      <h3>Phone</h3>

                      {phone ? (

                        <a
                          href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                        >
                          {phone}
                        </a>

                      ) : (

                        <p>Your phone number</p>

                      )}

                    </div>

                  </div>

                  {/* Email Address */}

                  <div className="sb-contact-info-item">

                    <div className="sb-contact-icon">
                      <FaRegEnvelope />
                    </div>

                    <div className="sb-contact-details">

                      <h3>Email</h3>

                      {email ? (

                        <a href={`mailto:${email}`}>
                          {email}
                        </a>

                      ) : (

                        <p>Your email address</p>

                      )}

                    </div>

                  </div>

                  {/* Business Hours */}

                  <div className="sb-contact-info-item">

                    <div className="sb-contact-icon">
                      <FaRegClock />
                    </div>

                    <div className="sb-contact-details">

                      <h3>Business Hours</h3>

                      <p>{businessHours}</p>

                    </div>

                  </div>

                </div>

                {/* Bottom Cow and Bilona Decoration */}

                <div className="sb-contact-decoration">

                  {decorationImage && (

                    <img
                      src={decorationImage}
                      alt=""
                      loading="lazy"
                      aria-hidden="true"
                      onError={(event) => {
                        event.currentTarget.hidden = true;
                      }}
                    />

                  )}

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ==============================
          CONTACT SECTION END
      ============================== */}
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
  );
};

export default Contact;

import React from 'react';

const Gallery = () => {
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
    </>
  )
}

export default Gallery

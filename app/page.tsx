"use client";

import { useEffect, useState } from "react";

const PHONE = "03007244375";

const INSTAGRAM =
  "https://www.instagram.com/makeup_studio_by_ijaz_uk/";

const FACEBOOK =
  "https://www.facebook.com/share/1Gr8GsD1M7/";

const services = [
  {
    id: "hair",
    title: "Hair Services",
    short:
      "Professional hair styling, cuts, blow-dry and occasion-ready hairstyles.",
    price: "Enquire for price",
    images: [
      "/images/Hair (1).jpeg",
      "/images/Hair (2).jpeg",
      "/images/Hair (3).jpeg",
    ],
    description:
      "From beautiful styling and elegant occasion looks to professional hair care, our hair services are designed to complete your look with attention to detail.",
  },
  {
    id: "nails",
    title: "Nail Extensions",
    short:
      "Elegant nail extensions and beautiful nail styling for every occasion.",
    price: "Enquire for price",
    images: [
      "/images/nails (1).jpeg",
      "/images/nails (2).jpeg",
      "/images/nails (3).jpeg",
    ],
    description:
      "Give your hands a beautiful finishing touch with elegant nail extensions and professional nail styling, created according to your personal style.",
  },
  {
    id: "beauty",
    title: "Beauty Services",
    short:
      "Professional makeup and beauty services for weddings, parties and special occasions.",
    price: "Enquire for price",
    images: [
      "/images/makeup (1).jpeg",
      "/images/makeup (2).jpeg",
      "/images/makeup (3).jpeg",
    ],
    description:
      "Create your perfect look with elegant makeup and professional beauty services designed to complement your features, outfit and special occasion.",
  },
];

const galleryImages = [
  "/images/makeup (1).jpeg",
  "/images/makeup (2).jpeg",
  "/images/makeup (3).jpeg",
  "/images/Hair (1).jpeg",
  "/images/Hair (2).jpeg",
  "/images/Hair (3).jpeg",
  "/images/nails (1).jpeg",
  "/images/nails (2).jpeg",
];

const reviews = [
  {
    name: "Mahnoor Ghouri",
    time: "3 months ago",
    text:
      "I recently visited Makeup by Ijaz for hair and facial services, and overall my experience was good. The staff was friendly and cooperative, which made me feel comfortable.",
  },
  {
    name: "Fatima Fatima",
    time: "5 years ago",
    text:
      "The owner and staff is so co-operative. Having extra sensitive skin I'm satisfied with their products and services. If you're planning to get a hair cut, go there with full confidence. Highly recommended. Keep good work up, Team Make up Studio.",
    services: "Body waxing, Hairstyling, Manicure, Pedicure",
  },
  {
    name: "Safia Tahir",
    time: "4 years ago",
    text:
      "No words to explain my happiness about their service. The owner and staff are too much cooperative. Thanks for best hair dye service. Totally recommend ❤️",
  },
];

export default function Home() {
  const [page, setPage] = useState("home");
  const [selectedService, setSelectedService] = useState<
    (typeof services)[number] | null
  >(null);

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace("#", "");

      if (hash.startsWith("service-")) {
        const id = hash.replace("service-", "");
        const service = services.find((item) => item.id === id);

        if (service) {
          setSelectedService(service);
          setPage("service");
          setMenuOpen(false);
          window.scrollTo(0, 0);
          return;
        }
      }

      setSelectedService(null);
      setPage(hash || "home");
      setMenuOpen(false);
      window.scrollTo(0, 0);
    };

    handleHash();

    window.addEventListener("hashchange", handleHash);

    return () => {
      window.removeEventListener("hashchange", handleHash);
    };
  }, []);

  const goTo = (target: string) => {
    setMenuOpen(false);
    window.location.hash = target;
  };

  const openService = (service: (typeof services)[number]) => {
    setMenuOpen(false);
    window.location.hash = `service-${service.id}`;
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: #28211f;
          color: #f8f4ef;
          font-family: Arial, Helvetica, sans-serif;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        button {
          font-family: inherit;
        }

        .site-header {
          position: sticky;
          top: 0;
          z-index: 50;
          background: #28211f;
          border-bottom: 1px solid rgba(214, 169, 116, 0.25);
        }

        .nav {
          min-height: 100px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 38px;
          gap: 25px;
        }

        .logo {
          cursor: pointer;
          min-width: 270px;
        }

        .logo-main {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 27px;
          letter-spacing: 6px;
          color: #fff;
        }

        .logo-sub {
          margin-top: 7px;
          text-align: center;
          color: #d9a66e;
          font-size: 11px;
          letter-spacing: 5px;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .nav-links button {
          background: none;
          border: 0;
          color: #fff;
          font-size: 16px;
          cursor: pointer;
          padding: 8px 0;
        }

        .nav-links button:hover {
          color: #d9a66e;
        }

        .appointment-btn {
          border: 1px solid #c8955d;
          border-radius: 30px;
          padding: 13px 25px;
          color: #e5b47d;
          background: transparent;
          font-size: 14px;
          letter-spacing: 1px;
          cursor: pointer;
          white-space: nowrap;
        }

        .appointment-btn:hover {
          background: #c8955d;
          color: #28211f;
        }

        /* MOBILE MENU BUTTON */

        .menu-toggle {
          display: none;
          width: 42px;
          height: 42px;
          border: 1px solid #c8955d;
          border-radius: 8px;
          background: transparent;
          cursor: pointer;
          padding: 8px;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 5px;
        }

        .menu-toggle span {
          display: block;
          width: 21px;
          height: 2px;
          background: #e5b47d;
          border-radius: 2px;
        }

        .mobile-menu {
          display: none;
        }

        .hero {
          min-height: 620px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 55px;
          align-items: center;
          padding: 75px 38px;
          max-width: 1450px;
          margin: auto;
        }

        .eyebrow {
          color: #d9a66e;
          letter-spacing: 5px;
          font-size: 12px;
          margin-bottom: 22px;
        }

        .hero h1 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(52px, 6vw, 82px);
          line-height: 1;
          font-weight: 400;
          margin: 0;
        }

        .hero h1 span {
          color: #e0ad77;
        }

        .hero-text {
          max-width: 650px;
          margin-top: 28px;
          color: #ded7d1;
          font-size: 17px;
          line-height: 1.8;
        }

        .hero-image {
          height: 570px;
          border: 1px solid rgba(214, 169, 116, 0.5);
          border-radius: 20px;
          padding: 10px;
        }

        .hero-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 14px;
        }

        .section {
          padding: 85px 38px;
          max-width: 1450px;
          margin: auto;
        }

        .section.light {
          background: #f7f3ef;
          color: #28211f;
          max-width: none;
        }

        .section-inner {
          max-width: 1380px;
          margin: auto;
        }

        .section-heading {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(44px, 5vw, 68px);
          font-weight: 400;
          margin: 10px 0 45px;
        }

        .section-intro {
          text-align: center;
          color: #d5cec8;
          font-size: 16px;
          margin-top: -20px;
          margin-bottom: 45px;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        .service-card {
          border: 1px solid rgba(214, 169, 116, 0.35);
          border-radius: 18px;
          overflow: hidden;
          background: #2c2523;
          transition: transform 0.25s ease, border-color 0.25s ease;
          cursor: pointer;
        }

        .service-card:hover {
          transform: translateY(-5px);
          border-color: #d9a66e;
        }

        .service-image {
          height: 290px;
        }

        .service-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .service-content {
          padding: 24px 26px 27px;
        }

        .service-content h3 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 29px;
          font-weight: 400;
          margin: 0 0 13px;
        }

        .price {
          color: #d9a66e;
          margin-bottom: 15px;
          font-size: 14px;
        }

        .service-content p {
          color: #d8d0ca;
          line-height: 1.65;
          font-size: 15px;
          min-height: 70px;
        }

        .details-btn {
          margin-top: 8px;
          border: 0;
          background: transparent;
          color: #fff;
          font-weight: bold;
          letter-spacing: 1.3px;
          cursor: pointer;
          padding: 8px 0;
        }

        .details-btn:hover {
          color: #d9a66e;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .gallery-grid img {
          width: 100%;
          height: 340px;
          object-fit: cover;
          border-radius: 5px;
        }

        .reviews {
          max-width: 1050px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .review-card {
          border: 1px solid rgba(214, 169, 116, 0.3);
          border-radius: 16px;
          padding: 27px;
          background: #2c2523;
        }

        .stars {
          color: #d9a66e;
          letter-spacing: 3px;
          font-size: 15px;
          margin-bottom: 15px;
        }

        .review-text {
          color: #e8e0da;
          font-size: 15px;
          line-height: 1.75;
        }

        .review-name {
          margin-top: 20px;
          color: #fff;
          font-weight: 600;
        }

        .review-time {
          color: #a9a09a;
          font-size: 13px;
          margin-top: 5px;
        }

        .review-services {
          margin-top: 15px;
          color: #d9a66e;
          font-size: 13px;
          line-height: 1.5;
        }

        .contact-section {
          background: #28211f;
          padding: 90px 38px 0;
        }

        .contact-grid {
          max-width: 1300px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          padding-bottom: 80px;
        }

        .contact-grid h2 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 64px;
          font-weight: 400;
          margin: 10px 0 30px;
        }

        .contact-address {
          color: #ddd5cf;
          font-size: 17px;
          line-height: 1.9;
        }

        .contact-box {
          border: 1px solid rgba(214, 169, 116, 0.3);
          border-radius: 18px;
          padding: 25px;
          margin-bottom: 18px;
        }

        .contact-box-title {
          color: #d9a66e;
          letter-spacing: 2px;
          font-size: 12px;
          margin-bottom: 10px;
        }

        .contact-box-text {
          color: #eee7e1;
          font-size: 17px;
        }

        .social-buttons {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 20px;
        }

        .social-btn {
          border: 1px solid #b98755;
          padding: 11px 20px;
          border-radius: 30px;
          color: #e0b17a;
          background: transparent;
          cursor: pointer;
          font-size: 13px;
        }

        .social-btn:hover {
          background: #c8955d;
          color: #28211f;
        }

        footer {
          border-top: 1px solid rgba(214, 169, 116, 0.25);
          padding: 32px 20px 28px;
          text-align: center;
          background: #28211f;
        }

        .footer-title {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 18px;
          letter-spacing: 2px;
          color: #fff;
        }

        .footer-location {
          color: #cfc5bd;
          margin: 12px auto;
          line-height: 1.6;
          font-size: 14px;
        }

        .footer-more {
          color: #d9a66e;
          font-size: 13px;
          margin-top: 8px;
        }

        .copyright {
          margin-top: 20px;
          padding-top: 17px;
          border-top: 1px solid rgba(214, 169, 116, 0.14);
          color: #8f8782;
          font-size: 11px;
        }

        /* ABOUT */

        .about-content {
          display: grid;
          grid-template-columns: 230px 1fr;
          gap: 55px;
          align-items: center;
        }

        .about-profile {
          width: 210px;
          height: 210px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid #c8955d;
          padding: 5px;
        }

        /* DETAIL PAGE */

        .detail-page {
          background: #f7f3ef;
          color: #28211f;
          min-height: calc(100vh - 100px);
        }

        .detail-hero {
          max-width: 1200px;
          margin: auto;
          padding: 70px 30px 40px;
          text-align: center;
        }

        .detail-hero .eyebrow {
          margin-bottom: 15px;
        }

        .detail-hero h1 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(48px, 6vw, 72px);
          font-weight: 400;
          margin: 0 0 18px;
        }

        .detail-hero p {
          max-width: 780px;
          margin: auto;
          color: #665c55;
          line-height: 1.8;
          font-size: 17px;
        }

        .detail-gallery {
          max-width: 1300px;
          margin: auto;
          padding: 20px 30px 70px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .detail-gallery img {
          width: 100%;
          height: 520px;
          object-fit: cover;
          object-position: center;
          border-radius: 7px;
          background: #eee8e2;
        }

        .detail-gallery img.third-detail-image {
          object-fit: contain;
          object-position: center;
          background: #f7f3ef;
        }

        .detail-bottom {
          max-width: 850px;
          margin: auto;
          text-align: center;
          padding: 10px 30px 80px;
        }

        .detail-bottom h2 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 40px;
          font-weight: 400;
          margin-bottom: 18px;
        }

        .detail-bottom p {
          color: #665c55;
          line-height: 1.8;
          font-size: 16px;
        }

        .call-main {
          display: inline-block;
          margin-top: 25px;
          background: #28211f;
          color: #fff;
          border: 0;
          padding: 14px 30px;
          border-radius: 30px;
          cursor: pointer;
          font-size: 14px;
          letter-spacing: 1px;
        }

        .call-main:hover {
          background: #c8955d;
          color: #28211f;
        }

        .detail-social {
          margin-top: 20px;
          display: flex;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .back-btn {
          display: inline-block;
          margin-top: 25px;
          color: #765a43;
          border: 0;
          background: none;
          cursor: pointer;
          font-size: 14px;
        }

        .back-btn:hover {
          color: #c8955d;
        }

        /* TABLET */

        @media (max-width: 1050px) {
          .nav {
            padding: 18px 20px;
            flex-wrap: wrap;
          }

          .logo {
            min-width: auto;
          }

          .nav-links {
            order: 3;
            width: 100%;
            justify-content: center;
            gap: 20px;
          }

          .hero {
            grid-template-columns: 1fr;
          }

          .services-grid {
            grid-template-columns: 1fr 1fr;
          }

          .gallery-grid {
            grid-template-columns: 1fr 1fr;
          }

          .reviews {
            grid-template-columns: 1fr;
          }

          .contact-grid {
            grid-template-columns: 1fr;
          }

          .detail-gallery {
            grid-template-columns: 1fr 1fr;
          }
        }

        /* MOBILE */

        @media (max-width: 650px) {
          .nav {
            min-height: auto;
            padding: 15px;
            flex-wrap: nowrap;
          }

          .logo {
            min-width: 0;
            flex: 1;
          }

          .logo-main {
            font-size: 19px;
            letter-spacing: 3px;
          }

          .logo-sub {
            font-size: 8px;
            letter-spacing: 4px;
          }

          /* Hide desktop navigation on mobile */

          .nav-links {
            display: none;
          }

          /* Three line menu */

          .menu-toggle {
            display: flex;
          }

          /* Mobile dropdown menu */

          .mobile-menu {
            display: flex;
            flex-direction: column;
            background: #28211f;
            border-top: 1px solid rgba(214, 169, 116, 0.2);
            padding: 8px 15px 15px;
          }

          .mobile-menu button {
            width: 100%;
            text-align: left;
            background: transparent;
            border: 0;
            border-bottom: 1px solid rgba(214, 169, 116, 0.12);
            color: #fff;
            padding: 14px 8px;
            font-size: 15px;
            cursor: pointer;
          }

          .mobile-menu button:last-child {
            border-bottom: 0;
          }

          .mobile-menu button:hover {
            color: #d9a66e;
          }

          .appointment-btn {
            font-size: 11px;
            padding: 9px 13px;
          }

          .nav > .appointment-btn {
            display: none;
          }

          .hero {
            padding: 55px 20px;
            gap: 35px;
          }

          .hero-image {
            height: 390px;
          }

          .section {
            padding: 65px 20px;
          }

          .services-grid,
          .gallery-grid,
          .detail-gallery {
            grid-template-columns: 1fr;
          }

          .service-image {
            height: 320px;
          }

          .gallery-grid img {
            height: 390px;
          }

          .contact-section {
            padding: 65px 20px 0;
          }

          .contact-grid h2 {
            font-size: 48px;
          }

          .about-content {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .about-profile {
            width: 170px;
            height: 170px;
          }

          .detail-gallery {
            padding: 15px 20px 60px;
          }

          .detail-gallery img {
            height: 430px;
          }

          .detail-bottom {
            padding-left: 20px;
            padding-right: 20px;
          }

          .footer-title {
            font-size: 16px;
            letter-spacing: 1.5px;
          }

          .footer-location {
            font-size: 13px;
          }

          .footer-more {
            font-size: 12px;
          }
        }
      `}</style>

      <header className="site-header">
        <nav className="nav">
          <div className="logo" onClick={() => goTo("home")}>
            <div className="logo-main">MAKE UP STUDIO</div>
            <div className="logo-sub">BY IJAZ UK</div>
          </div>

          <div className="nav-links">
            <button onClick={() => goTo("home")}>Home</button>
            <button onClick={() => goTo("about")}>About</button>
            <button onClick={() => goTo("services")}>Services</button>
            <button onClick={() => goTo("gallery")}>Gallery</button>
            <button onClick={() => goTo("reviews")}>Reviews</button>
            <button onClick={() => goTo("contact")}>Contact</button>
          </div>

          <button
            className="appointment-btn"
            onClick={() => goTo("appointment")}
          >
            BOOK APPOINTMENT
          </button>

          {/* MOBILE 3-LINE BUTTON */}

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>

        {/* MOBILE MENU */}

        {menuOpen && (
          <div className="mobile-menu">
            <button onClick={() => goTo("home")}>Home</button>
            <button onClick={() => goTo("about")}>About</button>
            <button onClick={() => goTo("services")}>Services</button>
            <button onClick={() => goTo("gallery")}>Gallery</button>
            <button onClick={() => goTo("reviews")}>Reviews</button>
            <button onClick={() => goTo("contact")}>Contact</button>
            <button onClick={() => goTo("appointment")}>
              Book Appointment
            </button>
          </div>
        )}
      </header>

      {/* SERVICE DETAIL PAGE */}

      {page === "service" && selectedService ? (
        <main className="detail-page">
          <section className="detail-hero">
            <div className="eyebrow">OUR SERVICE</div>

            <h1>{selectedService.title}</h1>

            <p>{selectedService.description}</p>
          </section>

          <section className="detail-gallery">
            {selectedService.images.map((image, index) => (
              <img
                key={index}
                className={
                  index === 2 ? "third-detail-image" : ""
                }
                src={image}
                alt={`${selectedService.title} ${index + 1}`}
              />
            ))}
          </section>

          <section className="detail-bottom">
            <div className="eyebrow">BOOK YOUR LOOK</div>

            <h2>Ready for your appointment?</h2>

            <p>
              Contact Make Up Studio By Ijaz UK for availability,
              appointments and more information about our services.
            </p>

            <a className="call-main" href={`tel:${PHONE}`}>
              CALL STUDIO
            </a>

            <div className="detail-social">
              <a
                className="social-btn"
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
              >
                INSTAGRAM
              </a>

              <a
                className="social-btn"
                href={FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
              >
                FACEBOOK
              </a>
            </div>

            <button
              className="back-btn"
              onClick={() => goTo("services")}
            >
              ← Back to Services
            </button>
          </section>

          <SiteFooter />
        </main>
      ) : (
        <>
          {/* HOME */}

          {page === "home" && (
            <>
              <section className="hero">
                <div>
                  <div className="eyebrow">
                    BEAUTY • HAIR • NAILS
                  </div>

                  <h1>
                    Your Beauty,
                    <br />
                    <span>Our Passion.</span>
                  </h1>

                  <p className="hero-text">
                    Welcome to Make Up Studio By Ijaz UK — your
                    destination for elegant makeup, beautiful hair
                    services, nail extensions and professional beauty
                    services in Faisalabad.
                  </p>

                  <button
                    className="appointment-btn"
                    onClick={() => goTo("appointment")}
                  >
                    BOOK AN APPOINTMENT
                  </button>
                </div>

                <div className="hero-image">
                  <img
                    src="/images/profile (1).jpeg"
                    alt="Make Up Studio By Ijaz UK"
                  />
                </div>
              </section>

              <section className="section light">
                <div className="section-inner">
                  <div className="eyebrow">WELCOME</div>

                  <h2 className="section-heading">
                    Beauty made
                    <br />
                    beautifully.
                  </h2>

                  <p
                    style={{
                      maxWidth: 750,
                      lineHeight: 1.9,
                      fontSize: 17,
                    }}
                  >
                    At Make Up Studio By Ijaz UK, we believe every
                    client deserves a look that feels elegant,
                    confident and completely their own.
                  </p>
                </div>
              </section>
            </>
          )}

          {/* ABOUT */}

          {page === "about" && (
            <section className="section">
              <div className="about-content">
                <img
                  className="about-profile"
                  src="/images/profile (2).jpeg"
                  alt="Make Up Studio By Ijaz UK"
                />

                <div>
                  <div className="eyebrow">ABOUT US</div>

                  <h1 className="section-heading">
                    Make Up Studio By Ijaz UK
                  </h1>

                  <p
                    style={{
                      maxWidth: 850,
                      color: "#d8d0ca",
                      fontSize: 17,
                      lineHeight: 1.9,
                    }}
                  >
                    We create elegant makeup looks, beautiful
                    hairstyles, nail extensions and professional beauty
                    services for weddings, parties, events and special
                    occasions. Our goal is to make every client feel
                    confident, beautiful and special.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* SERVICES */}

          {page === "services" && (
            <section className="section">
              <div className="eyebrow">WHAT WE DO</div>

              <h1 className="section-heading">Our Services</h1>

              <p className="section-intro">
                Click any service to view more details and see our work.
              </p>

              <div className="services-grid">
                {services.map((service) => (
                  <article
                    className="service-card"
                    key={service.id}
                    onClick={() => openService(service)}
                  >
                    <div className="service-image">
                      <img
                        src={service.images[0]}
                        alt={service.title}
                      />
                    </div>

                    <div className="service-content">
                      <h3>{service.title}</h3>

                      <div className="price">
                        {service.price}
                      </div>

                      <p>{service.short}</p>

                      <button
                        className="details-btn"
                        onClick={(event) => {
                          event.stopPropagation();
                          openService(service);
                        }}
                      >
                        VIEW DETAILS →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* GALLERY */}

          {page === "gallery" && (
            <section className="section light">
              <div className="section-inner">
                <div className="eyebrow">OUR WORK</div>

                <h1 className="section-heading">
                  The Gallery
                </h1>

                <p
                  style={{
                    color: "#665c55",
                    fontSize: 17,
                    marginBottom: 45,
                  }}
                >
                  A glimpse of the beauty, styling and elegance
                  created at our studio.
                </p>

                <div className="gallery-grid">
                  {galleryImages.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`Makeup Studio work ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* REVIEWS */}

          {page === "reviews" && (
            <section className="section">
              <div
                className="eyebrow"
                style={{ textAlign: "center" }}
              >
                CLIENT LOVE
              </div>

              <h1
                className="section-heading"
                style={{ textAlign: "center" }}
              >
                Reviews
              </h1>

              <div className="reviews">
                {reviews.map((review, index) => (
                  <div className="review-card" key={index}>
                    <div className="stars">
                      ★ ★ ★ ★ ★
                    </div>

                    <div className="review-text">
                      “{review.text}”
                    </div>

                    <div className="review-name">
                      {review.name}
                    </div>

                    <div className="review-time">
                      {review.time}
                    </div>

                    {review.services && (
                      <div className="review-services">
                        <strong>Services:</strong>{" "}
                        {review.services}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* CONTACT */}

          {page === "contact" && (
            <section className="contact-section">
              <div className="contact-grid">
                <div>
                  <div className="eyebrow">VISIT US</div>

                  <h2>Get In Touch</h2>

                  <div className="contact-address">
                    <strong>
                      Make Up Studio By Ijaz UK
                    </strong>
                    <br />
                    27 Kohinoor Rd, opposite Hockey Stadium
                    <br />
                    Kohinoor City, Faisalabad, Pakistan
                  </div>
                </div>

                <div>
                  <div className="contact-box">
                    <div className="contact-box-title">
                      LOCATION
                    </div>

                    <div className="contact-box-text">
                      Kohinoor City, Faisalabad
                    </div>
                  </div>

                  <div className="contact-box">
                    <div className="contact-box-title">
                      PHONE
                    </div>

                    <div className="contact-box-text">
                      <a href={`tel:${PHONE}`}>
                        {PHONE}
                      </a>
                    </div>
                  </div>

                  <div className="social-buttons">
                    <a
                      className="social-btn"
                      href={INSTAGRAM}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      INSTAGRAM
                    </a>

                    <a
                      className="social-btn"
                      href={FACEBOOK}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      FACEBOOK
                    </a>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* APPOINTMENT */}

          {page === "appointment" && (
            <section className="section light">
              <div
                style={{
                  maxWidth: 800,
                  margin: "auto",
                  textAlign: "center",
                }}
              >
                <div className="eyebrow">
                  APPOINTMENTS
                </div>

                <h1 className="section-heading">
                  Ready For Your Look?
                </h1>

                <p
                  style={{
                    color: "#665c55",
                    lineHeight: 1.8,
                    fontSize: 17,
                  }}
                >
                  Contact Make Up Studio By Ijaz UK directly
                  to enquire about availability, services and
                  appointments.
                </p>

                <a
                  className="call-main"
                  href={`tel:${PHONE}`}
                >
                  CALL STUDIO
                </a>

                <div className="detail-social">
                  <a
                    className="social-btn"
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    INSTAGRAM
                  </a>

                  <a
                    className="social-btn"
                    href={FACEBOOK}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    FACEBOOK
                  </a>
                </div>
              </div>
            </section>
          )}

          <SiteFooter />
        </>
      )}
    </>
  );
}

function SiteFooter() {
  return (
    <footer>
      <div className="footer-title">
        MAKE UP STUDIO BY IJAZ UK 🇬🇧
      </div>

      <div className="footer-location">
        📍 27 Kohinoor Rd, opposite Hockey Stadium
        <br />
        Kohinoor City, Faisalabad, Pakistan
      </div>

      <div className="footer-more">
        Visit us for more details & appointments.
      </div>

      <div className="copyright">
        © 2026 Make Up Studio By Ijaz UK. All rights reserved.
      </div>
    </footer>
  );
}
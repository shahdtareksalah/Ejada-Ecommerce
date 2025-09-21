// src/pages/Home/Home.tsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, FreeMode } from "swiper/modules";
import styles from "./Home.module.css";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/free-mode";

import NewArrivals from "@pages/NewArrivals/NewArrivals";

const Home: React.FC = () => {
  return (
    <div className={styles.homePage}>
      {/* Hero Swiper */}
      <Swiper
        modules={[Autoplay, EffectFade]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        effect="fade"
        className={styles.heroSwiper}
      >
        <SwiperSlide>
          <img
            className="d-block w-100"
            src="https://r.fashionunited.com/QwVYPC2kqHX6q0p1lGad9ROsQ3KbM3iZvJOYfTEnlsU/resize:fill-down:1388:926:0/gravity:ce/quality:70/aHR0cHM6Ly9mYXNoaW9udW5pdGVkLmNvbS9pbWcvdXBsb2FkLzIwMjUvMDkvMTgva2VudC1jdXJ3ZW4tYmtzLWYyNS0wNTYtMTQxZHBwOTItMjAyNS0wOS0xOC5qcGVn"
            alt="First slide"
          />
          <div className={styles.caption}>
            <h1>Welcome to Our E-commerce Platform</h1>
            <p>
              Discover the latest and highest quality products with a seamless
              shopping experience.
            </p>
            <a href="/categories" className="btn btn-primary">
              Shop Now
            </a>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <img
            className="d-block w-100"
             src="https://r.fashionunited.com/QwVYPC2kqHX6q0p1lGad9ROsQ3KbM3iZvJOYfTEnlsU/resize:fill-down:1388:926:0/gravity:ce/quality:70/aHR0cHM6Ly9mYXNoaW9udW5pdGVkLmNvbS9pbWcvdXBsb2FkLzIwMjUvMDkvMTgva2VudC1jdXJ3ZW4tYmtzLWYyNS0wNTYtMTQxZHBwOTItMjAyNS0wOS0xOC5qcGVn"

            alt="Second slide"
          />
          <div className={styles.caption}>
            <h1>Quality Assurance</h1>
            <p>
              Every product undergoes strict quality checks to meet the highest
              standards.
            </p>
            <a href="/about-us" className="btn btn-primary">
              Learn More
            </a>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <img
            className="d-block w-100"
            src="https://plus.unsplash.com/premium_photo-1742240585104-37f5cef55b1a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDl8fGZhc2hpb24lMjBzaG93fGVufDB8fDB8fHww"
            alt="Third slide"
          />
          <div className={styles.caption}>
            <h1>Fast Delivery</h1>
            <p>
              We provide reliable and quick delivery so you get your products
              faster.
            </p>
            <a href="/profile/orders" className="btn btn-primary">
              View Delivery
            </a>
          </div>
        </SwiperSlide>
      </Swiper>

      {/* Features Section */}
      <Container
        className={`${styles.featuresSection} ${styles.homeContent} ${styles.homeSection}`}
      >
        <div data-aos="fade-up">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">
            We are dedicated to providing you with the best shopping experience
          </p>
        </div>

        <Row className="g-4">
          <Col lg={4} md={6}>
            <div className={`card ${styles.featureCard}`} data-aos="fade-up" data-aos-delay="100">
              <div className="card-body text-center">
                <div className={styles.featureIcon}>
                  <i className="fas fa-shipping-fast"></i>
                </div>
                <h5 className="card-title">Fast Delivery</h5>
                <p className="card-text">
                  Nationwide delivery, most areas within 24 hours
                </p>
              </div>
            </div>
          </Col>

          <Col lg={4} md={6}>
            <div className={`card ${styles.featureCard}`} data-aos="fade-up" data-aos-delay="200">
              <div className="card-body text-center">
                <div className={styles.featureIcon}>
                  <i className="fas fa-shield-alt"></i>
                </div>
                <h5 className="card-title">Quality Assurance</h5>
                <p className="card-text">
                  All products go through strict quality checks
                </p>
              </div>
            </div>
          </Col>

          <Col lg={4} md={6}>
            <div className={`card ${styles.featureCard}`} data-aos="fade-up" data-aos-delay="300">
              <div className="card-body text-center">
                <div className={styles.featureIcon}>
                  <i className="fas fa-headset"></i>
                </div>
                <h5 className="card-title">24/7 Support</h5>
                <p className="card-text">
                  Round-the-clock customer support for your questions
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* New Arrivals Section */}
      <NewArrivals />

      {/* Image Section */}
      <Container className={styles.imageSections}>
        <Row className="g-2">
          <Col lg={7} md={12} className={styles.positionRelative}>
            <img
              src="https://image.hm.com/assets/hm/bd/f2/bdf22462866cd8f3c5e676c4c7c4e02809181331.jpg?imwidth=396"
              alt="Large Banner"
              style={{ height: "700px" }}
            />
            <div className={styles.overlay}>Make-Up</div>
          </Col>

          <Col lg={5} md={12} className="d-flex flex-column gap-2">
            <div
              className={styles.positionRelative}
              style={{ height: "345px" }}
            >
              <img
                src="https://media.alshaya.com/adobe/assets/urn:aaid:aem:3002a015-b3e5-4495-8314-cd9789db22c5/as/EID-1e0e5fac16c378b61a24df3668dfd63c449b2534.jpg?width=450&height=675&preferwebp=true"
                alt="Small Banner 1"
              />
              <div className={styles.overlay}>Bags</div>
            </div>
            <div
              className={styles.positionRelative}
              style={{ height: "345px" }}
            >
              <img
                src="https://media.alshaya.com/adobe/assets/urn:aaid:aem:40fe3238-ee0a-46d2-a658-800d392233b3/as/EID-4d0ab7a17d19a613472dcd00d160fb478359167e.jpg?width=450&height=675&preferwebp=true"
                alt="Small Banner 2"
              />
              <div className={styles.overlay}>Accessories</div>
            </div>
          </Col>
        </Row>
      </Container>

      <CustomerReviews />

      {/* Newsletter Section */}
      <div className={styles.newsletterSection}>
        <Container
          className={`${styles.homeContent} ${styles.homeSection}`}
        >
          <div className={styles.newsletterContent}>
            <h2 className={styles.newsletterTitle}>
              STAY UPTO DATE ABOUT OUR LATEST OFFERS
            </h2>
            <div className={styles.newsletterForm}>
              <input
                type="email"
                placeholder="Enter your email address"
                className={styles.emailInput}
              />
              <button className={styles.subscribeButton}>
                Subscribe to Newsletter
              </button>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

/* ------------------- CustomerReviews ------------------- */
const CustomerReviews: React.FC = () => {
  const reviews = [
    { name: "Sarah M.", text: "I'm blown away by the quality and style...", stars: 5 },
    { name: "Alex K.", text: "Finding clothes that align with my style...", stars: 5 },
    { name: "James L.", text: "I've shopped with dozens of stores...", stars: 5 },
    { name: "Lena S.", text: "Great selection, fast shipping, support.", stars: 5 },
    { name: "Tom H.", text: "Amazing products, very happy!", stars: 5 },
  ];

  return (
    <Container
      className={`${styles.customerReviewsSection} ${styles.homeContent} ${styles.homeSection}`}
    >
      <h2 className={styles.reviewsTitle}>OUR HAPPY CUSTOMERS</h2>
      <Swiper
        modules={[FreeMode]}
        spaceBetween={30}
        slidesPerView={1}
        freeMode
        grabCursor
        breakpoints={{
          768: { slidesPerView: 2 },
          992: { slidesPerView: 3 },
          1200: { slidesPerView: 4 },
        }}
      >
        {reviews.map((review, i) => (
          <SwiperSlide key={i}>
            <div className={`card ${styles.reviewCard}`}>
              <div className="card-body">
                <div className={styles.stars}>{"★".repeat(review.stars)}</div>
                <p className={styles.reviewText}>{review.text}</p>
                <p className={styles.customerName}>{review.name}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </Container>
  );
};

export default Home;

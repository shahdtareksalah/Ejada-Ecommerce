import { Container, Row, Col } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import styles from "./Home.module.css";

const Home = () => {
  return (
    <div className={styles.homePage}>
      {/* Swiper Carousel Section */}
      <Swiper
       modules={[Autoplay, Pagination, Navigation, EffectFade]}
  autoplay={{ delay: 5000, disableOnInteraction: false }}
  loop={true}
  pagination={{ clickable: true }}
  navigation
  effect="fade"
  className={styles.heroSwiper}
      >
        <SwiperSlide>
          <img
            className="d-block w-100"
             src="https://images.pexels.com/photos/5632404/pexels-photo-5632404.jpeg?auto=compress&cs=tinysrgb&w=1600"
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
                        src="https://images.pexels.com/photos/6169664/pexels-photo-6169664.jpeg?auto=compress&cs=tinysrgb&w=1600"            alt="Second slide"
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
            src="https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1600"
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
      <Container className={styles.featuresSection}>
        <h2 className="section-title">Why Choose Us</h2>
        <p className="section-subtitle">
          We are dedicated to providing you with the best shopping experience
        </p>

        <Row className="g-4">
          <Col lg={4} md={6}>
            <div className={`card ${styles.featureCard}`}>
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
            <div className={`card ${styles.featureCard}`}>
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
            <div className={`card ${styles.featureCard}`}>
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
    </div>
  );
};

export default Home;

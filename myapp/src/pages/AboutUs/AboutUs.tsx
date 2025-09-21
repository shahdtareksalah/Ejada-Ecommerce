import { Container, Row, Col } from 'react-bootstrap';
import styles from './AboutUs.module.css';

const AboutUs = () => {
  return (
    <div className={styles.aboutPage}>
      <Container className="page-container">
        {/* Page Title Section */}
        <Row className="mb-5">
          <Col data-aos="fade-down">
            <h1 className="section-title">About Us</h1>
            <p className="section-subtitle">
              We are an e-commerce platform dedicated to providing customers with quality products and services.
            </p>
          </Col>
        </Row>

        {/* Main Content Section - Image and Text */}
        <Row className="align-items-center mb-5">
          <Col lg={6} md={12} className="mb-4 mb-lg-0" data-aos="fade-right" data-aos-duration="1000">
            <div className={styles.aboutImage}>
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Our Team"
                className="img-fluid"
              />
            </div>
          </Col>
          <Col lg={6} md={12} data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200">
            <div className={styles.aboutContent}>
              <h2 className={styles.contentTitle}>Our Mission</h2>
              <p className={styles.contentText}>
                We are committed to providing the highest quality products and services to customers worldwide. 
                Through continuous innovation and improvement, we strive to be your most trusted shopping partner. 
                Our team consists of experienced professionals who are passionate about creating value for our customers.
              </p>
              <p className={styles.contentText}>
                We believe that quality products and excellent service are the keys to success. 
                Therefore, we strictly control product quality, provide fast and reliable delivery services, 
                and ensure every customer enjoys a satisfying shopping experience.
              </p>
              <div className={styles.statsRow}>
                <div className={styles.statItem} data-aos="fade-up" data-aos-delay="100">
                  <h3 className={styles.statNumber}>10K+</h3>
                  <p className={styles.statLabel}>Happy Customers</p>
                </div>
                <div className={styles.statItem} data-aos="fade-up" data-aos-delay="200">
                  <h3 className={styles.statNumber}>50K+</h3>
                  <p className={styles.statLabel}>Products</p>
                </div>
                <div className={styles.statItem} data-aos="fade-up" data-aos-delay="300">
                  <h3 className={styles.statNumber}>99%</h3>
                  <p className={styles.statLabel}>Customer Satisfaction</p>
                </div>
              </div>
            </div>
          </Col>
        </Row>

        {/* Values Section */}
        <Row className="mb-5">
          <Col data-aos="fade-up">
            <h2 className="section-title">Our Values</h2>
          </Col>
        </Row>
        
        <Row className="g-4">
          <Col lg={4} md={6} data-aos="fade-up" data-aos-delay="100">
            <div className={`card ${styles.valueCard}`}>
              <div className="card-body text-center">
                <div className={styles.valueIcon}>
                  <i className="fas fa-heart"></i>
                </div>
                <h5 className="card-title">Customer First</h5>
                <p className="card-text">
                  We always put the needs of our customers first and strive to deliver a service experience beyond expectations.
                </p>
              </div>
            </div>
          </Col>
          
          <Col lg={4} md={6} data-aos="fade-up" data-aos-delay="200">
            <div className={`card ${styles.valueCard}`}>
              <div className="card-body text-center">
                <div className={styles.valueIcon}>
                  <i className="fas fa-star"></i>
                </div>
                <h5 className="card-title">Quality First</h5>
                <p className="card-text">
                  We strictly control product quality to ensure every item meets the highest standards.
                </p>
              </div>
            </div>
          </Col>
          
          <Col lg={4} md={6} data-aos="fade-up" data-aos-delay="300">
            <div className={`card ${styles.valueCard}`}>
              <div className="card-body text-center">
                <div className={styles.valueIcon}>
                  <i className="fas fa-lightbulb"></i>
                </div>
                <h5 className="card-title">Continuous Innovation</h5>
                <p className="card-text">
                  We continuously explore new technologies and methods to provide customers with a better shopping experience.
                </p>
              </div>
            </div>
          </Col>
        </Row>

        {/* Team Section */}
        <Row className="mt-5">
          <Col lg={6} md={12} className="mb-4 mb-lg-0" data-aos="fade-right" data-aos-duration="1000">
            <div className={styles.teamContent}>
              <h2 className={styles.contentTitle}>Our Team</h2>
              <p className={styles.contentText}>
                Our team is made up of professionals from diverse backgrounds, all passionate and creative. 
                We believe diversity brings better ideas and solutions.
              </p>
              <p className={styles.contentText}>
                From product development to customer service, our team members are committed to providing the best experience for customers. 
                We continuously learn and grow to meet the ever-changing market demands.
              </p>
              <button className="btn btn-primary" data-aos="zoom-in" data-aos-delay="300">
                Join Us
              </button>
            </div>
          </Col>
          <Col lg={6} md={12} data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200">
            <div className={styles.teamImage}>
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Our Team at Work"
                className="img-fluid"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AboutUs;

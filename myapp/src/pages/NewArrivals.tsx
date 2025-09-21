import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useAppSelector } from "@store/hooks"; // hook عشان تجيب البيانات من Redux
import styles from "./NewArrivals.module.css";

const NewArrivals = () => {
  const products = useAppSelector((state) => state.products.records);

  const initialCount = 4;
  const increment = 2;
  const [visibleCount, setVisibleCount] = useState(initialCount);

  const handleToggle = () => {
    if (visibleCount >= products.length) {
      setVisibleCount(initialCount);
    } else {
      setVisibleCount(Math.min(visibleCount + increment, products.length));
    }
  };

  const isShowLess = visibleCount >= products.length;

  return (
    <Container
      className={`${styles.newArrivalsSection} ${styles.homeContent} ${styles.homeSection}`}
    >
      <h2 className={styles.sectionTitle}>NEW ARRIVALS</h2>
      <Row className="g-4 justify-content-center">
        {products.slice(0, visibleCount).map((item) => (
          <Col key={item.id} xs={12} sm={6} md={4} lg={3}>
            <div className={styles.productCard}>
              <img src={item.img} alt={item.title} className="img-fluid" />
              <div className="text-center p-3">
                <div className={styles.rating}>
                  {"⭐".repeat(Math.floor(item.rating || 0))} {item.rating || 0}/5
                </div>
                <h5 className={styles.productTitle}>{item.title}</h5>
                <p className={styles.price}>
                  ${item.price}{" "}
                  {item.discount && (
                    <span className={styles.discount}>{item.discount}</span>
                  )}
                </p>
              </div>
            </div>
          </Col>
        ))}
      </Row>
      <div className="text-center mt-4">
        <button onClick={handleToggle} className={styles.viewAllBtn}>
          {isShowLess ? "Show Less" : "View All"}
        </button>
      </div>
    </Container>
  );
};

export default NewArrivals;

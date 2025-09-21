import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { Container, Row, Col } from "react-bootstrap";
import { actGetNewArrivals } from "@store/newArrivals/act";
import { addToCart } from "@store/cart/cartSlice";
import styles from "./NewArrivals.module.css";

const NewArrivals: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: newArrivals = [], loading } = useAppSelector(
    (state: any) => state.newArrivals ?? { items: [], loading: false }
  );

  const initialCount = 4;
  const increment = 2;
  const [visibleCount, setVisibleCount] = useState(initialCount);

  useEffect(() => {
    dispatch(actGetNewArrivals());
  }, [dispatch]);

  const handleToggle = () => {
    if (visibleCount >= newArrivals.length) {
      setVisibleCount(initialCount);
    } else {
      setVisibleCount(Math.min(visibleCount + increment, newArrivals.length));
    }
  };

  const handleAddToCart = (item: any) => {
    // ابعتي الكائن كامل مش الـ id بس
    dispatch(
      addToCart({
        id: item.id,
        title: item.title,
        price: item.price,
        img: item.img,
      })
    );
  };

  if (loading) {
    return (
      <Container className={styles.section}>
        <h2 className={styles.sectionTitle}>NEW ARRIVALS</h2>
        <p className="text-center text-muted">Loading...</p>
      </Container>
    );
  }

  if (!newArrivals.length) {
    return (
      <Container className={styles.section}>
        <h2 className={styles.sectionTitle}>NEW ARRIVALS</h2>
        <p className="text-center text-muted">No products available yet.</p>
      </Container>
    );
  }

  const isShowLess = visibleCount >= newArrivals.length;

  return (
    <Container className={styles.section}>
      <h2 className={styles.sectionTitle}>NEW ARRIVALS</h2>
      <Row className="g-4 justify-content-center">
        {newArrivals.slice(0, visibleCount).map((item) => (
          <Col key={item.id} xs={12} sm={6} md={4} lg={3}>
            <div className={styles.productCard} data-aos="fade-up" data-aos-delay={`${item.id * 100}`}>
              <img src={item.img} alt={item.title} className="img-fluid" />
              <div className="text-center p-3">
                <h5 className={styles.productTitle}>{item.title}</h5>
                <p className={styles.price}>${item.price}</p>

                {/* زرار Add to Cart */}
                <button
                  onClick={() => dispatch(addToCart(item))}
                  className={styles.addToCartBtn}
                >
                  Add to Cart
                </button>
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

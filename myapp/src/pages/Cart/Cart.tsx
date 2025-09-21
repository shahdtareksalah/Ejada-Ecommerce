import useCart from "@hooks/useCart";
import { Heading } from "@components/common";
import { Loading, LottieHandler } from "@components/feedback";
import { CartItemList, CartSubtotalPrice } from "@components/ecommerce";
import { Container } from "react-bootstrap";
import styles from './Cart.module.css';

const Cart = () => {
  const {
    loading,
    error,
    products,
    userAccessToken,
    placeOrderStatus,
    changeQuantityHandler,
    removeItemHandler,
  } = useCart();

  return (
    <div className={styles.cartPage}>
      <Container className="page-container">
        <Heading title="Shopping Cart" data-aos="fade-down" />
        <Loading status={loading} error={error} type="cart">
          {products.length ? (
            <>
              <div data-aos="fade-up">
                <CartItemList
                  products={products}
                  changeQuantityHandler={changeQuantityHandler}
                  removeItemHandler={removeItemHandler}
                />
              </div>
              <div data-aos="fade-up" data-aos-delay="200">
                <CartSubtotalPrice
                  products={products}
                  userAccessToken={userAccessToken}
                />
              </div>
            </>
          ) : placeOrderStatus === "succeeded" ? (
            <div data-aos="zoom-in">
              <LottieHandler
                message="Your order has been placed successfully!"
                type="success"
              />
            </div>
          ) : (
            <div data-aos="zoom-in">
              <LottieHandler message="Your cart is empty" type="empty" />
            </div>
          )}
        </Loading>
      </Container>
    </div>
  );
};

export default Cart;

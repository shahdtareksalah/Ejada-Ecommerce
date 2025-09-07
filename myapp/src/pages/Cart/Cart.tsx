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
        <Heading title="购物车" />
        <Loading status={loading} error={error} type="cart">
          {products.length ? (
            <>
              <CartItemList
                products={products}
                changeQuantityHandler={changeQuantityHandler}
                removeItemHandler={removeItemHandler}
              />
              <CartSubtotalPrice
                products={products}
                userAccessToken={userAccessToken}
              />
            </>
          ) : placeOrderStatus === "succeeded" ? (
            <LottieHandler
              message="订单提交成功！"
              type="success"
            />
          ) : (
            <LottieHandler message="购物车为空" type="empty" />
          )}
        </Loading>
      </Container>
    </div>
  );
};

export default Cart;
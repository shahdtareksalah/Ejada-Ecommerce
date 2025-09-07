import useProducts from "@hooks/useProducts";
import { GridList, Heading } from "@components/common";
import { Product } from "@components/ecommerce";
import { Loading } from "@components/feedback";
import { Container } from "react-bootstrap";
import type { TProduct } from "@types";
import styles from './Products.module.css';

const Products = () => {
  const { loading, error, productPrefix, productsFullInfo } = useProducts();

  return (
    <div className={styles.productsPage}>
      <Container className="page-container">
        <Heading title={`${productPrefix?.toUpperCase()} Products`} />
        <Loading status={loading} error={error} type="product">
          <GridList<TProduct>
            emptyMessage="No products available"
            records={productsFullInfo}
            renderItem={(record) => <Product {...record} />}
          />
        </Loading>
      </Container>
    </div>
  );
};

export default Products;

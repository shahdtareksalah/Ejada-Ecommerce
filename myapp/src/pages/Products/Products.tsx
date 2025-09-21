import useProducts from "@hooks/useProducts";
import { GridList, Heading } from "@components/common";
import { Product } from "@components/ecommerce";
import { Loading } from "@components/feedback";
import { Container, Form } from "react-bootstrap";
import { useMemo, useState } from "react";
import type { TProduct } from "@types";
import styles from './Products.module.css';

const Products = () => {
  const { loading, error, productPrefix, productsFullInfo } = useProducts();
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return productsFullInfo;
    return productsFullInfo.filter((p) => p.title.toLowerCase().includes(normalized));
  }, [productsFullInfo, query]);

  return (
    <div className={styles.productsPage}>
      <Container className="page-container">
        <Heading title={`${productPrefix?.toUpperCase()} Products`} />
        <Form className="mb-4">
         <Form.Control className={styles.searchInput}
  type="search"
  placeholder="Search by product name..."
  value={query}
  onChange={(e) => setQuery(e.target.value)}
/>

        </Form>
        <Loading status={loading} error={error} type="product">
          <GridList<TProduct>
            emptyMessage="No products available"
            records={filteredProducts}
            renderItem={(record) => <Product {...record} />}
          />
        </Loading>
      </Container>
    </div>
  );
};

export default Products;

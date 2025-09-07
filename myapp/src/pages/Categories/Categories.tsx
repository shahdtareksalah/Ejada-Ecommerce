import useCategories from "@hooks/useCategories";
import { Category } from "@components/ecommerce";
import { GridList, Heading } from "@components/common";
import { Loading } from "@components/feedback";
import { Container } from "react-bootstrap";
import type { TCategory } from "@types";
import styles from './Categories.module.css';

const Categories = () => {
  const { loading, error, records } = useCategories();

  return (
    <div className={styles.categoriesPage}>
      <Container className="page-container">
        <Heading title="Categories" />
        <Loading status={loading} error={error} type="category">
          <GridList<TCategory>
            emptyMessage="No categories available"
            records={records}
            renderItem={(record) => <Category {...record} />}
          />
        </Loading>
      </Container>
    </div>
  );
};

export default Categories;

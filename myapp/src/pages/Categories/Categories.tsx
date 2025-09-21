import useCategories from "@hooks/useCategories";
import { Category } from "@components/ecommerce";
import { Loading } from "@components/feedback";
import { Container } from "react-bootstrap";
import styles from './Categories.module.css';

const Categories = () => {
  const { loading, error, records } = useCategories();

  return (
    <div className={styles.categoriesPage}>
      <Container className="page-container">
        <h1 className={styles.sectionTitle} data-aos="fade-down">Categories</h1>
        <Loading status={loading} error={error} type="category">
          {records && records.length > 0 ? (
            <div className={styles.categoriesGrid} data-aos="fade-up">
              {records.map((record, index) => (
                <div key={record.id} data-aos="zoom-in" data-aos-delay={index * 100}>
                  <Category {...record} />
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '60px 0' }} data-aos="fade-up">
              <p style={{ fontSize: '18px', color: '#666' }}>No categories available</p>
            </div>
          )}
        </Loading>
      </Container>
    </div>
  );
};

export default Categories;

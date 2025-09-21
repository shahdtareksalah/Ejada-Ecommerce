import type { TCategory } from "@types";
import { Link } from "react-router-dom";
import styles from "./Category.module.css";

const Category = ({ title, img, prefix }: TCategory) => {
  const getCategoryInfo = (title: string) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('men') || lowerTitle.includes('man')) {
      return { subtitle: 'Clothing & Shoes', className: 'men' };
    } else if (lowerTitle.includes('women') || lowerTitle.includes('woman')) {
      return { subtitle: 'Clothing & Shoes', className: 'women' };
    } else if (lowerTitle.includes('kids') || lowerTitle.includes('kid')) {
      return { subtitle: 'Toys & Entertainment', className: 'kids' };
    } else if (lowerTitle.includes('baby')) {
      return { subtitle: 'Toys & Entertainment', className: 'baby' };
    } else if (lowerTitle.includes('sports') || lowerTitle.includes('sport')) {
      return { subtitle: 'Sports & Fitness', className: 'sports' };
    }
    return { subtitle: 'Category', className: 'men' };
  };

  const { subtitle, className } = getCategoryInfo(title);

  return (
    <div className={`${styles.category} ${styles[className]}`}>
      <Link to={`/categories/products/${prefix}`}>
        <div className={styles.categoryImg}>
          <img src={img} alt={title} />
        </div>
        <div className={styles.categoryInfo}>
          <div>
            <p className={styles.categorySubtitle}>{subtitle}</p>
            <h4 className={styles.categoryTitle}>{title.toUpperCase()}</h4>
          </div>
          <button className={styles.shopNowButton}>
            SHOP NOW
          </button>
        </div>
      </Link>
    </div>
  );
};

export default Category;

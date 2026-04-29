import { Link } from "react-router-dom";
import { categories } from "../data/categories";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard/ProductCard";
import styles from "./Collections.module.scss";

const Collections = () => {
  return (
    <div className={styles.page} data-testid="collections-page">
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.eyebrow}>Boutique</span>
          <h1 className={styles.title}>
            Toutes nos <em>collections</em>
          </h1>
          <p className={styles.subtitle}>
            Plus de 500 produits choisis avec soin pour célébrer la beauté
            afro&nbsp;: cheveux, peau, fragrance.
          </p>
        </div>
      </header>

      <section className={styles.categories}>
        <div className={styles.categoryGrid}>
          {categories.map((cat) => (
            <Link
              to={`/collections/${cat.slug}`}
              className={styles.catCard}
              key={cat.slug}
              data-testid={`collection-${cat.slug}`}
            >
              <div className={styles.catImg}>
                <img src={cat.image} alt={cat.name} />
              </div>
              <div className={styles.catBody}>
                <h3>{cat.name}</h3>
                <p>{cat.description}</p>
                <span className={styles.catCta}>Explorer →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.allProducts}>
        <div className={styles.allHead}>
          <h2>Tous les produits</h2>
          <span className={styles.count}>{products.length} produits</span>
        </div>
        <div className={styles.grid}>
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Collections;

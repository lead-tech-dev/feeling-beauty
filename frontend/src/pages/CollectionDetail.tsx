import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import ProductCard from "../components/ProductCard/ProductCard";
import { products } from "../data/products";
import { categories } from "../data/categories";
import { brands } from "../data/brands";
import styles from "./CollectionDetail.module.scss";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

const CollectionDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [sort, setSort] = useState<SortKey>("featured");
  const [activeBrand, setActiveBrand] = useState<string | "all">("all");

  const category = categories.find((c) => c.slug === slug);

  const baseProducts = useMemo(() => {
    if (!category) return products;
    return products.filter((p) => p.category === category.slug);
  }, [category]);

  const filtered = useMemo(() => {
    let list = [...baseProducts];
    if (activeBrand !== "all") {
      list = list.filter((p) => p.brand === activeBrand);
    }
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => Number(!!b.isBestSeller) - Number(!!a.isBestSeller));
    }
    return list;
  }, [baseProducts, activeBrand, sort]);

  // brands available within current category
  const brandsInCat = useMemo(() => {
    const slugs = new Set(baseProducts.map((p) => p.brand));
    return brands.filter((b) => slugs.has(b.slug));
  }, [baseProducts]);

  if (!category) {
    return (
      <div className={styles.notFound} data-testid="collection-not-found">
        <h1>Collection introuvable</h1>
        <Link to="/collections" className={styles.btn}>
          Retour à la boutique
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.page} data-testid={`collection-detail-${category.slug}`}>
      <header
        className={styles.banner}
        style={{ backgroundImage: `url(${category.image})` }}
      >
        <div className={styles.bannerOverlay} />
        <div className={styles.bannerInner}>
          <nav className={styles.breadcrumb}>
            <Link to="/">Accueil</Link>
            <span>/</span>
            <Link to="/collections">Boutique</Link>
            <span>/</span>
            <span aria-current="page">{category.name}</span>
          </nav>
          <h1 className={styles.title}>{category.name}</h1>
          <p className={styles.subtitle}>{category.description}</p>
        </div>
      </header>

      <div className={styles.toolbar}>
        <div className={styles.filters}>
          <button
            className={`${styles.chip} ${activeBrand === "all" ? styles.active : ""}`}
            onClick={() => setActiveBrand("all")}
            data-testid="filter-all"
          >
            Tout
          </button>
          {brandsInCat.map((b) => (
            <button
              key={b.slug}
              className={`${styles.chip} ${activeBrand === b.slug ? styles.active : ""}`}
              onClick={() => setActiveBrand(b.slug)}
              data-testid={`filter-brand-${b.slug}`}
            >
              {b.name}
            </button>
          ))}
        </div>

        <div className={styles.sort}>
          <label htmlFor="sort">Trier par</label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            data-testid="sort-select"
          >
            <option value="featured">À la une</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
            <option value="rating">Mieux notés</option>
          </select>
        </div>
      </div>

      <section className={styles.products}>
        <div className={styles.count}>{filtered.length} produits</div>
        <div className={styles.grid}>
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className={styles.empty}>
            <p>Aucun produit ne correspond à vos filtres.</p>
            <button
              className={styles.btn}
              onClick={() => setActiveBrand("all")}
            >
              Réinitialiser
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default CollectionDetail;

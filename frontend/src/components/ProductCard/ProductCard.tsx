import { Link } from "react-router-dom";
import { Star, ShoppingBag } from "lucide-react";
import { Product } from "../../types";
import { useCart } from "../../context/CartContext";
import { getBrandName } from "../../data/brands";
import styles from "./ProductCard.module.scss";

interface Props {
  product: Product;
  variant?: "default" | "compact";
}

const ProductCard = ({ product, variant = "default" }: Props) => {
  const { addItem } = useCart();
  const hasDiscount =
    product.comparePrice && product.comparePrice > product.price;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  };

  return (
    <article
      className={`${styles.card} ${variant === "compact" ? styles.compact : ""}`}
      data-testid={`product-card-${product.slug}`}
    >
      <Link
        to={`/products/${product.slug}`}
        className={styles.media}
        data-testid={`product-link-${product.slug}`}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80";
          }}
        />
        <div className={styles.badges}>
          {product.isNew && <span className={styles.badgeNew}>Nouveau</span>}
          {hasDiscount && (
            <span className={styles.badgeSale}>
              -
              {Math.round(
                ((product.comparePrice! - product.price) /
                  product.comparePrice!) *
                  100
              )}
              %
            </span>
          )}
          {product.isBestSeller && (
            <span className={styles.badgeBest}>Best</span>
          )}
        </div>
        <button
          className={styles.quickAdd}
          onClick={handleAdd}
          data-testid={`quick-add-${product.slug}`}
          aria-label={`Ajouter ${product.name} au panier`}
        >
          <ShoppingBag size={16} />
          <span>Ajouter au panier</span>
        </button>
      </Link>

      <div className={styles.body}>
        <span className={styles.brand} data-testid={`brand-${product.slug}`}>
          {getBrandName(product.brand)}
        </span>
        <h3 className={styles.title}>
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>

        <div className={styles.rating} aria-label={`${product.rating} étoiles`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={13}
              fill={i < Math.round(product.rating) ? "currentColor" : "none"}
              stroke="currentColor"
            />
          ))}
          <span className={styles.reviewCount}>({product.reviewCount})</span>
        </div>

        <div className={styles.priceRow}>
          <span className={styles.price}>
            {product.currency}
            {product.price.toFixed(2)}
          </span>
          {hasDiscount && (
            <span className={styles.compare}>
              {product.currency}
              {product.comparePrice!.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;

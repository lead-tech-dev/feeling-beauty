import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Truck, ShieldCheck, Leaf, Plus, Minus, Heart } from "lucide-react";
import { getProductBySlug, products } from "../data/products";
import { getBrandName } from "../data/brands";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard/ProductCard";
import styles from "./ProductDetail.module.scss";

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || "");
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"description" | "ingredients" | "reviews">(
    "description"
  );

  if (!product) {
    return (
      <div className={styles.notFound}>
        <h1>Produit introuvable</h1>
        <Link to="/collections" className={styles.btn}>
          Retour à la boutique
        </Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);
  const hasDiscount =
    product.comparePrice && product.comparePrice > product.price;

  return (
    <div className={styles.page} data-testid={`product-detail-${product.slug}`}>
      <nav className={styles.breadcrumb}>
        <Link to="/">Accueil</Link>
        <span>/</span>
        <Link to="/collections">Boutique</Link>
        <span>/</span>
        <Link to={`/collections/${product.category}`}>
          {product.category.replace(/-/g, " ")}
        </Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className={styles.layout}>
        <div className={styles.gallery}>
          <div className={styles.mainImg}>
            <img src={product.image} alt={product.name} />
            {product.isBestSeller && (
              <span className={styles.bestBadge}>Best-Seller</span>
            )}
          </div>
        </div>

        <div className={styles.info}>
          <span className={styles.brand} data-testid="detail-brand">
            {getBrandName(product.brand)}
          </span>
          <h1 className={styles.title}>{product.name}</h1>

          <div className={styles.rating}>
            <span className={styles.stars}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < Math.round(product.rating) ? "currentColor" : "none"}
                  stroke="currentColor"
                />
              ))}
            </span>
            <span className={styles.reviewLink}>
              {product.rating} · {product.reviewCount} avis
            </span>
          </div>

          <div className={styles.priceRow}>
            <span className={styles.price}>
              {product.currency}
              {product.price.toFixed(2)}
            </span>
            {hasDiscount && (
              <>
                <span className={styles.compare}>
                  {product.currency}
                  {product.comparePrice!.toFixed(2)}
                </span>
                <span className={styles.discount}>
                  -
                  {Math.round(
                    ((product.comparePrice! - product.price) /
                      product.comparePrice!) *
                      100
                  )}
                  %
                </span>
              </>
            )}
          </div>

          <p className={styles.shortDesc}>{product.description}</p>

          <div className={styles.actionRow}>
            <div className={styles.qty}>
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Diminuer"
                data-testid="detail-qty-minus"
              >
                <Minus size={16} />
              </button>
              <span data-testid="detail-qty">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                aria-label="Augmenter"
                data-testid="detail-qty-plus"
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              className={styles.addBtn}
              onClick={() => addItem(product, qty)}
              data-testid="detail-add-cart"
            >
              Ajouter au panier
            </button>
            <button
              className={styles.wishlist}
              aria-label="Ajouter aux favoris"
              data-testid="detail-wishlist"
            >
              <Heart size={18} />
            </button>
          </div>

          <ul className={styles.benefits}>
            <li>
              <Truck size={18} /> Livraison soignée &amp; rapide
            </li>
            <li>
              <ShieldCheck size={18} /> Paiement 100% sécurisé
            </li>
            <li>
              <Leaf size={18} /> Sélection naturelle &amp; éthique
            </li>
          </ul>

          <div className={styles.tabs}>
            <div className={styles.tabHead}>
              <button
                className={tab === "description" ? styles.active : ""}
                onClick={() => setTab("description")}
                data-testid="tab-description"
              >
                Description
              </button>
              <button
                className={tab === "ingredients" ? styles.active : ""}
                onClick={() => setTab("ingredients")}
                data-testid="tab-ingredients"
              >
                Bénéfices
              </button>
              <button
                className={tab === "reviews" ? styles.active : ""}
                onClick={() => setTab("reviews")}
                data-testid="tab-reviews"
              >
                Avis ({product.reviewCount})
              </button>
            </div>
            <div className={styles.tabBody}>
              {tab === "description" && <p>{product.description}</p>}
              {tab === "ingredients" && (
                <ul className={styles.featList}>
                  {(product.features || [
                    "Sélectionné par notre équipe",
                    "Adapté aux cheveux et peaux afro",
                    "Issu de marques iconiques",
                  ]).map((f, i) => (
                    <li key={i}>— {f}</li>
                  ))}
                </ul>
              )}
              {tab === "reviews" && (
                <div className={styles.reviews}>
                  <div className={styles.reviewSummary}>
                    <span className={styles.bigRating}>
                      {product.rating.toFixed(1)}
                    </span>
                    <div>
                      <div className={styles.stars}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            fill={i < Math.round(product.rating) ? "currentColor" : "none"}
                            stroke="currentColor"
                          />
                        ))}
                      </div>
                      <span>Basé sur {product.reviewCount} avis vérifiés</span>
                    </div>
                  </div>
                  <p className={styles.reviewSample}>
                    « Un produit que j'utilise tous les jours, ma routine ne
                    s'en passe plus. » — Aïcha M.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className={styles.related}>
          <h2>Vous aimerez aussi</h2>
          <div className={styles.relatedGrid}>
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;

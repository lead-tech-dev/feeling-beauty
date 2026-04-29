import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "../ProductCard/ProductCard";
import { Product } from "../../types";
import styles from "./ProductCarousel.module.scss";

interface Props {
  title: string;
  eyebrow?: string;
  products: Product[];
  ctaLabel?: string;
  ctaTo?: string;
  testId?: string;
}

const ProductCarousel = ({
  title,
  eyebrow,
  products,
  ctaLabel,
  ctaTo,
  testId,
}: Props) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (delta: number) => {
    trackRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section
      className={styles.section}
      data-testid={testId || "product-carousel"}
    >
      <div className={styles.head}>
        <div>
          {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
          <h2 className={styles.title}>{title}</h2>
        </div>
        <div className={styles.headRight}>
          {ctaTo && (
            <Link to={ctaTo} className={styles.cta}>
              {ctaLabel || "Tout voir"} →
            </Link>
          )}
          <div className={styles.controls}>
            <button
              className={styles.ctrl}
              onClick={() => scrollBy(-360)}
              aria-label="Précédent"
              data-testid="carousel-prev"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              className={styles.ctrl}
              onClick={() => scrollBy(360)}
              aria-label="Suivant"
              data-testid="carousel-next"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className={styles.track} ref={trackRef}>
        {products.map((p) => (
          <div className={styles.slide} key={p.id}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductCarousel;

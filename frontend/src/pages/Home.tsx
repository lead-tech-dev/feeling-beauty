import Hero from "../components/Hero/Hero";
import Marquee from "../components/Marquee/Marquee";
import CategoryGrid from "../components/CategoryGrid/CategoryGrid";
import BrandShowcase from "../components/BrandShowcase/BrandShowcase";
import ProcessSection from "../components/ProcessSection/ProcessSection";
import ProductCarousel from "../components/ProductCarousel/ProductCarousel";
import { products, getBestSellers } from "../data/products";
import styles from "./Home.module.scss";

const Home = () => {
  const bestSellers = getBestSellers();
  const perfumes = products.filter((p) => p.category === "parfums-dubai");
  const newArrivals = products.filter((p) => p.isNew || p.id === "p22" || p.id === "p15");

  return (
    <div className={styles.home} data-testid="home-page">
      <Hero />
      <Marquee />

      <ProductCarousel
        eyebrow="Meilleures ventes"
        title="Les coups de cœur de la communauté"
        products={bestSellers}
        ctaLabel="Voir les meilleures ventes"
        ctaTo="/collections"
        testId="bestsellers-carousel"
      />

      <CategoryGrid />

      <section className={styles.editorial}>
        <div className={styles.editorialInner}>
          <div className={styles.editorialMedia}>
            <img
              src="https://images.unsplash.com/photo-1543586309-e20335232896?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400"
              alt="Soin capillaire afro"
            />
          </div>
          <div className={styles.editorialContent}>
            <span className={styles.editorialEyebrow}>Notre engagement</span>
            <h2 className={styles.editorialTitle}>
              Une collection de soins <em>naturels</em> pour la peau et les
              cheveux
            </h2>
            <p>
              500+ produits soigneusement sélectionnés auprès des plus grandes
              marques. Notre mission&nbsp;: rendre accessible la beauté afro et
              métissée à travers des soins efficaces, des fragrances rares, et
              une expérience pensée pour vous.
            </p>
            <a
              href="/collections"
              className={styles.editorialCta}
              data-testid="editorial-cta"
            >
              Achetez maintenant →
            </a>
          </div>
        </div>
      </section>

      <ProductCarousel
        eyebrow="Parfums d'Orient"
        title="Senteurs précieuses, sillage envoûtant"
        products={perfumes}
        ctaLabel="Voir les parfums"
        ctaTo="/collections/parfums-dubai"
        testId="perfumes-carousel"
      />

      <ProcessSection />

      <ProductCarousel
        eyebrow="Nouveautés"
        title="Fraîchement arrivés"
        products={newArrivals}
        ctaLabel="Toute la boutique"
        ctaTo="/collections"
        testId="new-arrivals-carousel"
      />

      <BrandShowcase />
    </div>
  );
};

export default Home;

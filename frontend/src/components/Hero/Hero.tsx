import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import styles from "./Hero.module.scss";

const Hero = () => {
  return (
    <section className={styles.hero} data-testid="home-hero">
      <div className={styles.grid}>
        <div className={styles.content}>
          <span className={styles.eyebrow} data-testid="hero-eyebrow">
            Beauté Afro · Édition Hiver
          </span>
          <h1 className={styles.title}>
            Votre style.
            <br />
            <em>Votre beauté.</em>
            <br />
            Sublimée.
          </h1>
          <p className={styles.subtitle}>
            Une sélection rigoureuse de soins capillaires, soins de la peau et
            fragrances orientales — pour célébrer la richesse de la beauté afro
            au quotidien.
          </p>

          <div className={styles.actions}>
            <Link
              to="/collections"
              className={styles.primary}
              data-testid="hero-cta-primary"
            >
              Découvrir la boutique
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/about"
              className={styles.secondary}
              data-testid="hero-cta-secondary"
            >
              Notre histoire
            </Link>
          </div>

          <div className={styles.trust} data-testid="hero-trust">
            <div className={styles.stars}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <div>
              <strong>Excellent</strong>
              <span> · 1 200+ avis vérifiés sur Trustpilot</span>
            </div>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.imgWrap}>
            <img
              src="https://static.prod-images.emergentagent.com/jobs/6f8cc35b-a98d-40aa-aa7f-709ca44c3118/images/de8074576a97cc0df338638197541401cc8754782f091f74907b04d36ca50d89.png"
              alt="Femme noire avec un afro naturel rayonnant"
              loading="eager"
            />
            <div className={styles.tagPrimary} aria-hidden>
              <span>500+</span>
              <small>Produits sélectionnés</small>
            </div>
            <div className={styles.tagSecondary} aria-hidden>
              <span>30+</span>
              <small>Marques iconiques</small>
            </div>
          </div>
          <div className={styles.bgShape} aria-hidden />
        </div>
      </div>
    </section>
  );
};

export default Hero;

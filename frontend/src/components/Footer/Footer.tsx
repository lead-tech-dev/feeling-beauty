import { Link } from "react-router-dom";
import {
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import styles from "./Footer.module.scss";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer} data-testid="site-footer">
      <div className={styles.cta}>
        <div className={styles.ctaInner}>
          <div className={styles.ctaText}>
            <span className={styles.eyebrow}>Newsletter</span>
            <h2 className={styles.ctaTitle}>
              Inscrivez-vous &amp; recevez <em>-5%</em> sur votre 1<sup>ère</sup>{" "}
              commande
            </h2>
            <p className={styles.ctaSub}>
              Conseils beauté, nouveautés produits, offres exclusives — droit
              dans votre boîte mail.
            </p>
          </div>
          <form
            className={styles.ctaForm}
            onSubmit={(e) => e.preventDefault()}
            data-testid="newsletter-form"
          >
            <input
              type="email"
              placeholder="Votre adresse email"
              required
              className={styles.input}
              data-testid="newsletter-input"
            />
            <button
              type="submit"
              className={styles.submit}
              data-testid="newsletter-submit"
            >
              S'abonner
            </button>
          </form>
        </div>
      </div>

      <div className={styles.main}>
        <div className={styles.col}>
          <Link to="/" className={styles.brand}>
            <span className={styles.brandMark}>F</span>
            <span>Feeling Beauty</span>
          </Link>
          <p className={styles.tagline}>
            Le site dédié à votre beauté afro. Soins capillaires, soins de la
            peau et fragrances d'exception, sélectionnés avec amour.
          </p>
          <div className={styles.socials}>
            <a
              href="#"
              aria-label="Instagram"
              data-testid="social-instagram"
              className={styles.social}
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              data-testid="social-facebook"
              className={styles.social}
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              data-testid="social-twitter"
              className={styles.social}
            >
              <Twitter size={18} />
            </a>
            <a
              href="#"
              aria-label="Youtube"
              data-testid="social-youtube"
              className={styles.social}
            >
              <Youtube size={18} />
            </a>
          </div>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Boutique</h4>
          <ul className={styles.list}>
            <li>
              <Link to="/collections/soins-capillaires">Soins capillaires</Link>
            </li>
            <li>
              <Link to="/collections/soins-de-la-peau">Soins de la peau</Link>
            </li>
            <li>
              <Link to="/collections/parfums-dubai">Parfums d'Orient</Link>
            </li>
            <li>
              <Link to="/collections/huile-pour-cheveux-et-peau">
                Huiles &amp; beurres
              </Link>
            </li>
            <li>
              <Link to="/brands">Toutes les marques</Link>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>À propos</h4>
          <ul className={styles.list}>
            <li>
              <Link to="/about">Notre histoire</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <a href="#">Livraison &amp; retours</a>
            </li>
            <li>
              <a href="#">Mentions légales</a>
            </li>
            <li>
              <a href="#">CGV</a>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Service Client</h4>
          <ul className={styles.list}>
            <li>
              <a href="mailto:hello@feelingbeauty.com">
                <Mail size={14} /> hello@feelingbeauty.com
              </a>
            </li>
            <li>
              <a href="tel:+33000000000">
                <Phone size={14} /> +33 0 00 00 00 00
              </a>
            </li>
            <li>
              <span>
                <MapPin size={14} /> Paris &middot; Livraison Europe &amp;
                International
              </span>
            </li>
          </ul>
          <div className={styles.payments}>
            <span>VISA</span>
            <span>MC</span>
            <span>AMEX</span>
            <span>PAYPAL</span>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© {year} Feeling Beauty. Tous droits réservés.</p>
        <p className={styles.madeWith}>
          Conçu avec amour pour la beauté afro&nbsp;&middot;&nbsp;Cheveux,
          peau, parfum
        </p>
      </div>
    </footer>
  );
};

export default Footer;

import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Search, ShoppingBag, User, Menu, X, Heart } from "lucide-react";
import { useCart } from "../../context/CartContext";
import styles from "./Header.module.scss";

const Header = () => {
  const { totalItems, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { to: "/", label: "Accueil" },
    { to: "/collections", label: "Boutique" },
    { to: "/collections/soins-capillaires", label: "Cheveux" },
    { to: "/collections/soins-de-la-peau", label: "Peau" },
    { to: "/collections/parfums-dubai", label: "Parfums" },
    { to: "/brands", label: "Marques" },
    { to: "/about", label: "Notre Histoire" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <>
      <div className={styles.announcement} data-testid="header-announcement">
        Livraison offerte dès 80&nbsp;$ &middot; Inscrivez-vous et obtenez
        &nbsp;-5%&nbsp; sur votre première commande
      </div>
      <header
        className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
        data-testid="site-header"
      >
        <div className={styles.inner}>
          <button
            className={styles.menuToggle}
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu"
            data-testid="open-mobile-menu"
          >
            <Menu size={22} />
          </button>

          <Link to="/" className={styles.logo} data-testid="header-logo">
            <span className={styles.logoMark}>F</span>
            <span className={styles.logoText}>Feeling Beauty</span>
          </Link>

          <nav className={styles.nav} aria-label="Principal">
            {navItems.map((it) => (
              <NavLink
                key={it.to}
                to={it.to}
                end={it.to === "/"}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.active : ""}`
                }
                data-testid={`nav-link-${it.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {it.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.actions}>
            <button
              className={styles.iconBtn}
              aria-label="Rechercher"
              data-testid="search-btn"
            >
              <Search size={20} />
            </button>
            <button
              className={styles.iconBtn}
              aria-label="Compte"
              data-testid="account-btn"
            >
              <User size={20} />
            </button>
            <button
              className={styles.iconBtn}
              aria-label="Favoris"
              data-testid="wishlist-btn"
            >
              <Heart size={20} />
            </button>
            <button
              className={styles.cartBtn}
              onClick={openCart}
              aria-label={`Panier, ${totalItems} articles`}
              data-testid="open-cart-btn"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className={styles.cartBadge} data-testid="cart-count">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile sidebar */}
      <div
        className={`${styles.mobileMenu} ${mobileOpen ? styles.open : ""}`}
        data-testid="mobile-menu"
      >
        <div className={styles.mobileHeader}>
          <span className={styles.mobileTitle}>Menu</span>
          <button
            className={styles.iconBtn}
            onClick={() => setMobileOpen(false)}
            aria-label="Fermer le menu"
            data-testid="close-mobile-menu"
          >
            <X size={22} />
          </button>
        </div>
        <nav className={styles.mobileNav}>
          {navItems.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              end={it.to === "/"}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `${styles.mobileLink} ${isActive ? styles.active : ""}`
              }
              data-testid={`mobile-link-${it.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {it.label}
            </NavLink>
          ))}
        </nav>
      </div>
      {mobileOpen && (
        <div
          className={styles.backdrop}
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />
      )}
    </>
  );
};

export default Header;

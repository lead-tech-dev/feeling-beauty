import styles from "./Marquee.module.scss";

const items = [
  "Cheveux Afro",
  "Soins Naturels",
  "Parfums d'Orient",
  "Beauté Métisse",
  "Sélection Premium",
  "Livraison Mondiale",
  "★",
];

const Marquee = () => {
  const all = [...items, ...items, ...items];
  return (
    <div className={styles.marquee} data-testid="hero-marquee" aria-hidden>
      <div className={styles.track}>
        {all.map((it, i) => (
          <span key={i} className={styles.item}>
            {it === "★" ? <span className={styles.star}>✦</span> : it}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;

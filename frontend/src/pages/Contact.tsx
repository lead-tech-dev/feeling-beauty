import { useState } from "react";
import { Mail, Phone, MessageCircle, MapPin, Send } from "lucide-react";
import styles from "./Contact.module.scss";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className={styles.page} data-testid="contact-page">
      <header className={styles.header}>
        <span className={styles.eyebrow}>Nous contacter</span>
        <h1 className={styles.title}>
          On <em>discute</em> ?
        </h1>
        <p className={styles.subtitle}>
          Une question, un conseil de routine, un partenariat&nbsp;? Notre
          équipe vous répond rapidement, avec attention.
        </p>
      </header>

      <div className={styles.layout}>
        <div className={styles.formCol}>
          <form
            className={styles.form}
            onSubmit={handleSubmit}
            data-testid="contact-form"
          >
            <div className={styles.row}>
              <label className={styles.field}>
                <span>Nom</span>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  data-testid="contact-name-input"
                />
              </label>
              <label className={styles.field}>
                <span>Email</span>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  data-testid="contact-email-input"
                />
              </label>
            </div>
            <label className={styles.field}>
              <span>Sujet</span>
              <select
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                required
                data-testid="contact-subject-select"
              >
                <option value="">Choisir un sujet</option>
                <option value="conseil">Conseil produit</option>
                <option value="commande">Suivi de commande</option>
                <option value="retour">Retour / remboursement</option>
                <option value="partenariat">Partenariat / Presse</option>
                <option value="autre">Autre</option>
              </select>
            </label>
            <label className={styles.field}>
              <span>Message</span>
              <textarea
                rows={6}
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                data-testid="contact-message-input"
              />
            </label>
            <button
              type="submit"
              className={styles.submit}
              data-testid="contact-submit"
            >
              {submitted ? "Message envoyé !" : "Envoyer"}
              <Send size={16} />
            </button>
            {submitted && (
              <span className={styles.success} data-testid="contact-success">
                Merci, nous revenons vers vous très vite.
              </span>
            )}
          </form>
        </div>

        <aside className={styles.sideCol}>
          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>
              <Mail size={20} />
            </div>
            <h3>Email</h3>
            <a href="mailto:hello@feelingbeauty.com">hello@feelingbeauty.com</a>
            <p>Réponse sous 24h ouvrées</p>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>
              <Phone size={20} />
            </div>
            <h3>Téléphone</h3>
            <a href="tel:+33148203886">01 48 20 38 86</a>
            <p>Lun–Sam · 10h–20h</p>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>
              <MessageCircle size={20} />
            </div>
            <h3>WhatsApp</h3>
            <a
              href="https://wa.me/33148203886"
              target="_blank"
              rel="noopener noreferrer"
            >
              Discuter avec un conseiller
            </a>
            <p>Réponse rapide en journée</p>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>
              <MapPin size={20} />
            </div>
            <h3>Boutique</h3>
            <a
              href="https://www.google.com/maps/search/?api=1&query=18+Rue+de+la+R%C3%A9publique%2C+93200+Saint-Denis"
              target="_blank"
              rel="noopener noreferrer"
            >
              18 Rue de la République, 93200 Saint-Denis
            </a>
            <p>Ouvert · Ferme à 20h · Plus Code W9P4+FJ</p>
          </div>
        </aside>
      </div>

      <section className={styles.mapSection} data-testid="contact-map">
        <div className={styles.mapHeader}>
          <span className={styles.eyebrow}>Notre boutique</span>
          <h2 className={styles.mapTitle}>
            Venez nous rendre <em>visite</em>
          </h2>
          <p>
            18 Rue de la République, 93200 Saint-Denis · Ouvert aujourd'hui,
            ferme à 20h.
          </p>
        </div>
        <div className={styles.mapWrap}>
          <iframe
            title="Feeling Beauty - Saint-Denis"
            src="https://www.google.com/maps?q=18+Rue+de+la+R%C3%A9publique%2C+93200+Saint-Denis&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </div>
  );
};

export default Contact;

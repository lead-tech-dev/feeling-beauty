import { Brand } from "../types";

export const getBrandName = (slug: string): string => {
  const b = brands.find((x) => x.slug === slug);
  if (b) return b.name;
  return slug
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(" ");
};

export const brands: Brand[] = [
  { slug: "aunt-jackies", name: "Aunt Jackie's", origin: "USA" },
  { slug: "cantu", name: "Cantu", origin: "USA" },
  { slug: "creme-of-nature", name: "Crème of Nature", origin: "USA" },
  { slug: "palmers", name: "Palmer's", origin: "USA" },
  { slug: "camille-rose", name: "Camille Rose", origin: "USA" },
  { slug: "shea-moisture", name: "Shea Moisture", origin: "USA" },
  { slug: "mielle", name: "Mielle Organics", origin: "USA" },
  { slug: "activilong", name: "Activilong", origin: "France" },
  { slug: "as-i-am", name: "As I Am", origin: "USA" },
  { slug: "les-secrets-de-loly", name: "Les Secrets de Loly", origin: "France" },
  { slug: "ard-al-zaafaran", name: "Ard Al Zaafaran", origin: "Émirats" },
  { slug: "ajmal", name: "Ajmal", origin: "Émirats" },
  { slug: "gris-montaigne", name: "Gris Montaigne Paris", origin: "France" },
  { slug: "paris-corner", name: "Paris Corner", origin: "Émirats" },
  { slug: "asantee", name: "Asantee", origin: "Thaïlande" },
  { slug: "bettys", name: "Betty's", origin: "Afrique du Sud" },
  { slug: "clere", name: "Clere", origin: "Afrique du Sud" },
  { slug: "mixa", name: "Mixa", origin: "France" },
];

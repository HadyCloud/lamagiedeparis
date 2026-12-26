import carte from "../../content/carte.json";
import type { Category, Item, Menu, Text } from "./carte-schema";

const menu = carte as Menu;

/** What the pages show: no sold-out dish, and no category without dishes. */
export const CATEGORIES: Category[] = menu.categories
  .map((c) => ({ ...c, items: c.items.filter((i) => !i.hidden) }))
  .filter((c) => c.items.length > 0);

export const dishById = (id: string) => CATEGORIES.flatMap((c) => c.items).find((i) => i.id === id);

/** The text in this language, or undefined when its translation is missing or out of date. */
export function translation(text: Text, lang: string): string | undefined {
  const value = lang === "fr" || lang === "en" || lang === "es" ? text[lang] : undefined;
  return text.stale?.includes(lang) ? undefined : value;
}

export const menuText = (text: Text, lang: string) => translation(text, lang) ?? text.fr;

/** 1490 → "14,90 €". */
export const formatPrice = (cents: number) => `${(cents / 100).toFixed(2).replace(".", ",")} €`;

/** "14,90 €", or "2p 13,90 € · 3p 15,50 €". */
export const pricesText = ({ prices }: Item, lang: string) =>
  prices
    .map(({ label, amount }) => (label ? `${menuText(label, lang)} ` : "") + formatPrice(amount))
    .join(" · ");

const photos = import.meta.glob<string>("../assets/{brioche,pancakes,cat}-*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

/** Photos sent from Locabey Editor are in public/carte-photos. */
export const isSent = (path: string) => path.startsWith("public/");

/** Address of a photo of content/carte.json: one sent from Locabey Editor, or one of ours. */
export const photoUrl = (path: string) =>
  isSent(path) ? path.slice("public".length) : photos[path.replace(/^src/, "..")];

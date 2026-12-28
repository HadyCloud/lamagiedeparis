import { existsSync, readFileSync } from "node:fs";
import { z } from "zod";
import { ALLERGEN_KEYS } from "./allergens";

/**
 * Format of content/carte.json, the menu. The restaurateur edits it in Locabey Editor (repo
 * HadyCloud/locabey-editor, which owns the format): each publication there is a commit here.
 * Used by vite.config.ts only: pages import its types, nothing of this file goes to the browser.
 */

const text = z.object({
  fr: z.string().min(1),
  en: z.string().min(1).optional(),
  es: z.string().min(1).optional(),
  /** Languages whose translation is the one of a former French text: the French is shown instead. */
  stale: z.array(z.string()).optional(),
});

/** In cents. */
const amount = z.number().int().positive();

/** One sent from Locabey Editor, or one of ours: the names photoUrl() of carte.ts looks for. */
const photo = z
  .string()
  .regex(/^(public\/|src\/assets\/(brioche|pancakes|cat)-[^/]+\.webp$)/)
  .refine((path) => existsSync(path), "no such file");

const item = z.object({
  id: z.string().min(1),
  name: text,
  description: text.optional(),
  /** One price, or several ones with a label: "2p", "3p". */
  prices: z.array(z.object({ label: text.optional(), amount })),
  addons: z.array(z.object({ name: text, amount })).optional(),
  /** All but "signature" are the filters of the menu. */
  tags: z.array(z.enum(["signature", "vegetarian", "glutenFree", "lactoseFree"])).optional(),
  allergens: z.array(z.enum(ALLERGEN_KEYS)).optional(),
  photo: z.object({ small: photo, large: photo }).optional(),
  /** Sold out: not shown. */
  hidden: z.boolean().optional(),
  /** Also on the home page: the restaurateur can neither hide nor delete it. */
  featured: z.boolean().optional(),
});

const category = z.object({
  id: z.string().min(1),
  name: text,
  /** A sentence that holds for all its dishes: the extras they have in common. */
  note: text.optional(),
  /** false: its dishes have no photo. */
  photos: z.boolean().optional(),
  /** The usual prices of a dish. */
  priceLabels: z.array(text).optional(),
  site: z.object({ layout: z.enum(["food", "drink"]), photo }),
  items: z.array(item),
});

const menu = z
  .object({ version: z.literal(1), categories: z.array(category).min(1) })
  .superRefine(({ categories }, ctx) => {
    const items = categories.flatMap((c) => c.items);
    const ids = items.map((i) => i.id);
    const twice = ids.find((id, i) => ids.indexOf(id) !== i);
    if (twice) ctx.addIssue({ code: "custom", message: `two dishes have the id "${twice}"` });
    for (const id of HOME_DISHES) {
      if (!items.some((i) => i.id === id && !i.hidden))
        ctx.addIssue({ code: "custom", message: `the home page shows the dish "${id}"` });
    }
  });

/** The three dishes of the home page (src/routes/index.tsx). */
const HOME_DISHES = ["brioche-fromage-tresse", "pancakes-dubai", "brioche-poulet"];

export type Text = z.infer<typeof text>;
export type Item = z.infer<typeof item>;
export type Category = z.infer<typeof category>;
export type Menu = z.infer<typeof menu>;

/** Throws when the file is not valid. */
export const checkCarte = () => menu.parse(JSON.parse(readFileSync("content/carte.json", "utf8")));

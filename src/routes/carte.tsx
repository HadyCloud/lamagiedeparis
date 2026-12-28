import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Ornament, SectionHead, useReveal, Arch, BUSINESS } from "@/components/brand";
import { SITE_URL } from "@/lib/site";
import { AllergenLegend, DishAllergens } from "@/components/allergens";
import { MenuText } from "@/components/menu-text";
import { CATEGORIES, formatPrice, menuText, photoUrl, pricesText } from "@/lib/carte";
import type { Item } from "@/lib/carte-schema";

export const Route = createFileRoute("/carte")({
  validateSearch: (search: Record<string, unknown>): { cat?: string } => ({
    cat: typeof search.cat === "string" ? search.cat : undefined,
  }),
  head: () => ({
    meta: [
      { title: "La Carte, La Magie de Paris" },
      { name: "description", content: "Brioches toastées, pancakes salés et sucrés, douceurs maison et café de spécialité. Chaque plat est composé sur place, avec des produits choisis chaque matin." },
      { property: "og:title", content: "La Carte, La Magie de Paris" },
      { property: "og:description", content: "La carte complète du salon, entre héritage syrien et tradition parisienne." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/carte` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/carte` }],
  }),
  component: CartePage,
});

const ROMAN = ["I.", "II.", "III.", "IV.", "V.", "VI.", "VII.", "VIII.", "IX.", "X."];

const FILTERS = ["glutenFree", "vegetarian", "lactoseFree"] as const;

function CartePage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { cat } = Route.useSearch();
  const initial = CATEGORIES.some((c) => c.id === cat) ? (cat as string) : CATEGORIES[0].id;
  const [active, setActive] = useState<string>(initial);
  const [filters, setFilters] = useState({ glutenFree: false, vegetarian: false, lactoseFree: false });
  const current = CATEGORIES.find((c) => c.id === active)!;
  const roman = ROMAN[CATEGORIES.indexOf(current)];
  const dishes = current.items.filter((d) => FILTERS.every((f) => !filters[f] || d.tags?.includes(f)));
  const anyFilterActive = filters.glutenFree || filters.vegetarian || filters.lactoseFree;
  const ref = useReveal();

  return (
    <div ref={ref} className="bg-damask">
      {/* Header */}
      <section className="pt-20 pb-16 px-5 sm:px-8 text-center hairline-b">
        <SectionHead
          eyebrow={t("carte.header.eyebrow")}
          title={<>{t("carte.header.titlePre")}<em>{t("carte.header.titleEm")}</em>{t("carte.header.titlePost")}</>}
        >
          <p>{t("carte.header.subtitle")}</p>
        </SectionHead>
        <a
          href={BUSINESS.googleReviewUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline mt-8 inline-flex"
        >
          {t("common.reviewButton")}
        </a>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
        {/* Mobile horizontal photo scroller — sticky so it stays reachable while the dishes below scroll */}
        <div
          className="md:hidden sticky top-[77px] z-30 -mx-5 px-5 py-3 flex gap-4 overflow-x-auto bg-[color:var(--garnet)] hairline-b"
          role="tablist"
          aria-label={t("carte.categoriesLabel")}
        >
          {CATEGORIES.map((c) => {
            const isActive = c.id === active;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(c.id)}
                className={`flex flex-col items-center gap-2 w-20 shrink-0 rounded-md px-2 py-2 border transition-colors duration-300 ${
                  isActive
                    ? "cat-active border-[color:var(--gold)] bg-[color:var(--gold-15)]"
                    : "border-transparent"
                }`}
              >
                <div className="cat-circle">
                  <img src={photoUrl(c.site.photo)} alt="" loading="lazy" />
                </div>
                <span className="cat-label font-[family-name:var(--font-label)] uppercase tracking-[0.2em] text-[0.6rem] text-[color:var(--cream)]/70 text-center leading-tight">
                  <MenuText text={c.name} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid md:grid-cols-[260px_1fr] gap-10 lg:gap-16 mt-10 md:mt-0">
          {/* Desktop left rail */}
          <aside className="hidden md:block sticky top-28 self-start" role="tablist" aria-label={t("carte.categoriesLabel")}>
            <ul className="flex flex-col gap-3">
              {CATEGORIES.map((c, i) => {
                const isActive = c.id === active;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActive(c.id)}
                      className={`flex items-center gap-4 group text-left w-full rounded-md px-4 py-3 border transition-colors duration-300 ${
                        isActive
                          ? "cat-active border-[color:var(--gold)] bg-[color:var(--gold-15)]"
                          : "border-transparent hover:border-[color:var(--gold-40)]"
                      }`}
                    >
                      <div className="cat-circle">
                        <img src={photoUrl(c.site.photo)} alt="" loading="lazy" />
                      </div>
                      <div>
                        <div className="font-[family-name:var(--font-label)] text-[color:var(--gold)] text-xs tracking-[0.2em]">{ROMAN[i]}</div>
                        <div className="cat-label font-[family-name:var(--font-display)] italic text-2xl text-[color:var(--cream)] group-hover:text-[color:var(--gold-light)] transition-colors">
                          <MenuText text={c.name} />
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Content */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-4">
                <span className="font-[family-name:var(--font-label)] text-[color:var(--gold)] tracking-[0.25em]">{roman}</span>
                <h2 className="display italic text-4xl sm:text-5xl text-[color:var(--cream)]"><MenuText text={current.name} /></h2>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                {FILTERS.map((f) => {
                  const on = filters[f];
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFilters((prev) => ({ ...prev, [f]: !prev[f] }))}
                      aria-pressed={on}
                      className={`rounded-full border px-2.5 py-1 font-[family-name:var(--font-label)] text-[0.55rem] uppercase tracking-[0.1em] transition-colors ${
                        on
                          ? "border-[color:var(--gold)] bg-[color:var(--gold-15)] text-[color:var(--gold-light)]"
                          : "border-[color:var(--gold)]/40 text-[color:var(--cream)]/70 hover:border-[color:var(--gold)]"
                      }`}
                    >
                      {t(`carte.filters.${f}`)}
                    </button>
                  );
                })}
              </div>
            </div>
            <Ornament className="mt-6 justify-start" />

            {dishes.length === 0 ? (
              <p className="mt-12 text-[color:var(--cream)]/60 italic">
                {anyFilterActive ? t("carte.empty.filtered") : t("carte.empty.none")}
              </p>
            ) : current.site.layout === "food" ? (
              <div className="mt-12 grid sm:grid-cols-2 gap-x-10 gap-y-12">
                {dishes.map((d) => (
                  <article key={d.id} className="rise flex gap-5 items-start">
                    {d.photo ? (
                      <div className="w-24 sm:w-28 shrink-0">
                        <Arch src={photoUrl(d.photo.small)} alt={menuText(d.name, lang)} className="aspect-[3/4]" thin />
                      </div>
                    ) : null}
                    <div className="flex-1 min-w-0 pt-1">
                      {d.tags?.includes("signature") ? (
                        <div className="eyebrow text-[0.6rem] mb-1">{t("common.signature")}</div>
                      ) : null}
                      <div className="leader">
                        <span className="dish font-[family-name:var(--font-display)] italic text-xl leading-tight"><MenuText text={d.name} /></span>
                        <span className="dots" aria-hidden />
                        <span className="price">{pricesText(d, lang)}</span>
                      </div>
                      {d.description ? (
                        <p className="mt-2 text-[color:var(--cream)]/70 text-sm italic"><MenuText text={d.description} /></p>
                      ) : null}
                      <DishAllergens allergens={d.allergens} />
                      <Extras d={d} className="mt-2 text-[color:var(--gold-light)]/80 text-sm italic" />
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-12 grid sm:grid-cols-2 gap-x-14 gap-y-5">
                {dishes.map((d) => (
                  <div key={d.id} className="rise">
                    <div className="leader">
                      <span className="dish font-[family-name:var(--font-display)] italic text-xl"><MenuText text={d.name} /></span>
                      <span className="dots" aria-hidden />
                      <span className="price">{pricesText(d, lang)}</span>
                    </div>
                    {d.description ? (
                      <p className="mt-1 text-[color:var(--cream)]/60 text-xs italic"><MenuText text={d.description} /></p>
                    ) : null}
                    <DishAllergens allergens={d.allergens} />
                    <Extras d={d} className="mt-1 text-[color:var(--gold-light)]/80 text-xs italic" />
                  </div>
                ))}
              </div>
            )}

            {current.note ? (
              <p className="mt-10 text-xs text-[color:var(--gold-light)]/80 italic">
                <MenuText text={current.note} />
              </p>
            ) : null}

            <AllergenLegend />
            <p className="mt-16 text-xs text-[color:var(--cream)]/50 italic border-t border-[color:var(--gold)]/25 pt-6">
              {t("carte.allergens")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

/** What can be added to a dish: "Suppléments : œuf poché +1,50 €". */
function Extras({ d, className }: { d: Item; className: string }) {
  const { t } = useTranslation();
  if (!d.addons?.length) return null;
  return (
    <p className={className}>
      {t("carte.extras")}{" "}
      {d.addons.map((a, i) => (
        <span key={a.name.fr}>
          {i ? " · " : ""}
          <MenuText text={a.name} />{" "}
          <span className="whitespace-nowrap">+{formatPrice(a.amount)}</span>
        </span>
      ))}
    </p>
  );
}

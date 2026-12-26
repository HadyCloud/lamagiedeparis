import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arch, Ornament, SectionHead, Stars, BUSINESS, useReveal } from "@/components/brand";
import { MenuText } from "@/components/menu-text";
import { dishById, isSent, menuText, photoUrl, pricesText } from "@/lib/carte";
import { SITE_URL } from "@/lib/site";
import { videoUrl } from "@/lib/video-url";
import heroClip from "@/assets/clip_hero.mp4";
import sigBriocheFromageTresse from "@/assets/sig2-brioche-fromage-tresse.webp";
import sigBriochePoulet from "@/assets/sig2-brioche-poulet.webp";
import sigPancakesDubai from "@/assets/sig2-pancakes-dubai.webp";
import story from "@/assets/story.webp";
import cravingSale from "@/assets/craving-sale.webp";
import cravingSucre from "@/assets/craving-sucre.webp";
import cravingCoffee from "@/assets/craving-coffee.webp";
import cravingFraicheurs from "@/assets/craving-fraicheurs.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "La Magie de Paris, brunch parisien et café de spécialité à deux pas de la Tour Eiffel" },
      { name: "description", content: "Un salon né entre Damas et Paris, dans le 7ᵉ arrondissement. Brioches toastées, pancakes maison, café de spécialité, tous les jours de 9h à 17h." },
      { property: "og:title", content: "La Magie de Paris, salon de brunch à deux pas de la Tour Eiffel" },
      { property: "og:description", content: "Chaque plat est composé comme une petite sculpture, entre héritage syrien et élégance parisienne. Ouvert tous les jours, sans réservation." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
  component: Index,
});

const CRAVINGS = [
  { n: "I", img: cravingSale, key: "sale", cat: "pancakes-sales" },
  { n: "II", img: cravingSucre, key: "sucre", cat: "pancakes-sucres" },
  { n: "III", img: cravingCoffee, key: "cafe", cat: "chaudes" },
  { n: "IV", img: cravingFraicheurs, key: "fraicheurs", cat: "glacees" },
];

/** Dishes of the menu (content/carte.json), which gives their name and price. */
const SIGNATURE_DISHES = [
  { id: "brioche-fromage-tresse", img: sigBriocheFromageTresse, startRotate: -6 },
  { id: "pancakes-dubai", img: sigPancakesDubai, startRotate: 0 },
  { id: "brioche-poulet", img: sigBriochePoulet, startRotate: 6 },
];

function Index() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const ref = useReveal();
  const sigRef = useRef<HTMLElement | null>(null);
  const rating = BUSINESS.rating.replace("/5", "");
  const reviewCount = BUSINESS.reviewCount;
  const testimonials = t("home.reviews.testimonials", { returnObjects: true }) as { name: string; body: string }[];

  useEffect(() => {
    if (!sigRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    // Below `sm`, the section is no longer pinned/full-height (see className below),
    // so it's shorter than the viewport — that inverts the "top top" → "bottom bottom"
    // scrub range and leaves the dishes stuck at opacity 0. Only run the scroll-scrubbed
    // reveal where the pin effect actually applies; mobile just shows them normally.
    const mm = gsap.matchMedia();
    mm.add("(min-width: 640px)", () => {
      const ctx = gsap.context(() => {
        const dishes = gsap.utils.toArray<HTMLElement>(".sig-dish-arch");
        dishes.forEach((el, i) => {
          gsap.set(el, {
            opacity: 0,
            scale: 0.72,
            rotate: SIGNATURE_DISHES[i]?.startRotate ?? 0,
            transformOrigin: "50% 60%",
          });
        });
        gsap.set(".sig-glow", { opacity: 0 });
        gsap
          .timeline({
            scrollTrigger: { trigger: sigRef.current, start: "top top", end: "bottom bottom", scrub: 0.35 },
          })
          .to(".sig-glow", { opacity: 1, duration: 0.3 })
          .to(dishes, { opacity: 1, scale: 1, rotate: 0, duration: 0.8, stagger: 0.2, ease: "power2.out" }, "<");
      }, sigRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="bg-damask">
      {/* ---------- HERO ---------- */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label={t("home.hero.videoAlt")}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={videoUrl(heroClip)} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--garnet-deep)]/80 via-[color:var(--garnet-deep)]/55 to-[color:var(--garnet-deep)]/90" />
        {/* inner gold frame */}
        <div className="absolute inset-4 sm:inset-8 border border-[color:var(--gold)]/40 pointer-events-none" />
        <div className="absolute inset-6 sm:inset-10 border border-[color:var(--gold)]/20 pointer-events-none" />

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="eyebrow">{t("home.hero.eyebrow")}</div>
          <h1 className="display italic mt-6 text-5xl sm:text-7xl md:text-8xl text-[color:var(--cream)]">
            La Magie<br /><span className="text-[color:var(--gold)]">de Paris</span>
          </h1>
          <Ornament className="mt-8" />
          <p className="mt-6 text-lg sm:text-xl text-[color:var(--cream)]/85 max-w-xl mx-auto font-[family-name:var(--font-body)] italic">
            {t("home.hero.subtitle")}
          </p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <Link to="/carte" className="btn btn-gold">{t("home.hero.ctaMenu")}</Link>
            <Link to="/infos" className="btn btn-outline">{t("home.hero.ctaFind")}</Link>
          </div>
        </div>

        <div className="absolute bottom-6 left-0 right-0 text-center eyebrow text-[color:var(--gold)]/70">
          {t("home.hero.hours")}
        </div>
      </section>

      {/* ---------- LA MAISON ---------- */}
      <section className="py-24 sm:py-32 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-14 md:gap-24 items-center">
          <div className="rise order-2 md:order-1">
            <div className="eyebrow">{t("home.maison.eyebrow")}</div>
            <h2 className="display italic mt-4 text-5xl sm:text-6xl text-[color:var(--cream)]">
              {t("home.maison.title1")}<br />{t("home.maison.title2")}
            </h2>
            <Ornament className="mt-6 justify-start" />
            <div className="mt-6 space-y-4 text-[color:var(--cream)]/80 leading-relaxed">
              <p>{t("home.maison.p1")}</p>
              <p>{t("home.maison.p2")}</p>
            </div>
            <div className="mt-10 flex items-center gap-5">
              <Link to="/infos" className="btn btn-gold">{t("home.maison.cta")}</Link>
              <span className="eyebrow">{t("home.maison.noRes")}</span>
            </div>
          </div>
          <div className="rise order-1 md:order-2 relative">
            <Arch src={story} alt={t("home.maison.imageAlt")} className="aspect-[4/5] max-w-md mx-auto" />
            {/* rating badge */}
            <div className="absolute -bottom-6 -left-2 sm:left-6 bg-[color:var(--garnet-deep)] border border-[color:var(--gold)] px-5 py-4 shadow-2xl">
              <div className="flex items-center gap-3">
                <Stars />
                <div className="text-left">
                  <div className="font-[family-name:var(--font-display)] italic text-2xl text-[color:var(--gold-light)] leading-none">{rating}<span className="text-[color:var(--cream)]/60 text-lg">/5</span></div>
                  <div className="eyebrow text-[0.6rem] mt-1">{reviewCount} {t("common.reviewsSuffix")}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- LE PLAT SIGNATURE, 3 plats, pin + reveal au scroll ---------- */}
      <section ref={sigRef} className="relative bg-damask-deep hairline hairline-b h-auto sm:h-[165vh]">
        <div className="static sm:sticky sm:top-0 h-auto sm:h-screen flex flex-col items-center justify-center overflow-hidden px-5 sm:px-8 py-16 sm:py-0">
          <div
            className="sig-glow pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(circle at 50% 42%, rgba(201,162,75,0.2), transparent 55%)" }}
            aria-hidden
          />
          <SectionHead
            eyebrow={t("home.signature.eyebrow")}
            title={<>{t("home.signature.titlePre")}<em>{t("home.signature.titleEm")}</em>{t("home.signature.titlePost")}</>}
          />
          <div className="relative mt-10 sm:mt-16 grid grid-cols-3 gap-3 sm:gap-8 md:gap-12 max-w-5xl w-full">
            {SIGNATURE_DISHES.map(({ id, img }) => {
              const dish = dishById(id);
              if (!dish) return null;
              // A new photo of the dish, sent from Locabey Editor, is also the one to show here.
              const src = dish.photo && isSent(dish.photo.large) ? photoUrl(dish.photo.large) : img;
              return (
                <div key={id} className="text-center">
                  <Arch src={src} alt={menuText(dish.name, lang)} className="sig-dish-arch aspect-[3/4]" />
                  <h3 className="display italic mt-3 sm:mt-4 text-sm sm:text-xl md:text-2xl text-[color:var(--cream)] leading-tight">
                    <MenuText text={dish.name} />
                  </h3>
                  <div className="mt-1 font-[family-name:var(--font-label)] text-[color:var(--gold)] tracking-[0.1em] sm:tracking-[0.15em] text-[0.65rem] sm:text-sm">
                    {pricesText(dish, lang)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- À VOTRE GOÛT, 4 catégories ---------- */}
      <section className="py-24 sm:py-32 px-5 sm:px-8">
        <SectionHead
          eyebrow={t("home.cravings.eyebrow")}
          title={<>{t("home.cravings.titlePre")}<em>{t("home.cravings.titleEm")}</em>{t("home.cravings.titlePost")}</>}
        >
          <p>{t("home.cravings.subtitle")}</p>
        </SectionHead>
        <div className="mx-auto max-w-7xl mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
          {CRAVINGS.map((c) => {
            const title = t(`home.cravings.items.${c.key}`);
            return (
              <Link key={c.cat} to="/carte" search={{ cat: c.cat }} className="rise group relative block">
                <span
                  aria-hidden
                  className="pointer-events-none select-none absolute -top-8 -left-2 z-10 display italic text-7xl leading-none text-transparent [-webkit-text-stroke:1px_var(--gold-40)]"
                >
                  {c.n}
                </span>
                <Arch src={c.img} alt={title} className="aspect-[3/4]" />
                <div className="mt-5 text-center">
                  <h3 className="display italic text-xl sm:text-2xl text-[color:var(--cream)] group-hover:text-[color:var(--gold-light)] transition-colors">
                    {title}
                  </h3>
                  <div className="mt-3 inline-flex items-center gap-1 font-[family-name:var(--font-label)] text-[color:var(--gold)] group-hover:text-[color:var(--gold-light)] tracking-[0.15em] text-xs uppercase transition-colors">
                    {t("common.discover")} <span aria-hidden>→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="text-center mt-14">
          <Link to="/carte" className="btn btn-outline">{t("common.seeFullMenu")} →</Link>
        </div>
      </section>

      {/* ---------- REVIEWS (cream) ---------- */}
      <section className="py-24 sm:py-32 bg-[color:var(--cream)] text-[color:var(--ink)]">
        <div className="text-center px-5">
          <div className="eyebrow !text-[color:var(--garnet-mid)]">{t("home.reviews.eyebrow")}</div>
          <h2 className="display italic mt-4 text-5xl sm:text-6xl text-[color:var(--ink)]">
            {rating}<span className="text-[color:var(--garnet-mid)]">/5</span> <em>{t("home.reviews.suffix", { count: reviewCount })}</em>
          </h2>
          <div className="ornament mt-6 !text-[color:var(--garnet-mid)]" style={{ color: "var(--garnet-mid)" }}>
            <span aria-hidden>✦</span>
          </div>
          <a
            href={BUSINESS.googleReviewUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline mt-8 !border-[color:var(--garnet-mid)] !text-[color:var(--garnet-mid)] hover:!bg-[color:var(--garnet-mid)]/10"
          >
            {t("common.reviewButton")}
          </a>
        </div>
        <div className="mt-16 overflow-hidden">
          <div className="reviews-track">
            {testimonials.concat(testimonials.slice(0, 3)).map((r, i) => (
              <figure key={i} className="w-[230px] sm:w-[380px] shrink-0 border-t border-b border-[color:var(--garnet-mid)]/25 py-8 px-2">
                <Stars />
                <blockquote className="mt-3 display italic text-lg sm:text-xl text-[color:var(--ink)] leading-snug line-clamp-3">
                  « {r.body} »
                </blockquote>
                <figcaption className="mt-4 eyebrow !text-[color:var(--garnet-mid)]">{r.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- ADDRESS + MAP ---------- */}
      <section className="find damask">
        <div className="shead">
          <span className="eyebrow">{t("home.find.eyebrow")}</span>
          <h2>{t("home.find.title")}</h2>
          <Ornament />
        </div>
        <div className="find-in">
          <div className="find-map">
            <span className="pin"><i />{t("home.find.badge")}</span>
            <iframe
              title="Plan, La Magie de Paris"
              src="https://www.openstreetmap.org/export/embed.html?bbox=2.29545%2C48.85548%2C2.31045%2C48.86248&layer=mapnik&marker=48.85898%2C2.30295"
              loading="lazy"
            />
          </div>
          <div className="find-card">
            <span className="eyebrow">{t("home.find.cardEyebrow")}</span>
            <h2>{t("home.find.cardTitle1")}<br />{t("home.find.cardTitle2")}</h2>
            <span className="find-badge"><i />{t("common.metro")}</span>
            <div className="find-rows">
              <div className="find-row"><span className="k">{t("home.find.labels.address")}</span><span className="v">{BUSINESS.address}</span></div>
              <div className="find-row"><span className="k">{t("home.find.labels.hours")}</span><span className="v">{t("common.hours")}<br />{t("home.maison.noRes")}</span></div>
              <div className="find-row"><span className="k">{t("home.find.labels.phone")}</span><span className="v"><a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></span></div>
            </div>
            <a className="btn btn-gold" href="https://maps.google.com/?q=15+Rue+Dupont+des+Loges,+75007+Paris" target="_blank" rel="noreferrer">{t("common.itinerary")} →</a>
          </div>
        </div>
      </section>

    </div>
  );
}

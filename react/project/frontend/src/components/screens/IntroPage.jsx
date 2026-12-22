import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import SiteNav from "../utilities/SiteNav";
import SiteFooter, { GMAIL_COMPOSE } from "../utilities/SiteFooter";
import ProductCard from "../utilities/ProductCard";
import { WheatIcon, CapsuleIcon, CattleMark } from "../utilities/Icons";

import PageMeta from "../utilities/PageMeta";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const SPECIES = ["Cattle", "Buffalo", "Goat", "Sheep"];

const STATS = [
  { value: "21", label: "Products" },
  { value: "100%", label: "Quality assured" },
  { value: "4", label: "Species covered" },
  { value: "2", label: "Categories" },
];

const REASONS = [
  {
    title: "Tested for quality",
    body: "Every batch is checked before it reaches a dealer or a farm.",
  },
  {
    title: "Made for livestock",
    body: "Formulated for cattle, buffalo, goats and sheep — not adapted from pet lines.",
  },
  {
    title: "Clear labelling",
    body: "Composition, indications, dose and pack size stated plainly on every product.",
  },
  {
    title: "Dealer support",
    body: "Direct contact with the company for stock, pricing and product guidance.",
  },
];

const SkeletonCard = () => (
  <div className="overflow-hidden rounded-[22px] border border-line bg-white">
    <div className="h-44 animate-pulse bg-bone-dark sm:h-48" />
    <div className="space-y-3 px-5 pt-5 pb-6">
      <div className="h-4 w-24 animate-pulse rounded-full bg-bone-dark" />
      <div className="h-5 w-40 animate-pulse rounded bg-bone-dark" />
      <div className="h-4 w-full animate-pulse rounded bg-bone-dark" />
    </div>
  </div>
);

const IntroPage = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await axios.get(`${API_URL}/api/products`);
        if (cancelled) return;
        setProducts(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        if (cancelled) return;
        console.error("Could not load products:", err);
        setFailed(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const openProduct = (product) =>
    navigate(`/productdetails/${product.slug || product._id}`);

  const goToRange = (category) =>
    navigate(`/products?category=${encodeURIComponent(category)}`);

  // Alternate the two categories so the strip shows a mix.
  const featured = (() => {
    const feed = products.filter((p) => p.category !== "Medicine");
    const med = products.filter((p) => p.category === "Medicine");
    const mix = [];
    for (let i = 0; i < 3; i++) {
      if (feed[i]) mix.push(feed[i]);
      if (med[i]) mix.push(med[i]);
    }
    return mix.slice(0, 6);
  })();

    return (
    <div className="overflow-hidden bg-bone text-ink">
      <PageMeta path="/" />
      <SiteNav />

      {/* hero */}
      <section className="relative overflow-hidden bg-ink text-bone">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-56 -right-36 h-[720px] w-[720px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(204,17,17,0.34) 0%, rgba(204,17,17,0) 65%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-64 -left-44 h-[620px] w-[620px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(226,66,66,0.14) 0%, rgba(0,0,0,0) 68%)",
          }}
        />

        <div className="relative mx-auto flex max-w-6xl flex-wrap items-center gap-10 px-5 py-16 sm:px-7 sm:py-20 lg:gap-14 lg:py-24">
          <div className="min-w-0 flex-[999_1_420px]">
            <p className="font-display text-lg text-brand-light italic">
              Trusted veterinary solutions
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,4.125rem)] leading-[1.06] font-bold tracking-[-0.5px]">
              Quality products for the animals that{" "}
              <span className="text-brand-light">feed India</span>.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.75] text-muted-dark sm:text-[17px]">
              VetCraft Healthcare makes veterinary medicines and feed supplements
              for cattle, buffalo, goats and sheep — formulated for recovery,
              tested for quality, and trusted by dealers and veterinarians across
              the country.
            </p>

            <div className="mt-8">
              <a
                href="#ranges"
                className="inline-block rounded-full bg-brand px-8 py-4 text-[15px] font-semibold text-white shadow-[0_16px_34px_-16px_rgba(204,17,17,0.9)] transition hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                Explore our products
              </a>
            </div>

            <ul className="mt-9 flex flex-wrap gap-3">
              {SPECIES.map((name) => (
                <li
                  key={name}
                  className="rounded-full border border-bone/15 px-4 py-2 text-[13px] text-[#cfc7bd]"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex min-w-0 flex-[1_1_320px] items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute hidden h-[600px] w-[600px] rounded-full border border-brand-light/20 sm:block"
            />
            <div className="relative w-full max-w-[400px] overflow-hidden rounded-3xl shadow-[0_34px_70px_-28px_rgba(0,0,0,0.8)]">
              <img
                src="/cow-hero.jpg"
                alt="Dairy cow in pasture at golden hour"
                width="760"
                height="1136"
                className="block h-auto w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(20,17,15,0) 48%, rgba(20,17,15,0.72) 100%)",
                }}
              />
              <p className="absolute right-5 bottom-5 left-5 text-[13.5px] text-bone">
                Healthy herds, season after season.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* stats */}
      <section className="border-b border-line bg-bone">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-5 px-5 py-10 sm:px-7 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={
                "text-center " + (i > 0 ? "lg:border-l lg:border-line" : "")
              }
            >
              <div className="font-display text-4xl leading-none font-bold text-brand">
                {stat.value}
              </div>
              <div className="mt-2 text-xs font-semibold tracking-[1.3px] text-muted uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ranges */}
      <section id="ranges" className="mx-auto max-w-6xl px-5 pt-16 sm:px-7 sm:pt-20">
        <p className="text-xs font-bold tracking-[1.6px] text-brand uppercase">
          What we make
        </p>
        <h2 className="mt-3 font-display text-[clamp(1.875rem,3.4vw,2.75rem)] font-bold tracking-[-0.3px]">
          Two ranges, one standard
        </h2>

        <div className="mt-9 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-gradient-to-br from-ink-soft to-ink p-8 text-bone shadow-[0_20px_44px_-26px_rgba(20,17,15,0.6)] transition duration-300 hover:-translate-y-1.5 sm:p-10">
            <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-brand-light/15 p-3 text-brand-light">
              <WheatIcon />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold">
              Animal Feed Supplements
            </h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-muted-dark">
              Minerals, galactagogues, liver tonics and rumen boosters that lift
              appetite, milk yield and daily condition.
            </p>
            <button
              type="button"
              onClick={() => goToRange("Animal Feed Supplement")}
              className="mt-6 cursor-pointer rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              View range →
            </button>
          </div>

          <div className="rounded-3xl border border-line bg-white p-8 shadow-[0_20px_44px_-30px_rgba(20,17,15,0.4)] transition duration-300 hover:-translate-y-1.5 sm:p-10">
            <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#fceded] p-3 text-brand">
              <CapsuleIcon />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold">
              Veterinary Medicines
            </h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#5a524c]">
              Antibiotics, antiparasitics, antispasmodics and flukicides for
              treatment under veterinary guidance.
            </p>
            <button
              type="button"
              onClick={() => goToRange("Medicine")}
              className="mt-6 cursor-pointer rounded-full bg-ink px-6 py-3 text-sm font-semibold text-bone transition hover:-translate-y-0.5 hover:bg-ink-soft"
            >
              View range →
            </button>
          </div>
        </div>
      </section>

      {/* featured products */}
      <section className="mx-auto max-w-6xl px-5 pt-16 sm:px-7">
        <p className="text-xs font-bold tracking-[1.6px] text-brand uppercase">
          The catalogue
        </p>
        <h2 className="mt-3 font-display text-[clamp(1.875rem,3.4vw,2.75rem)] font-bold tracking-[-0.3px]">
          Products in the field today
        </h2>
        <p className="mt-2.5 text-[15.5px] text-muted">
          A few of the products we supply. Pick a range above to see a full list.
        </p>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {loading && [0, 1, 2, 3, 4, 5].map((i) => <SkeletonCard key={i} />)}

          {!loading &&
            featured.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onOpen={openProduct}
              />
            ))}
        </div>

        {!loading && featured.length === 0 && (
          <div className="rounded-3xl border border-line bg-white p-10 text-center">
            <p className="text-base text-muted">
              {failed
                ? "We couldn't load the catalogue just now."
                : "The catalogue is being updated."}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 cursor-pointer rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Try again
            </button>
          </div>
        )}
      </section>

      {/* why */}
      <section id="why" className="relative mt-20 overflow-hidden bg-ink text-bone">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-44 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(204,17,17,0.22) 0%, rgba(0,0,0,0) 66%)",
          }}
        />
        <CattleMark className="pointer-events-none absolute top-16 right-12 hidden h-auto w-64 text-brand-light/10 lg:block" />

        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-7 sm:py-20">
          <p className="text-xs font-bold tracking-[1.6px] text-brand-light uppercase">
            Why VetCraft
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-[clamp(1.875rem,3.4vw,2.75rem)] font-bold tracking-[-0.3px]">
            Built around the animal, not the shelf
          </h2>

          <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map((reason) => (
              <div
                key={reason.title}
                className="border-t-2 border-brand-light/50 pt-5"
              >
                <h3 className="text-[17px] font-bold">{reason.title}</h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-muted-dark">
                  {reason.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* contact */}
      <section id="contact" className="mx-auto max-w-6xl px-5 py-16 sm:px-7 sm:py-20">
        <div className="flex flex-wrap items-center gap-8 rounded-[28px] bg-gradient-to-br from-brand to-brand-dark p-9 text-white shadow-[0_30px_60px_-32px_rgba(204,17,17,0.8)] sm:p-12">
          <div className="min-w-0 flex-[999_1_380px]">
            <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold tracking-[-0.3px]">
              Contact us
            </h2>
            <p className="mt-3.5 max-w-xl text-base leading-[1.7] text-white/90">
              Dealers, distributors and veterinarians — write to us for product
              details, pack sizes and availability in your area.
            </p>
          </div>
          <a
            href={GMAIL_COMPOSE}
            target="_blank"
            rel="noreferrer"
            className="flex-shrink-0 rounded-full bg-bone px-8 py-4 text-[15px] font-bold text-brand-dark transition hover:-translate-y-0.5"
          >
            Email VetCraft
          </a>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default IntroPage;

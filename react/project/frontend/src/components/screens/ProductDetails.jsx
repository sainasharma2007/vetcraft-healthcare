import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import SiteNav from "../utilities/SiteNav";
import SiteFooter, { GMAIL_COMPOSE } from "../utilities/SiteFooter";
import ProductCard from "../utilities/ProductCard";

import PageMeta from "../utilities/PageMeta";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

/* Lines in the description that start with one of these become labelled
   facts; everything else becomes a bullet point. Matches how the product
   data is written in the database. */
const FACT_LABELS = [
  "indications",
  "indication",
  "targeted species",
  "target species",
  "species",
  "dose",
  "dosage",
  "presentation",
  "composition",
  "available in",
  "pack",
];

function parseDescription(lines) {
  const facts = [];
  const points = [];

  (lines || []).forEach((line) => {
    const text = String(line).trim();
    if (!text) return;
    const idx = text.indexOf(":");
    if (idx > 0 && idx <= 24) {
      const key = text.slice(0, idx).trim();
      if (FACT_LABELS.includes(key.toLowerCase())) {
        facts.push({ label: key, value: text.slice(idx + 1).trim() });
        return;
      }
    }
    points.push(text);
  });

  return { facts, points };
}

const ProductDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setFailed(false);
    window.scrollTo(0, 0);

    async function load() {
      try {
        const [one, all] = await Promise.all([
          axios.get(`${API_URL}/api/products/${slug}`),
          axios.get(`${API_URL}/api/products`).catch(() => ({ data: [] })),
        ]);
        if (cancelled) return;

        setProduct(one.data);

        const list = Array.isArray(all.data) ? all.data : [];
        setRelated(
          list
            .filter(
              (p) => p.category === one.data.category && p._id !== one.data._id
            )
            .slice(0, 3)
        );
      } catch (err) {
        if (cancelled) return;
        console.error("Could not load product:", err);
        setFailed(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  /* ---- loading ---- */
  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-bone">
        <SiteNav />
        <div className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-7">
          <div className="flex flex-wrap gap-12">
            <div className="h-[380px] min-w-0 flex-[1_1_360px] animate-pulse rounded-[26px] bg-bone-dark" />
            <div className="min-w-0 flex-[999_1_380px] space-y-4">
              <div className="h-6 w-32 animate-pulse rounded-full bg-bone-dark" />
              <div className="h-12 w-64 animate-pulse rounded bg-bone-dark" />
              <div className="h-24 w-full animate-pulse rounded bg-bone-dark" />
            </div>
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  /* ---- not found / error ---- */
  if (failed || !product) {
    return (
      <div className="flex min-h-screen flex-col bg-bone">
        <SiteNav />
        <div className="mx-auto w-full max-w-lg flex-1 px-5 py-20 text-center sm:px-7">
          <h1 className="font-display text-3xl font-bold">
            We couldn&apos;t find that product
          </h1>
          <p className="mt-3 text-[15px] leading-[1.7] text-muted">
            The link may be out of date, or the catalogue may be unreachable
            right now.
          </p>
          <Link
            to="/products"
            className="mt-7 inline-block rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Browse all products
          </Link>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const isMedicine = product.category === "Medicine";
  const { facts, points } = parseDescription(product.description);
  const tagline = points.length > 0 ? points[0] : "";
  const features = points.slice(1);
  const variants =
    product.variants && product.variants.length ? product.variants : [];

  const speciesFact = facts.find((f) =>
    f.label.toLowerCase().includes("species")
  );
  const speciesList = speciesFact
    ? speciesFact.value
        .split(/[,&]/)
        .map((s) => s.replace(/\betc\.?\b/i, "").trim())
        .filter(Boolean)
    : [];

  const enquireLink = `${GMAIL_COMPOSE}&su=${encodeURIComponent(
    "Enquiry about " + product.title
  )}`;

    return (
    <div className="flex min-h-screen flex-col bg-bone text-ink">
      <PageMeta
        title={product.title}
        description={
          product.description && product.description.length
            ? product.description[0]
            : `${product.title} — ${product.category} from VetCraft Healthcare.`
        }
        path={`/productdetails/${product.slug || product._id}`}
        image={product.image || "/logo.png"}
      />
      <SiteNav />

      <main className="flex-1">
        {/* product */}
        <section className="mx-auto max-w-6xl px-5 pt-7 sm:px-7">
          <button
            type="button"
            onClick={() =>
              navigate(
                `/products?category=${encodeURIComponent(product.category)}`
              )
            }
            className="cursor-pointer text-sm font-semibold text-muted transition-colors hover:text-brand"
          >
            ← Back to {product.category}
          </button>

          <div className="mt-6 flex flex-wrap items-start gap-10 lg:gap-14">
            <div className="min-w-0 flex-[1_1_360px]">
              <div className="flex items-center justify-center rounded-[26px] border border-line bg-white p-10 shadow-[0_24px_54px_-30px_rgba(20,17,15,0.5)] sm:p-12">
                <img
                  src={product.image || "/logo.png"}
                  alt={`${product.title} pack`}
                  className="max-h-[380px] w-auto max-w-full object-contain"
                />
              </div>
            </div>

            <div className="min-w-0 flex-[999_1_400px]">
              <span
                className={
                  "inline-block rounded-full border px-[13px] py-1 text-[11.5px] font-bold tracking-[0.4px] " +
                  (isMedicine
                    ? "border-[#f5cece] bg-[#fceded] text-brand"
                    : "border-[#cbe6d4] bg-[#eef7f0] text-[#276749]")
                }
              >
                {product.category}
              </span>

              <h1 className="mt-4 font-display text-[clamp(2.125rem,4vw,3.125rem)] leading-[1.08] font-bold tracking-[-0.4px]">
                {product.title}
              </h1>

              {tagline && (
                <p className="mt-2.5 font-display text-lg text-brand italic">
                  {tagline}
                </p>
              )}

              {variants.length > 0 && (
                <div className="mt-6 rounded-[18px] border border-line bg-white p-5 shadow-[0_14px_34px_-28px_rgba(20,17,15,0.5)] sm:p-6">
                  <div className="text-[11.5px] font-bold tracking-[1.4px] text-muted-soft uppercase">
                    Pack sizes &amp; MRP
                  </div>
                  {variants.map((v, i) => (
                    <div
                      key={i}
                      className="mt-3.5 flex flex-wrap items-baseline justify-between gap-3 border-t border-[#f0e9e0] pt-3.5"
                    >
                      <span className="text-2xl font-bold text-brand">
                        {v.mrp && v.mrp.trim() ? v.mrp : "On request"}
                      </span>
                      <span className="text-[14.5px] font-semibold">
                        {v.packSize}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={enquireLink}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-brand px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_16px_34px_-18px_rgba(204,17,17,0.9)] transition hover:-translate-y-0.5 hover:bg-brand-dark"
                >
                  Enquire about this product
                </a>
                <Link
                  to={`/description/${product.slug || product._id}`}
                  className="rounded-full border border-[#d9cfc3] px-7 py-3.5 text-[15px] font-semibold transition hover:-translate-y-0.5 hover:bg-white"
                >
                  Full details
                </Link>
              </div>

              {speciesList.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {speciesList.map((s) => (
                    <li
                      key={s}
                      className="rounded-full bg-bone-dark px-4 py-1.5 text-[13px] text-[#5a524c]"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        {/* detail */}
        {(features.length > 0 || facts.length > 0) && (
          <section className="mx-auto max-w-6xl px-5 pt-16 sm:px-7">
            <div className="grid gap-7 lg:grid-cols-2">
              {features.length > 0 && (
                <div className="rounded-[22px] border border-line bg-white p-7 sm:p-8">
                  <h2 className="font-display text-2xl font-bold">
                    What it does
                  </h2>
                  <ul className="mt-5 space-y-4">
                    {features.map((point, i) => (
                      <li
                        key={i}
                        className="border-l-2 border-[#f0cfcf] pl-4 text-[14.5px] leading-[1.7] text-[#5a524c]"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {facts.length > 0 && (
                <div className="rounded-[22px] bg-ink p-7 text-bone sm:p-8">
                  <h2 className="font-display text-2xl font-bold">
                    At a glance
                  </h2>
                  <dl className="mt-5 space-y-5">
                    {facts.map((fact, i) => (
                      <div
                        key={i}
                        className="border-t border-white/10 pt-4 first:border-t-0 first:pt-0"
                      >
                        <dt className="text-[11.5px] font-bold tracking-[1.4px] text-[#8a8078] uppercase">
                          {fact.label}
                        </dt>
                        <dd className="mt-1.5 text-[14.5px] leading-[1.75] text-muted-dark">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {isMedicine && (
                    <p className="mt-6 border-t border-white/10 pt-5 text-[13px] leading-[1.7] text-[#8a8078]">
                      Use under veterinary supervision. Follow the dose directed
                      by a registered veterinarian.
                    </p>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {/* related */}
        {related.length > 0 && (
          <section className="mx-auto max-w-6xl px-5 pt-16 sm:px-7">
            <h2 className="font-display text-3xl font-bold">
              More from this range
            </h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard
                  key={p._id}
                  product={p}
                  onOpen={(item) =>
                    navigate(`/productdetails/${item.slug || item._id}`)
                  }
                />
              ))}
            </div>
          </section>
        )}

        {/* contact */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-7 sm:py-20">
          <div className="flex flex-wrap items-center gap-8 rounded-[28px] bg-gradient-to-br from-brand to-brand-dark p-9 text-white shadow-[0_30px_60px_-32px_rgba(204,17,17,0.8)] sm:p-12">
            <div className="min-w-0 flex-[999_1_380px]">
              <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold tracking-[-0.3px]">
                Contact us
              </h2>
              <p className="mt-3.5 max-w-xl text-base leading-[1.7] text-white/90">
                Dealers, distributors and veterinarians — write to us for
                product details, pack sizes and availability in your area.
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
      </main>

      <SiteFooter />
    </div>
  );
};

export default ProductDetails;

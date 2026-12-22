import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import SiteNav from "../utilities/SiteNav";
import SiteFooter, { GMAIL_COMPOSE } from "../utilities/SiteFooter";

import PageMeta from "../utilities/PageMeta";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

/** Split "Indications: a, b, c" into a label and its value. */
function splitLine(line) {
  const text = String(line).trim();
  const idx = text.indexOf(":");
  if (idx > 0 && idx <= 24) {
    return { label: text.slice(0, idx).trim(), value: text.slice(idx + 1).trim() };
  }
  return { label: null, value: text };
}

const Description = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setFailed(false);
    window.scrollTo(0, 0);

    async function load() {
      try {
        const res = await axios.get(`${API_URL}/api/products/${slug}`);
        if (cancelled) return;
        setProduct(res.data);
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

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-bone">
        <SiteNav />
        <div className="mx-auto w-full max-w-4xl flex-1 space-y-4 px-5 py-14 sm:px-7">
          <div className="h-10 w-64 animate-pulse rounded bg-bone-dark" />
          <div className="h-64 w-full animate-pulse rounded-3xl bg-bone-dark" />
        </div>
        <SiteFooter />
      </div>
    );
  }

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
  const lines = (product.description || []).map(splitLine);
  const variants =
    product.variants && product.variants.length ? product.variants : [];

    return (
    <div className="flex min-h-screen flex-col bg-bone text-ink">
      <PageMeta
        title={`${product.title} — full details`}
        description={
          product.description && product.description.length
            ? product.description[0]
            : `Full product information for ${product.title}.`
        }
        path={`/description/${product.slug || product._id}`}
        image={product.image || "/logo.png"}
      />
      <SiteNav />

      <main className="flex-1">
        <section className="mx-auto max-w-4xl px-5 pt-7 sm:px-7">
          <button
            type="button"
            onClick={() =>
              navigate(`/productdetails/${product.slug || product._id}`)
            }
            className="cursor-pointer text-sm font-semibold text-muted transition-colors hover:text-brand"
          >
            ← Back to {product.title}
          </button>

          <div className="mt-6 flex flex-wrap items-center gap-6 border-b border-line pb-8">
            <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-2xl border border-line bg-white p-3">
              <img
                src={product.image || "/logo.png"}
                alt=""
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="min-w-0 flex-1">
              <span
                className={
                  "inline-block rounded-full border px-[11px] py-[3px] text-[11px] font-bold tracking-[0.3px] " +
                  (isMedicine
                    ? "border-[#f5cece] bg-[#fceded] text-brand"
                    : "border-[#cbe6d4] bg-[#eef7f0] text-[#276749]")
                }
              >
                {product.category}
              </span>
              <h1 className="mt-2.5 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] leading-tight font-bold tracking-[-0.3px]">
                {product.title}
              </h1>
              <p className="mt-1 text-sm text-muted">
                Full product information
              </p>
            </div>
          </div>
        </section>

        {/* every line, in order, nothing left out */}
        <section className="mx-auto max-w-4xl px-5 pt-10 sm:px-7">
          {lines.length === 0 && (
            <p className="rounded-2xl border border-line bg-white p-8 text-center text-[15px] text-muted">
              No description has been added for this product yet.
            </p>
          )}

          <div className="space-y-4">
            {lines.map((line, i) =>
              line.label ? (
                <div
                  key={i}
                  className="rounded-2xl border border-line bg-white px-6 py-5"
                >
                  <div className="text-[11.5px] font-bold tracking-[1.4px] text-brand uppercase">
                    {line.label}
                  </div>
                  <p className="mt-2 text-[15px] leading-[1.75] text-[#5a524c]">
                    {line.value}
                  </p>
                </div>
              ) : (
                <div
                  key={i}
                  className="flex gap-3.5 px-1 text-[15.5px] leading-[1.8] text-[#5a524c]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[11px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand"
                  />
                  <span>{line.value}</span>
                </div>
              )
            )}
          </div>

          {variants.length > 0 && (
            <div className="mt-10 rounded-2xl bg-ink p-7 text-bone sm:p-8">
              <h2 className="font-display text-xl font-bold">
                Pack sizes &amp; MRP
              </h2>
              <div className="mt-4">
                {variants.map((v, i) => (
                  <div
                    key={i}
                    className="flex flex-wrap items-baseline justify-between gap-3 border-t border-white/10 py-3.5 first:border-t-0"
                  >
                    <span className="text-xl font-bold text-brand-light">
                      {v.mrp && v.mrp.trim() ? v.mrp : "On request"}
                    </span>
                    <span className="text-[14.5px] text-muted-dark">
                      {v.packSize}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isMedicine && (
            <p className="mt-6 rounded-2xl border border-[#f0cfcf] bg-[#fceded] px-6 py-4 text-[13.5px] leading-[1.7] text-[#8e0c0c]">
              Use under veterinary supervision. Follow the dose directed by a
              registered veterinarian.
            </p>
          )}

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={`${GMAIL_COMPOSE}&su=${encodeURIComponent(
                "Enquiry about " + product.title
              )}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-brand px-7 py-3.5 text-[15px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              Enquire about this product
            </a>
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="rounded-full border border-[#d9cfc3] px-7 py-3.5 text-[15px] font-semibold transition hover:-translate-y-0.5 hover:bg-white"
            >
              All {product.category}
            </Link>
          </div>
        </section>

        <div className="h-20" />
      </main>

      <SiteFooter />
    </div>
  );
};

export default Description;

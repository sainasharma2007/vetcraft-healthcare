import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import SiteNav from "../utilities/SiteNav";
import SiteFooter from "../utilities/SiteFooter";
import ProductCard from "../utilities/ProductCard";
import { SearchIcon } from "../utilities/Icons";
import { useSearch } from "../../context/SearchContext";

import PageMeta from "../utilities/PageMeta";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const CATEGORIES = ["All", "Animal Feed Supplement", "Medicine"];

const BLURBS = {
  All: "Every product we supply, across both ranges.",
  "Animal Feed Supplement":
    "Minerals, galactagogues, liver tonics and rumen boosters for appetite, milk yield and daily condition.",
  Medicine:
    "Antibiotics, antiparasitics, antispasmodics and flukicides, for treatment under veterinary guidance.",
};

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

const Home = () => {
  const { searchQuery, setSearchQuery } = useSearch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [activeCategory, setActiveCategory] = useState(
    () =>
      categoryFromUrl ||
      sessionStorage.getItem("vetcraft_activeCategory") ||
      "All"
  );
  const restoredScroll = useRef(false);

  /* ---- data ---- */
  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setFailed(false);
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

  /* ---- keep the URL and the active category in step ---- */
  useEffect(() => {
    if (categoryFromUrl && categoryFromUrl !== activeCategory) {
      setActiveCategory(categoryFromUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryFromUrl]);

  useEffect(() => {
    sessionStorage.setItem("vetcraft_activeCategory", activeCategory);
  }, [activeCategory]);

  const chooseCategory = (category) => {
    setActiveCategory(category);
    if (category === "All") setSearchParams({});
    else setSearchParams({ category });
  };

  /* ---- scroll position, throttled ---- */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        sessionStorage.setItem("vetcraft_scrollY", String(window.scrollY));
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (loading || restoredScroll.current) return;
    restoredScroll.current = true;
    const savedY = sessionStorage.getItem("vetcraft_scrollY");
    if (!savedY) return;
    // Wait two frames so images have reserved their space first.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => window.scrollTo(0, parseInt(savedY, 10)))
    );
  }, [loading]);

  /* ---- filtering ---- */
    // Arrived from a "View range" button? Show only that range's tab.
  const visibleCategories =
    categoryFromUrl && CATEGORIES.includes(categoryFromUrl)
      ? [categoryFromUrl]
      : CATEGORIES;
  const term = searchQuery.trim().toLowerCase();
  const filtered = products.filter((p) => {
    const matchesSearch =
      !term ||
      p.title?.toLowerCase().includes(term) ||
      p.category?.toLowerCase().includes(term);
    const matchesCategory =
      activeCategory === "All" || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const openProduct = (product) => {
    sessionStorage.setItem("vetcraft_scrollY", String(window.scrollY));
    navigate(`/productdetails/${product.slug || product._id}`);
  };

  const clearFilters = () => {
    setSearchQuery("");
    chooseCategory("All");
  };

    return (
    <div className="flex min-h-screen flex-col bg-bone text-ink">
      <PageMeta
        title={activeCategory === "All" ? "All products" : activeCategory}
        description={BLURBS[activeCategory] || BLURBS.All}
        path="/products"
      />
      <SiteNav />

      {/* header */}
      <section className="relative overflow-hidden bg-ink text-bone">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-48 -right-28 h-[560px] w-[560px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(204,17,17,0.3) 0%, rgba(204,17,17,0) 65%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-7 sm:py-14">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="cursor-pointer text-sm font-semibold text-muted-dark transition-colors hover:text-brand-light"
          >
            ← Back to home
          </button>

          <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] leading-tight font-bold tracking-[-0.4px]">
            {activeCategory === "All" ? "All products" : activeCategory}
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-[1.7] text-muted-dark">
            {BLURBS[activeCategory] || BLURBS.All}
          </p>
        </div>
      </section>

      {/* filters */}
      <section className="border-b border-line bg-bone">
        <div className="mx-auto max-w-6xl px-5 py-6 sm:px-7">
          <div className="flex flex-wrap items-center gap-4">
            <label className="relative min-w-0 flex-[999_1_260px]">
              <span className="sr-only">Search products</span>
              <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted-soft">
                <SearchIcon />
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products…"
                className="w-full rounded-full border border-line bg-white py-3 pr-4 pl-11 text-[15px] outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
            </label>

            <div className="flex flex-wrap gap-2.5">
                           {visibleCategories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => chooseCategory(cat)}
                    aria-pressed={active}
                    className={
                      "cursor-pointer rounded-full px-5 py-2.5 text-[13px] font-semibold transition " +
                      (active
                        ? "bg-brand text-white shadow-[0_4px_14px_rgba(204,17,17,0.3)]"
                        : "border border-brand/40 bg-white text-brand hover:bg-brand/5")
                    }
                  >
                    {cat === "Animal Feed Supplement" ? "Feed Supplements" : cat}
                  </button>
                );
              })}
            </div>
          </div>

          {!loading && !failed && (
            <p className="mt-4 text-sm text-muted">
              Showing {filtered.length} product
              {filtered.length !== 1 ? "s" : ""}
              {term ? ` matching “${searchQuery.trim()}”` : ""}
            </p>
          )}
        </div>
      </section>

      {/* grid */}
      <section className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-7">
        {loading && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {!loading && failed && (
          <div className="mx-auto max-w-lg rounded-3xl border border-line bg-white p-10 text-center">
            <h2 className="font-display text-2xl font-bold">
              We couldn&apos;t reach the catalogue
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-muted">
              This is a connection problem on our side, not an empty catalogue.
              Please try again in a moment.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 cursor-pointer rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !failed && filtered.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onOpen={openProduct}
              />
            ))}
          </div>
        )}

        {!loading && !failed && filtered.length === 0 && (
          <div className="mx-auto max-w-lg rounded-3xl border border-line bg-white p-10 text-center">
            <h2 className="font-display text-2xl font-bold">
              {products.length === 0
                ? "The catalogue is being updated"
                : "Nothing matches that"}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-muted">
              {products.length === 0
                ? "Please check back shortly, or write to us and we'll send the list."
                : "Try a different word, or clear the filters to see everything."}
            </p>
            {products.length > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 cursor-pointer rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </section>

      <SiteFooter />
    </div>
  );
};

export default Home;

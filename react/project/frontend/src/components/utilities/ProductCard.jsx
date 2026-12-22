import React from "react";

export const firstVariant = (product) =>
  product && product.variants && product.variants.length
    ? product.variants[0]
    : null;

/** Shared product tile — used by the landing page and the catalogue. */
const ProductCard = ({ product, onOpen }) => {
  const isMedicine = product.category === "Medicine";
  const variant = firstVariant(product);
  const extraPacks = product.variants ? product.variants.length - 1 : 0;

  return (
    <button
      type="button"
      onClick={() => onOpen(product)}
      className="block cursor-pointer overflow-hidden rounded-[22px] border border-line bg-white text-left shadow-[0_14px_34px_-24px_rgba(20,17,15,0.45)] transition duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_30px_60px_-20px_rgba(20,17,15,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
    >
      <div className="flex h-44 items-center justify-center bg-bone-dark p-6 sm:h-48">
        <img
          src={product.image || "/logo.png"}
          alt={product.title}
          loading="lazy"
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className="px-5 pt-5 pb-6">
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

        <h3 className="mt-3 font-display text-xl font-bold">{product.title}</h3>

        {product.description && product.description.length > 0 && (
          <p className="mt-2 line-clamp-2 min-h-[44px] text-sm leading-relaxed text-muted">
            {product.description[0]}
          </p>
        )}

        {variant && (
          <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-t border-[#f0e9e0] pt-4">
            <span className="text-lg font-bold text-brand">
              {variant.mrp && variant.mrp.trim() ? variant.mrp : "On request"}
            </span>
            <span className="text-[13px] text-muted-soft">
              {variant.packSize}
            </span>
            {extraPacks > 0 && (
              <span className="text-[12px] text-muted-soft">
                +{extraPacks} more pack{extraPacks > 1 ? "s" : ""}
              </span>
            )}
          </div>
        )}
      </div>
    </button>
  );
};

export default ProductCard;

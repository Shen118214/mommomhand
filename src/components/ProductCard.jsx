import React from 'react';

export default function ProductCard({ product, onSelect }) {
  const secondaryImage =
    product.gallery && product.gallery.length > 1 ? product.gallery[1] : null;

  return (
    <article
      onClick={() => onSelect(product)}
      className="group cursor-pointer flex flex-col"
    >
      {/* Sharp 0px editorial studio frame inspired by Akti Workshop, warmed with Japanese linen ground */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#f2ebe0] border border-[#e6ddd1]/70">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-all duration-700 ease-out ${
            secondaryImage
              ? 'group-hover:opacity-0 group-hover:scale-[1.03]'
              : 'group-hover:scale-[1.04]'
          }`}
        />

        {/* Akti-style hover secondary angle preview */}
        {secondaryImage && (
          <img
            src={secondaryImage}
            alt={`${product.name} 配色與細節`}
            className="absolute inset-0 w-full h-full object-cover opacity-0 scale-[1.02] group-hover:opacity-100 group-hover:scale-100 transition-all duration-700 ease-out"
          />
        )}

        {/* Quiet bottom-right rectangular tag matching Akti's badge placement, in soft Japanese craft ink */}
        {product.tag && (
          <span className="absolute bottom-2.5 right-2.5 bg-[#fffdfa]/92 backdrop-blur-[2px] text-[#634d3e] border border-[#e6ddd1] px-2.5 py-1 text-[10px] tracking-[0.14em]">
            {product.tag}
          </span>
        )}
      </div>

      {/* Centered, uncluttered Akti-style caption & price */}
      <div className="pt-4 pb-1 text-center space-y-1.5 px-1">
        <h3 className="font-serif-jp text-[14px] sm:text-[15px] text-[#2e2722] group-hover:text-[#8f5a3c] transition-colors tracking-[0.06em] line-clamp-1">
          {product.name}
        </h3>
        <p className="font-ui-en text-[13px] text-[#634d3e] tracking-[0.06em]">
          {product.price === 0 ? '色票參考・免費選色' : `NT$ ${product.price.toLocaleString()}`}
        </p>
      </div>
    </article>
  );
}

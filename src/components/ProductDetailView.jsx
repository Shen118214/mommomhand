import React, { useState, useEffect } from 'react';
import { ArrowLeft, Minus, Plus, Check } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductDetailView({
  product,
  allProducts,
  paymentSummary,
  onBack,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
}) {
  const gallery =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.image, './img/色票.png'];

  const [activeImage, setActiveImage] = useState(gallery[0]);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setActiveImage(gallery[0]);
    setQuantity(1);
    setAddedFeedback(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  const relatedProducts = allProducts
    .filter((item) => item.id !== product.id)
    .slice(0, 3);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="max-w-[1140px] mx-auto px-5 sm:px-8 py-10 sm:py-14 animate-fade-up">
      {/* Breadcrumb Back */}
      <button
        type="button"
        onClick={onBack}
        className="mb-8 inline-flex items-center gap-2 text-xs tracking-[0.18em] text-[#8f8174] hover:text-[#2e2722] transition-colors cursor-pointer"
      >
        <ArrowLeft size={15} strokeWidth={1.5} />
        返回所有手作作品
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left: Primary Photo + Real Thumbnail Strip */}
        <div className="lg:col-span-7 space-y-3">
          <div className="aspect-square w-full overflow-hidden bg-[#f2ebe0] border border-[#e6ddd1]">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {gallery.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {gallery.map((imgUrl, idx) => {
                const isSelected = activeImage === imgUrl;
                return (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(imgUrl)}
                    className={`aspect-square overflow-hidden bg-[#f2ebe0] border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#5c4938] opacity-100'
                        : 'border-[#e6ddd1] opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} 預覽 ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Japanese Editorial Product Details */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <div className="space-y-2.5 border-b border-[#e6ddd1] pb-6">
              <div className="flex items-center gap-3">
                <span className="font-ui-en text-[11px] tracking-[0.24em] uppercase text-[#8f5a3c]">
                  {product.subtitle || 'HANDMADE PARACORD CRAFT'}
                </span>
              </div>
              <h1 className="font-serif-jp text-2xl sm:text-[28px] font-medium text-[#2e2722] tracking-[0.08em] leading-snug">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-2.5 pt-2">
                <span className="font-ui-en text-2xl font-medium text-[#5c4938] tracking-wide">
                  {product.price === 0
                    ? '免費選色參考'
                    : `NT$ ${product.price.toLocaleString()}`}
                </span>
                {product.price > 0 && (
                  <span className="text-xs text-[#8f8174] tracking-wider">（含稅）</span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h2 className="text-xs tracking-[0.2em] uppercase text-[#8f8174]">作品介紹</h2>
              <p className="text-sm text-[#4a3e36] leading-[2] tracking-[0.04em] whitespace-pre-wrap">
                {product.description ||
                  '這是一件充滿溫度的手工作品，每一個結繩細節都由創作者親手編織而成。'}
              </p>
            </div>

            {/* Quantity & CTA Buttons */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between border border-[#e6ddd1] bg-[#fffdfa] px-4 py-2.5">
                <span className="text-xs tracking-[0.16em] text-[#634d3e]">數量</span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="減少數量"
                    className="w-7 h-7 flex items-center justify-center text-[#634d3e] hover:bg-[#f2ebe0] transition-colors cursor-pointer"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-6 text-center text-sm font-medium text-[#2e2722]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="增加數量"
                    className="w-7 h-7 flex items-center justify-center text-[#634d3e] hover:bg-[#f2ebe0] transition-colors cursor-pointer"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="w-full border border-[#5c4938] bg-[#fffdfa] text-[#5c4938] py-3.5 text-xs tracking-[0.2em] font-medium hover:bg-[#f2ebe0] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {addedFeedback ? (
                    <>
                      <Check size={15} /> 已加入購物車
                    </>
                  ) : (
                    '加入購物車'
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onBuyNow(product, quantity)}
                  className="w-full bg-[#5c4938] text-[#fffdfa] py-3.5 text-xs tracking-[0.2em] font-medium hover:bg-[#47382b] transition-colors cursor-pointer"
                >
                  立即結帳訂購
                </button>
              </div>
            </div>

            {/* Craft Specifications & Shipping Info */}
            <div className="border-t border-[#e6ddd1] pt-6 space-y-4 text-xs">
              {product.specs && (
                <div className="space-y-3 pb-4 border-b border-[#e6ddd1]">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#8f8174] shrink-0">材質與五金</span>
                    <span className="text-[#2e2722] text-right">{product.specs.material}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#8f8174] shrink-0">尺寸與適用</span>
                    <span className="text-[#2e2722] text-right">{product.specs.length}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#8f8174] shrink-0">製作期程</span>
                    <span className="text-[#2e2722] text-right">{product.specs.leadTime}</span>
                  </div>
                </div>
              )}

              <div className="bg-[#f2ebe0]/65 border border-[#e6ddd1] p-5 space-y-2.5">
                <div className="flex justify-between gap-4">
                  <span className="text-[#8f8174] shrink-0">付款方式</span>
                  <span className="text-[#2e2722] text-right">
                    {paymentSummary || '銀行轉帳 / ATM 匯款、超商／蝦皮店到店取貨付款'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#8f8174] shrink-0">配送運費</span>
                  <span className="text-[#2e2722] text-right">蝦皮店到店 NT$ 45・7-11／全家 NT$ 60（任選 2 件免運）</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#8f8174] shrink-0">客製選色</span>
                  <span className="text-[#2e2722] text-right">結帳時可直接填寫色票編號（01–12）</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Works */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 pt-14 border-t border-[#e6ddd1]">
          <div className="text-center mb-10 space-y-1.5">
            <p className="font-ui-en text-[11px] tracking-[0.25em] uppercase text-[#8f8174]">
              YOU MAY ALSO LIKE
            </p>
            <h2 className="font-serif-jp text-lg text-[#634d3e] tracking-[0.14em]">
              更多手作作品
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

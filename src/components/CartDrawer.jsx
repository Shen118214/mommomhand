import React from 'react';
import { ShoppingBag, Trash2, X, ArrowRight, Minus, Plus } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  cart,
  cartTotal,
  onClose,
  onRemove,
  onUpdateQuantity,
  onProceedToCheckout,
}) {
  if (!isOpen) return null;

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const billableCount = cart.reduce(
    (sum, item) => sum + (item.price > 0 ? item.quantity : 0),
    0
  );
  const qualifiesFreeShipping = billableCount >= 2;

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="購物車"
    >
      <div
        className="absolute inset-0 bg-[#2e2722]/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-[#fffdfa] h-full shadow-2xl flex flex-col animate-drawer-right border-l border-[#e6ddd1]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#e6ddd1] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={18} strokeWidth={1.5} className="text-[#5c4938]" />
            <h2 className="font-serif-jp text-base font-medium tracking-[0.12em] text-[#2e2722]">
              購物車
            </h2>
            {totalCount > 0 && (
              <span className="text-xs text-[#8f8174]">（{totalCount} 件）</span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉購物車"
            className="p-2 text-[#634d3e] hover:bg-[#f2ebe0] transition-colors cursor-pointer"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* Free shipping subtle notice */}
        <div className="px-6 py-2.5 bg-[#f2ebe0]/75 border-b border-[#e6ddd1] text-center text-[11px] tracking-[0.1em] text-[#634d3e]">
          {totalCount === 0
            ? '支援蝦皮店到店 NT$ 45 起・任選 2 件享免運優惠'
            : qualifiesFreeShipping
            ? '已達 2 件免運門檻，結帳自動折抵運費'
            : '再選購 1 件手作作品即可享免運優惠（蝦皮店到店 NT$ 45 起）'}
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center py-20 space-y-3 text-[#8f8174]">
              <ShoppingBag size={36} strokeWidth={1.2} className="mx-auto opacity-35" />
              <p className="font-serif-jp text-sm tracking-[0.12em]">您的購物車目前是空的</p>
              <p className="text-xs tracking-[0.06em]">
                挑選一件溫潤的手作編繩陪伴日常吧
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 pb-6 border-b border-[#e6ddd1]/75 last:border-b-0"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover bg-[#f2ebe0] border border-[#e6ddd1] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="font-serif-jp text-sm text-[#2e2722] tracking-[0.04em] truncate">
                      {item.name}
                    </h4>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      aria-label={`移除 ${item.name}`}
                      className="text-[#96887a] hover:text-[#8f5a3c] transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 size={15} strokeWidth={1.5} />
                    </button>
                  </div>
                  <p className="font-ui-en text-xs text-[#634d3e] mb-3">
                    {item.price === 0 ? '色票參考' : `NT$ ${item.price.toLocaleString()}`}
                  </p>
                  <div className="inline-flex items-center border border-[#e6ddd1] bg-[#faf6f0]">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      aria-label="減少數量"
                      className="w-7 h-7 flex items-center justify-center text-[#634d3e] hover:bg-[#f2ebe0] transition-colors cursor-pointer"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-8 text-center text-xs text-[#2e2722]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      aria-label="增加數量"
                      className="w-7 h-7 flex items-center justify-center text-[#634d3e] hover:bg-[#f2ebe0] transition-colors cursor-pointer"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Proceed to Checkout */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[#e6ddd1] bg-[#faf6f0] space-y-4">
            <div className="space-y-1.5 text-xs text-[#634d3e]">
              <div className="flex justify-between">
                <span>預估運費</span>
                <span>{qualifiesFreeShipping ? '免運費' : 'NT$ 45 起（結帳選擇配送）'}</span>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-[#e6ddd1] text-base font-medium text-[#2e2722]">
                <span className="font-serif-jp tracking-[0.1em]">商品小計</span>
                <span className="font-ui-en text-[#5c4938]">
                  NT$ {cartTotal.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full bg-[#5c4938] text-[#fffdfa] py-3.5 text-xs tracking-[0.2em] font-medium flex items-center justify-center gap-2 hover:bg-[#47382b] transition-colors cursor-pointer"
            >
              前往填寫收件與付款資訊
              <ArrowRight size={15} strokeWidth={1.6} />
            </button>
            <p className="text-[11px] text-[#8f8174] text-center tracking-wide">
              下一步可選擇蝦皮店到店、7-11、全家與指定色票編號
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { X, Copy, Check, Instagram, ClipboardList, ExternalLink } from 'lucide-react';
import { SHOP_CONFIG } from '../data/shopConfig';
import { loadSavedOrders } from './CheckoutView';

export default function OrderLookupModal({ isOpen, onClose }) {
  const [orders, setOrders] = useState([]);
  const [copiedId, setCopiedId] = useState('');

  useEffect(() => {
    if (isOpen) {
      setOrders(loadSavedOrders());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const copyMessage = async (order) => {
    try {
      await navigator.clipboard.writeText(order.formattedMessage);
      setCopiedId(order.id);
      setTimeout(() => setCopiedId(''), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="fixed inset-0 z-[75] bg-[#2e2722]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="我的訂購紀錄"
    >
      <div
        className="bg-[#fffdfa] border border-[#e6ddd1] w-full max-w-xl max-h-[88vh] overflow-y-auto p-6 sm:p-8 space-y-6 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e6ddd1] pb-4">
          <div>
            <p className="font-ui-en text-[10px] tracking-[0.24em] uppercase text-[#8f8174]">
              MY ORDERS
            </p>
            <h2 className="font-serif-jp text-lg text-[#2e2722] tracking-[0.12em]">
              我的訂購紀錄
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉訂購紀錄"
            className="p-1.5 text-[#634d3e] hover:bg-[#f2ebe0] cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-12 space-y-3 text-[#8f8174]">
            <ClipboardList size={32} strokeWidth={1.2} className="mx-auto opacity-40" />
            <p className="font-serif-jp text-sm tracking-[0.1em]">
              此裝置目前尚無訂購紀錄
            </p>
            <p className="text-xs leading-relaxed">
              選好作品並於結帳頁產生訂購單後，明細會自動保存在這裡方便您重看或補傳 IG 私訊。
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-[#faf6f0] border border-[#e6ddd1] p-4 sm:p-5 space-y-3 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e6ddd1] pb-2.5">
                  <div>
                    <p className="font-ui-en text-sm font-semibold text-[#5c4938]">
                      {order.id}
                    </p>
                    <p className="text-[11px] text-[#8f8174]">{order.createdAt}</p>
                  </div>
                  <span className="font-ui-en text-sm font-medium text-[#2e2722]">
                    NT$ {order.total.toLocaleString()}
                  </span>
                </div>

                <div className="space-y-1 text-[#634d3e]">
                  {order.items.map((item, idx) => (
                    <div key={`${order.id}-${idx}`}>
                      <span className="text-[#2e2722]">
                        {item.name} × {item.quantity}
                      </span>
                      {item.customNote && (
                        <span className="block text-[11px] text-[#8f5a3c]">
                          色票／備註：{item.customNote}
                        </span>
                      )}
                    </div>
                  ))}
                  <p className="pt-1 text-[11px]">
                    配送：{order.shippingLabel} — {order.shippingDestination}
                  </p>
                  <p className="text-[11px]">付款：{order.paymentLabel}</p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => copyMessage(order)}
                    className="inline-flex items-center gap-1.5 border border-[#cfc3b3] bg-[#fffdfa] px-3 py-1.5 text-[11px] text-[#5c4938] hover:bg-[#f2ebe0] cursor-pointer"
                  >
                    {copiedId === order.id ? (
                      <>
                        <Check size={12} className="text-[#5e6b52]" /> 已複製
                      </>
                    ) : (
                      <>
                        <Copy size={12} /> 複製訂購單
                      </>
                    )}
                  </button>
                  <a
                    href={SHOP_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#5c4938] text-[#fffdfa] px-3 py-1.5 text-[11px] hover:bg-[#47382b]"
                  >
                    <Instagram size={12} />
                    前往 {SHOP_CONFIG.instagramHandle}
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

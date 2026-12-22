import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Instagram,
  Landmark,
  Palette,
  Package,
  Store,
  Truck,
  X,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import {
  SHOP_CONFIG,
  SHIPPING_METHODS,
  PAYMENT_METHODS,
  formatOrderMessage,
} from '../data/shopConfig';

const ORDERS_STORAGE_KEY = 'mommomhand_my_orders';

function generateLocalOrderId() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `MMH-${y}${m}${d}-${rand}`;
}

export function loadSavedOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalOrder(order) {
  try {
    const existing = loadSavedOrders();
    const updated = [order, ...existing].slice(0, 20);
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage quota errors
  }
}

export default function CheckoutView({ cart, onBack, onOrderCreated }) {
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    instagram: '',
  });
  const [shippingMethod, setShippingMethod] = useState('shopee_spx');
  const [shippingDestination, setShippingDestination] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('bank_transfer');
  const [itemNotes, setItemNotes] = useState({});
  const [orderNote, setOrderNote] = useState('');

  const [showPaletteModal, setShowPaletteModal] = useState(false);
  const [createdOrder, setCreatedOrder] = useState(null);
  const [copiedKey, setCopiedKey] = useState('');

  const selectedShipping =
    SHIPPING_METHODS.find((m) => m.id === shippingMethod) || SHIPPING_METHODS[0];
  const selectedPayment =
    PAYMENT_METHODS.find((m) => m.id === paymentMethod) || PAYMENT_METHODS[0];

  useEffect(() => {
    if (paymentMethod === 'cod' && !selectedShipping.supportsCod) {
      setPaymentMethod('bank_transfer');
    }
  }, [shippingMethod, selectedShipping, paymentMethod]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const billableQty = cart.reduce(
    (sum, item) => sum + (item.price > 0 ? item.quantity : 0),
    0
  );
  const qualifiesFreeShipping =
    selectedShipping.fee === 0 || billableQty >= SHOP_CONFIG.freeShippingMinItems;
  const shippingFee = qualifiesFreeShipping ? 0 : selectedShipping.fee;
  const grandTotal = subtotal + shippingFee;

  const copyText = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 2200);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(''), 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const order = {
      id: generateLocalOrderId(),
      createdAt: new Date().toLocaleString('zh-TW', { hour12: false }),
      customer: {
        name: customer.name.trim(),
        phone: customer.phone.trim(),
        instagram: customer.instagram.trim(),
      },
      shippingMethod: selectedShipping.id,
      shippingLabel: selectedShipping.label,
      shippingDestination: shippingDestination.trim(),
      paymentMethod: selectedPayment.id,
      paymentLabel: selectedPayment.label,
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
        customNote: (itemNotes[item.id] || '').trim(),
      })),
      subtotal,
      shippingFee,
      total: grandTotal,
      orderNote: orderNote.trim(),
    };
    order.formattedMessage = formatOrderMessage(order);

    saveLocalOrder(order);
    setCreatedOrder(order);
    onOrderCreated();
    await copyText(order.formattedMessage, 'orderMessage');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Step 2: Order Ready to Copy & Send via Instagram DM ---
  if (createdOrder) {
    return (
      <div className="max-w-[780px] mx-auto px-5 sm:px-8 py-12 sm:py-16 animate-fade-up">
        <div className="bg-[#fffdfa] border border-[#e6ddd1] p-7 sm:p-12 space-y-8">
          <div className="text-center space-y-3 border-b border-[#e6ddd1] pb-8">
            <CheckCircle2
              size={40}
              strokeWidth={1.3}
              className="mx-auto text-[#5e6b52]"
            />
            <p className="font-ui-en text-[11px] tracking-[0.26em] uppercase text-[#8f8174]">
              ORDER READY TO SEND
            </p>
            <h1 className="font-serif-jp text-2xl sm:text-[26px] text-[#2e2722] tracking-[0.12em]">
              訂購單已整理完成
            </h1>
            <div className="inline-flex items-center gap-2.5 bg-[#faf6f0] border border-[#e6ddd1] px-4 py-2 mt-1">
              <span className="text-xs text-[#8f8174]">訂購編號</span>
              <span className="font-ui-en text-sm font-semibold text-[#5c4938] tracking-wider">
                {createdOrder.id}
              </span>
            </div>
            <p className="text-xs text-[#634d3e] leading-relaxed max-w-md mx-auto">
              已為您自動複製訂購單內容！請點擊下方按鈕前往 Instagram{' '}
              <strong>{SHOP_CONFIG.instagramHandle}</strong> 私訊貼上傳送，媽媽手將盡快回覆確認色票與排單製作。
            </p>
          </div>

          {/* 3-Step Quick Guide */}
          <div className="grid grid-cols-3 gap-3 text-center text-[11px] text-[#634d3e]">
            <div className="bg-[#faf6f0] border border-[#e6ddd1] p-3 space-y-1">
              <span className="font-editorial-en italic text-base text-[#8f5a3c] block">01</span>
              <span>複製下方訂購單</span>
            </div>
            <div className="bg-[#faf6f0] border border-[#e6ddd1] p-3 space-y-1">
              <span className="font-editorial-en italic text-base text-[#8f5a3c] block">02</span>
              <span>開啟 IG 私訊貼上</span>
            </div>
            <div className="bg-[#faf6f0] border border-[#e6ddd1] p-3 space-y-1">
              <span className="font-editorial-en italic text-base text-[#8f5a3c] block">03</span>
              <span>確認色票即排單</span>
            </div>
          </div>

          {/* Copyable Order Text Box */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-jp text-sm text-[#2e2722] tracking-[0.12em]">
                訂購明細（可直接貼至 IG 私訊）
              </h2>
              <button
                type="button"
                onClick={() => copyText(createdOrder.formattedMessage, 'orderMessage')}
                className="inline-flex items-center gap-1.5 border border-[#cfc3b3] bg-[#faf6f0] px-3.5 py-1.5 text-xs text-[#5c4938] hover:bg-[#f2ebe0] transition-colors cursor-pointer"
              >
                {copiedKey === 'orderMessage' ? (
                  <>
                    <Check size={13} className="text-[#5e6b52]" /> 已複製到剪貼簿
                  </>
                ) : (
                  <>
                    <Copy size={13} /> 一鍵複製訂購單
                  </>
                )}
              </button>
            </div>
            <pre className="bg-[#faf6f0] border border-[#e6ddd1] p-5 text-xs text-[#2e2722] leading-[1.9] whitespace-pre-wrap font-sans overflow-x-auto select-all">
              {createdOrder.formattedMessage}
            </pre>
          </div>

          {/* Primary Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => copyText(createdOrder.formattedMessage, 'orderMessage')}
              className="w-full border border-[#5c4938] bg-[#fffdfa] text-[#5c4938] py-3.5 text-xs tracking-[0.18em] font-medium hover:bg-[#f2ebe0] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {copiedKey === 'orderMessage' ? (
                <>
                  <Check size={15} /> 已複製訂購單
                </>
              ) : (
                <>
                  <Copy size={15} /> 再次複製訂購單
                </>
              )}
            </button>
            <a
              href={SHOP_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#5c4938] text-[#fffdfa] py-3.5 text-xs tracking-[0.18em] font-medium hover:bg-[#47382b] transition-colors inline-flex items-center justify-center gap-2"
            >
              <Instagram size={15} />
              前往 {SHOP_CONFIG.instagramHandle} 私訊送出
              <ExternalLink size={13} />
            </a>
          </div>

          <div className="pt-2 text-center space-y-3">
            <p className="text-[11px] text-[#8f8174]">
              此筆明細已自動保存於本機「訂購紀錄」，隨時可於頁首重新查看與複製。
            </p>
            <button
              type="button"
              onClick={onBack}
              className="text-xs tracking-[0.18em] text-[#634d3e] underline underline-offset-4 hover:text-[#2e2722] cursor-pointer"
            >
              返回瀏覽更多手作作品
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- Empty Cart Fallback ---
  if (cart.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-6 py-24 text-center space-y-5">
        <Package size={36} strokeWidth={1.2} className="mx-auto text-[#8f8174]" />
        <h1 className="font-serif-jp text-xl text-[#2e2722] tracking-[0.12em]">
          購物車目前沒有作品
        </h1>
        <button
          type="button"
          onClick={onBack}
          className="bg-[#5c4938] text-[#fffdfa] px-8 py-3 text-xs tracking-[0.2em] hover:bg-[#47382b] cursor-pointer"
        >
          返回瀏覽手作作品
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1140px] mx-auto px-5 sm:px-8 py-10 sm:py-14 animate-fade-up">
      <button
        type="button"
        onClick={onBack}
        className="mb-8 inline-flex items-center gap-2 text-xs tracking-[0.18em] text-[#8f8174] hover:text-[#2e2722] transition-colors cursor-pointer"
      >
        <ArrowLeft size={15} strokeWidth={1.5} />
        返回繼續逛逛
      </button>

      <div className="mb-10 space-y-1.5 border-b border-[#e6ddd1] pb-6">
        <p className="font-ui-en text-[11px] tracking-[0.26em] uppercase text-[#8f8174]">
          BESPOKE ORDER FORM
        </p>
        <h1 className="font-serif-jp text-2xl sm:text-[28px] text-[#2e2722] tracking-[0.12em]">
          填寫收件資訊與色票備註
        </h1>
        <p className="text-xs text-[#8f8174] pt-1">
          填寫完成後系統將自動為您整理訂購單並一鍵複製，貼至 Instagram {SHOP_CONFIG.instagramHandle} 私訊即可完成接單確認。
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-8">
          {/* 1. Customer Contact */}
          <section className="bg-[#fffdfa] border border-[#e6ddd1] p-6 sm:p-8 space-y-5">
            <h2 className="font-serif-jp text-base text-[#2e2722] tracking-[0.12em] border-b border-[#e6ddd1] pb-3">
              1. 收件人聯絡資訊
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs text-[#634d3e]">
                  收件人姓名 <span className="text-[#8f5a3c]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                  placeholder="請填寫真實姓名（超商取貨須核對證件）"
                  className="w-full px-3.5 py-2.5 border border-[#e6ddd1] bg-[#faf6f0] text-sm outline-none focus:border-[#5c4938]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs text-[#634d3e]">
                  聯絡手機 <span className="text-[#8f5a3c]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  placeholder="例：0912-345-678"
                  className="w-full px-3.5 py-2.5 border border-[#e6ddd1] bg-[#faf6f0] text-sm outline-none focus:border-[#5c4938]"
                />
              </div>
              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-xs text-[#634d3e]">
                  您的 Instagram 帳號（選填，方便客製配色核對）
                </label>
                <input
                  type="text"
                  value={customer.instagram}
                  onChange={(e) => setCustomer({ ...customer, instagram: e.target.value })}
                  placeholder="例：@your_ig_handle"
                  className="w-full px-3.5 py-2.5 border border-[#e6ddd1] bg-[#faf6f0] text-sm outline-none focus:border-[#5c4938]"
                />
              </div>
            </div>
          </section>

          {/* 2. Shipping Method */}
          <section className="bg-[#fffdfa] border border-[#e6ddd1] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-[#e6ddd1] pb-3">
              <h2 className="font-serif-jp text-base text-[#2e2722] tracking-[0.12em] flex items-center gap-2">
                <Truck size={16} strokeWidth={1.5} className="text-[#8f5a3c]" />
                2. 選擇配送方式
              </h2>
              <span className="text-[11px] text-[#5e6b52]">
                {qualifiesFreeShipping
                  ? '已符合免運資格'
                  : `滿 ${SHOP_CONFIG.freeShippingMinItems} 件即免運`}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SHIPPING_METHODS.map((method) => {
                const isSelected = shippingMethod === method.id;
                const displayFee =
                  method.fee === 0 || qualifiesFreeShipping ? '免運' : `NT$ ${method.fee}`;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setShippingMethod(method.id)}
                    className={`p-4 border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#5c4938] bg-[#faf6f0]'
                        : 'border-[#e6ddd1] bg-[#fffdfa] hover:border-[#cfc3b3]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-serif-jp text-sm font-medium text-[#2e2722]">
                        {method.label}
                      </span>
                      <span className="font-ui-en text-xs text-[#8f5a3c] font-medium">
                        {displayFee}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#8f8174] leading-relaxed">
                      {method.note}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="space-y-1.5 pt-2">
              <label className="block text-xs text-[#634d3e]">
                {selectedShipping.addressLabel} <span className="text-[#8f5a3c]">*</span>
              </label>
              <input
                type="text"
                required
                value={shippingDestination}
                onChange={(e) => setShippingDestination(e.target.value)}
                placeholder={selectedShipping.addressPlaceholder}
                className="w-full px-3.5 py-2.5 border border-[#e6ddd1] bg-[#faf6f0] text-sm outline-none focus:border-[#5c4938]"
              />
            </div>
          </section>

          {/* 3. Payment Method */}
          <section className="bg-[#fffdfa] border border-[#e6ddd1] p-6 sm:p-8 space-y-5">
            <h2 className="font-serif-jp text-base text-[#2e2722] tracking-[0.12em] border-b border-[#e6ddd1] pb-3">
              3. 希望付款方式
            </h2>

            <div className="space-y-3">
              {PAYMENT_METHODS.map((pm) => {
                const disabled = pm.requiresCodShipping && !selectedShipping.supportsCod;
                const isSelected = paymentMethod === pm.id;
                return (
                  <button
                    key={pm.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`w-full p-4 border text-left transition-all flex items-start gap-3.5 ${
                      disabled
                        ? 'opacity-45 cursor-not-allowed border-[#e6ddd1] bg-[#faf6f0]'
                        : isSelected
                        ? 'border-[#5c4938] bg-[#faf6f0] cursor-pointer'
                        : 'border-[#e6ddd1] bg-[#fffdfa] hover:border-[#cfc3b3] cursor-pointer'
                    }`}
                  >
                    <span className="mt-0.5 text-[#5c4938]">
                      {pm.id === 'cod' ? (
                        <Store size={17} strokeWidth={1.5} />
                      ) : (
                        <Landmark size={17} strokeWidth={1.5} />
                      )}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-serif-jp text-sm font-medium text-[#2e2722]">
                          {pm.label}
                        </span>
                        <span className="text-[10px] tracking-wider px-2 py-0.5 bg-[#f2ebe0] text-[#634d3e] border border-[#e6ddd1]">
                          {pm.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#8f8174] leading-relaxed">
                        {disabled
                          ? '請先於上方選擇「蝦皮店到店」、「7-11」或「全家店到店」方可使用取貨付款。'
                          : pm.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 4. Color Swatch Notes */}
          <section className="bg-[#fffdfa] border border-[#e6ddd1] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[#e6ddd1] pb-3">
              <h2 className="font-serif-jp text-base text-[#2e2722] tracking-[0.12em] flex items-center gap-2">
                <Palette size={16} strokeWidth={1.5} className="text-[#8f5a3c]" />
                4. 客製色票編號與訂單備註
              </h2>
              <button
                type="button"
                onClick={() => setShowPaletteModal(true)}
                className="text-xs text-[#8f5a3c] underline underline-offset-4 hover:text-[#5c4938] cursor-pointer"
              >
                開啟 12 色色票對照圖
              </button>
            </div>

            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="space-y-1.5">
                  <label className="block text-xs text-[#2e2722]">
                    {item.name}（× {item.quantity}）— 指定色號／長度
                  </label>
                  <input
                    type="text"
                    value={itemNotes[item.id] || ''}
                    onChange={(e) =>
                      setItemNotes({ ...itemNotes, [item.id]: e.target.value })
                    }
                    placeholder="選填：例如「01 莫蘭迪紫 + 05 天空藍、長度 120cm」"
                    className="w-full px-3.5 py-2.5 border border-[#e6ddd1] bg-[#faf6f0] text-xs outline-none focus:border-[#5c4938]"
                  />
                </div>
              ))}

              <div className="space-y-1.5 pt-2">
                <label className="block text-xs text-[#634d3e]">
                  整筆訂單備註（送禮包裝、婚禮小物日期等）
                </label>
                <textarea
                  rows={3}
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="如有送禮需求、希望收件時間或其他客製細節，歡迎寫在這裡"
                  className="w-full px-3.5 py-2.5 border border-[#e6ddd1] bg-[#faf6f0] text-xs outline-none focus:border-[#5c4938]"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Sticky Order Summary */}
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-44 bg-[#fffdfa] border border-[#e6ddd1] p-6 sm:p-8 space-y-6">
            <h2 className="font-serif-jp text-base text-[#2e2722] tracking-[0.12em] border-b border-[#e6ddd1] pb-3">
              訂購摘要
            </h2>

            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3.5 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 object-cover bg-[#f2ebe0] border border-[#e6ddd1] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-serif-jp text-xs text-[#2e2722] truncate">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#8f8174] mt-0.5">
                      數量：{item.quantity}
                    </p>
                  </div>
                  <span className="font-ui-en text-xs text-[#5c4938] shrink-0">
                    {item.price === 0
                      ? '色票參考'
                      : `NT$ ${(item.price * item.quantity).toLocaleString()}`}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-[#e6ddd1] pt-4 space-y-2.5 text-xs text-[#634d3e]">
              <div className="flex justify-between">
                <span>商品小計</span>
                <span className="font-ui-en">NT$ {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>運費（{selectedShipping.label}）</span>
                <span className="font-ui-en">
                  {shippingFee === 0 ? (
                    <span className="text-[#5e6b52] font-medium">免運費</span>
                  ) : (
                    `NT$ ${shippingFee}`
                  )}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-[#e6ddd1] text-base font-medium text-[#2e2722]">
                <span className="font-serif-jp tracking-[0.1em]">預估總計</span>
                <span className="font-ui-en text-lg text-[#5c4938]">
                  NT$ {grandTotal.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#5c4938] text-[#fffdfa] py-4 text-xs tracking-[0.2em] font-medium hover:bg-[#47382b] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Instagram size={15} />
              產生訂購單並複製（NT$ {grandTotal.toLocaleString()}）
            </button>

            <p className="text-[11px] text-[#8f8174] leading-relaxed text-center">
              點擊後會自動複製完整明細，貼到 IG {SHOP_CONFIG.instagramHandle} 私訊送出即完成訂購。
            </p>
          </div>
        </aside>
      </form>

      {/* Color Swatch Reference Lightbox */}
      {showPaletteModal && (
        <div
          className="fixed inset-0 z-[80] bg-[#2e2722]/60 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setShowPaletteModal(false)}
        >
          <div
            className="bg-[#fffdfa] border border-[#e6ddd1] max-w-lg w-full p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif-jp text-sm text-[#2e2722] tracking-[0.12em]">
                MOMMOMHAND 專屬傘繩色票（01–12）
              </h3>
              <button
                type="button"
                onClick={() => setShowPaletteModal(false)}
                className="p-1 text-[#634d3e] hover:text-[#2e2722] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src="./img/色票.png"
              alt="專屬色票對照表"
              className="w-full h-auto border border-[#e6ddd1]"
            />
            <p className="text-xs text-[#8f8174] text-center">
              可挑選單色或任意 2 色混編，於結帳頁色號欄位填寫編號即可。
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

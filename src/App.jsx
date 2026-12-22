import React, { useState, useEffect, useMemo } from 'react';
import {
  ShoppingBag,
  Search,
  Instagram,
  Menu,
  X,
  ArrowUp,
  ClipboardList,
} from 'lucide-react';
import { INITIAL_PRODUCTS, CATEGORIES, CRAFT_STEPS } from './data/products';
import { SHOP_CONFIG, PAYMENT_METHODS } from './data/shopConfig';
import { BraidedKnotMark, CraftHouseMark, CraftSeal } from './components/Icons';
import HeroSlideshow from './components/HeroSlideshow';
import ProductCard from './components/ProductCard';
import ProductDetailView from './components/ProductDetailView';
import CartDrawer from './components/CartDrawer';
import CheckoutView from './components/CheckoutView';
import OrderLookupModal from './components/OrderLookupModal';

function App() {
  const products = INITIAL_PRODUCTS;
  const paymentSummary = PAYMENT_METHODS.map((m) => m.label).join('、');

  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    document.title = 'MOMMOMHAND 媽媽手｜手作編織傘繩・日系生活配件';
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 60);
      setShowBackToTop(y > 520);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || (item.category || 'custom') === activeCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchQuery]);

  const productById = (id) => products.find((p) => p.id === id) || products[0];

  const scrollToSection = (sectionId, categoryKey) => {
    setSelectedProduct(null);
    setShowCheckout(false);
    setIsMobileMenuOpen(false);
    if (categoryKey) {
      setActiveCategory(categoryKey);
    }
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        const yOffset = -150;
        const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }, 60);
  };

  // Cart Actions
  const addToCart = (product, qty = 1, openDrawer = true) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateCartQuantity = (id, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const openCheckoutPage = () => {
    setIsCartOpen(false);
    setSelectedProduct(null);
    setShowCheckout(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBuyNow = (product, qty = 1) => {
    addToCart(product, qty, false);
    openCheckoutPage();
  };

  const openHome = () => {
    setSelectedProduct(null);
    setShowCheckout(false);
    setActiveCategory('all');
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isHomeView = !selectedProduct && !showCheckout;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Wrapper for Announcement Bar + Shrinking Editorial Header */}
      <div className="sticky top-0 z-50">
        {/* 1. Announcement Bar */}
        <div className="bg-[#5c4938] text-[#faf6f0] text-[11px] sm:text-xs tracking-[0.14em] py-2.5 px-4 text-center">
          <span>
            手作接單製作中｜支援蝦皮店到店 NT$ 45 起・全館任選 2 件享「免運」優惠
          </span>
        </div>

        {/* 2. Shrinking 3-Tier Editorial Header */}
        <header
          className={`bg-[#fffdfa]/95 backdrop-blur-md border-b border-[#e6ddd1] transition-all duration-300 ${
            isScrolled ? 'shadow-[0_4px_20px_rgba(46,39,34,0.04)]' : ''
          }`}
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
            {/* Desktop 3-Tier Header */}
            <div className="hidden md:block">
              {/* Row 1: Utility Bar */}
              <div
                className={`flex items-center justify-between transition-all duration-300 ${
                  isScrolled ? 'h-10' : 'h-11'
                }`}
              >
                <div className="flex items-center gap-4 text-[11px] tracking-[0.16em] text-[#8f8174] font-ui-en">
                  <span>HANDMADE IN TAIWAN</span>
                  <span className="text-[#d4c7b7]">|</span>
                  <span>繁體中文 · NT$</span>
                </div>

                <div className="flex items-center gap-4">
                  {/* Inline underlined search field */}
                  <div className="relative flex items-center border-b border-[#cfc3b3] focus-within:border-[#5c4938] transition-colors pb-0.5">
                    <input
                      id="desktop-search-input"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        if (selectedProduct || showCheckout) {
                          setSelectedProduct(null);
                          setShowCheckout(false);
                        }
                      }}
                      placeholder="搜尋作品"
                      className="bg-transparent text-xs text-[#2e2722] placeholder:text-[#a6988a] outline-none w-28 focus:w-40 transition-all duration-300"
                    />
                    {searchQuery ? (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="清除搜尋"
                        className="text-[#8f8174] hover:text-[#2e2722] cursor-pointer"
                      >
                        <X size={13} />
                      </button>
                    ) : (
                      <Search size={13} strokeWidth={1.6} className="text-[#8f8174]" />
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsOrderHistoryOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.12em] text-[#634d3e] hover:text-[#2e2722] transition-colors cursor-pointer"
                  >
                    <ClipboardList size={14} strokeWidth={1.5} />
                    訂購紀錄
                  </button>

                  <a
                    href={SHOP_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="MOMMOMHAND Instagram"
                    className="p-1.5 text-[#2e2722] hover:text-[#8f5a3c] transition-colors"
                  >
                    <Instagram size={17} strokeWidth={1.5} />
                  </a>

                  <button
                    type="button"
                    onClick={() => setIsCartOpen(true)}
                    aria-label="開啟購物車"
                    className="relative p-1.5 text-[#2e2722] hover:text-[#8f5a3c] transition-colors cursor-pointer"
                  >
                    <ShoppingBag size={18} strokeWidth={1.5} />
                    {cartItemCount > 0 && (
                      <span className="absolute -top-0.5 -right-1 bg-[#8f5a3c] text-[#fffdfa] text-[10px] min-w-[17px] h-[17px] px-1 flex items-center justify-center rounded-full">
                        {cartItemCount}
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* Row 2: Centered Japanese Craft Wordmark */}
              <div
                className={`flex flex-col items-center justify-center overflow-hidden transition-all duration-300 ${
                  isScrolled ? 'py-1.5' : 'py-4'
                }`}
              >
                <button
                  type="button"
                  onClick={openHome}
                  className="group flex flex-col items-center cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 text-[#2e2722]">
                    <BraidedKnotMark
                      className={`text-[#8f5a3c] transition-all duration-300 ${
                        isScrolled ? 'w-5 h-5' : 'w-6 h-6'
                      }`}
                    />
                    <span
                      className={`font-editorial-en tracking-[0.26em] font-medium uppercase transition-all duration-300 ${
                        isScrolled ? 'text-xl' : 'text-[28px]'
                      }`}
                    >
                      MOMMOMHAND
                    </span>
                  </div>
                  {!isScrolled && (
                    <span className="font-serif-jp text-[11px] tracking-[0.28em] text-[#8f8174] mt-1">
                      媽媽手｜手作｜編織傘繩
                    </span>
                  )}
                </button>
              </div>

              {/* Row 3: Centered Primary Navigation */}
              <nav
                aria-label="主要導覽"
                className="flex items-center justify-center gap-8 pb-3.5 pt-1 text-[12px] tracking-[0.16em] text-[#2e2722]"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('collection-shelf', 'all')}
                  className={`nav-link-underline cursor-pointer ${
                    activeCategory === 'all' && isHomeView
                      ? 'active text-[#5c4938] font-medium'
                      : 'hover:text-[#5c4938]'
                  }`}
                >
                  所有作品
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('collection-shelf', 'sling')}
                  className={`nav-link-underline cursor-pointer ${
                    activeCategory === 'sling' && isHomeView
                      ? 'active text-[#5c4938] font-medium'
                      : 'hover:text-[#5c4938]'
                  }`}
                >
                  手機與隨身
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('collection-shelf', 'drink')}
                  className={`nav-link-underline cursor-pointer ${
                    activeCategory === 'drink' && isHomeView
                      ? 'active text-[#5c4938] font-medium'
                      : 'hover:text-[#5c4938]'
                  }`}
                >
                  飲品提繩
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('lookbook-custom', 'custom')}
                  className={`nav-link-underline cursor-pointer ${
                    activeCategory === 'custom' && isHomeView
                      ? 'active text-[#5c4938] font-medium'
                      : 'hover:text-[#5c4938]'
                  }`}
                >
                  婚禮與客製色票
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('craft-process')}
                  className="nav-link-underline hover:text-[#5c4938] cursor-pointer"
                >
                  訂製流程
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('about-section')}
                  className="nav-link-underline hover:text-[#5c4938] cursor-pointer"
                >
                  品牌故事與寄賣
                </button>
              </nav>
            </div>

            {/* Mobile Single-Row Clean Header */}
            <div className="md:hidden h-14 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="開啟選單"
                className="p-2 -ml-2 text-[#2e2722] cursor-pointer"
              >
                {isMobileMenuOpen ? (
                  <X size={20} strokeWidth={1.5} />
                ) : (
                  <Menu size={20} strokeWidth={1.5} />
                )}
              </button>

              <button
                type="button"
                onClick={openHome}
                className="flex items-center gap-1.5 text-[#2e2722] min-w-0 cursor-pointer"
              >
                <BraidedKnotMark className="w-4 h-4 text-[#8f5a3c] shrink-0" />
                <span className="font-editorial-en text-base tracking-[0.2em] font-medium truncate">
                  MOMMOMHAND
                </span>
              </button>

              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => setIsOrderHistoryOpen(true)}
                  aria-label="訂購紀錄"
                  className="p-2 text-[#2e2722] cursor-pointer"
                >
                  <ClipboardList size={17} strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  aria-label="開啟購物車"
                  className="relative p-2 -mr-1 text-[#2e2722] cursor-pointer"
                >
                  <ShoppingBag size={18} strokeWidth={1.5} />
                  {cartItemCount > 0 && (
                    <span className="absolute top-0.5 right-0.5 bg-[#8f5a3c] text-[#fffdfa] text-[9px] w-4 h-4 flex items-center justify-center rounded-full">
                      {cartItemCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Dropdown Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-[#fffdfa] border-t border-[#e6ddd1] px-6 py-5 space-y-4 animate-fade-up">
              <div className="flex items-center border-b border-[#cfc3b3] pb-1.5">
                <Search size={14} className="text-[#8f8174] mr-2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSelectedProduct(null);
                    setShowCheckout(false);
                  }}
                  placeholder="搜尋手作作品..."
                  className="w-full bg-transparent text-xs text-[#2e2722] outline-none"
                />
              </div>
              <div className="flex flex-col space-y-3 text-xs tracking-[0.18em] text-[#2e2722]">
                <button
                  type="button"
                  onClick={() => scrollToSection('collection-shelf', 'all')}
                  className="text-left py-1"
                >
                  所有作品
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('collection-shelf', 'sling')}
                  className="text-left py-1"
                >
                  手機與隨身
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('collection-shelf', 'drink')}
                  className="text-left py-1"
                >
                  飲品提繩
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('lookbook-custom', 'custom')}
                  className="text-left py-1"
                >
                  婚禮與客製色票
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('craft-process')}
                  className="text-left py-1"
                >
                  訂製流程
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('about-section')}
                  className="text-left py-1"
                >
                  品牌故事與寄賣
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsOrderHistoryOpen(true);
                  }}
                  className="text-left py-1 text-[#8f5a3c]"
                >
                  我的訂購紀錄
                </button>
                <a
                  href={SHOP_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 pt-2 border-t border-[#e6ddd1] text-[#634d3e]"
                >
                  <Instagram size={15} /> Follow {SHOP_CONFIG.instagramHandle}
                </a>
              </div>
            </div>
          )}
        </header>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {showCheckout ? (
          <CheckoutView
            cart={cart}
            onBack={() => setShowCheckout(false)}
            onOrderCreated={() => setCart([])}
          />
        ) : selectedProduct ? (
          <ProductDetailView
            product={selectedProduct}
            allProducts={products}
            paymentSummary={paymentSummary}
            onBack={() => setSelectedProduct(null)}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddToCart={(p, qty) => addToCart(p, qty, true)}
            onBuyNow={handleBuyNow}
          />
        ) : (
          <>
            {/* SECTION 0: Full-Bleed Editorial Hero Slideshow */}
            <HeroSlideshow
              onExplore={() => scrollToSection('collection-shelf', 'all')}
            />

            {/* SECTION 1: Editorial Lookbook Collage I */}
            <section
              id="lookbook-daily"
              className="max-w-[1140px] mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-8"
              aria-label="日常編織形象集"
            >
              <div className="text-center mb-10 space-y-1.5">
                <p className="font-ui-en text-[11px] tracking-[0.28em] uppercase text-[#8f8174]">
                  LOOKBOOK 01 · EVERYDAY WEAVE
                </p>
                <h2 className="font-serif-jp text-lg sm:text-xl text-[#634d3e] tracking-[0.18em]">
                  日常的編織風景
                </h2>
              </div>

              <div className="space-y-2.5 sm:space-y-3">
                {/* Row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(productById(1))}
                    className="group relative aspect-square overflow-hidden bg-[#f2ebe0] cursor-pointer text-left"
                  >
                    <img
                      src="./img/手機編繩.png"
                      alt="MOMMOMHAND 手機編繩實搭"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#2e2722]/55 via-[#2e2722]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="font-serif-jp text-xs tracking-[0.18em] text-[#fffdfa]">
                        MOMMOMHAND 手機編繩 — 查看作品
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedProduct(productById(2))}
                    className="group relative aspect-square overflow-hidden bg-[#f2ebe0] cursor-pointer text-left"
                  >
                    <img
                      src="./img/胖胖杯提繩.png"
                      alt="胖胖杯提繩實拍"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#2e2722]/55 via-[#2e2722]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="font-serif-jp text-xs tracking-[0.18em] text-[#fffdfa]">
                        胖胖杯提繩 — 查看作品
                      </span>
                    </div>
                  </button>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(productById(3))}
                    className="group relative aspect-square overflow-hidden bg-[#f2ebe0] cursor-pointer text-left"
                  >
                    <img
                      src="./img/飲料提繩.png"
                      alt="飲料提繩戶外實拍"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#2e2722]/55 via-[#2e2722]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="font-serif-jp text-xs tracking-[0.18em] text-[#fffdfa]">
                        飲料提繩 — 查看作品
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedProduct(productById(4))}
                    className="group relative aspect-square overflow-hidden bg-[#f2ebe0] cursor-pointer text-left"
                  >
                    <img
                      src="./img/鑰匙圈.png"
                      alt="精緻編織鑰匙圈排色"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#2e2722]/55 via-[#2e2722]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="font-serif-jp text-xs tracking-[0.18em] text-[#fffdfa]">
                        精緻編織鑰匙圈 — 查看作品
                      </span>
                    </div>
                  </button>
                </div>

                {/* Row 3: Market Stall Centerpiece */}
                <div className="relative aspect-[4/4] sm:aspect-[16/12] w-full overflow-hidden bg-[#f2ebe0]">
                  <img
                    src="./img/客製化手作.png"
                    alt="MOMMOMHAND 媽媽手手作市集木牌與傘繩作品"
                    className="w-full h-full object-cover object-[50%_72%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2e2722]/50 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8 bg-[#fffdfa]/92 backdrop-blur-sm border border-[#e6ddd1] px-5 py-3.5 max-w-xs sm:max-w-sm">
                    <p className="font-ui-en text-[10px] tracking-[0.24em] uppercase text-[#8f5a3c] mb-1">
                      HANDCRAFT MARKET · 2026
                    </p>
                    <p className="font-serif-jp text-sm text-[#2e2722] tracking-[0.1em] leading-relaxed">
                      陽光下的手作市集，親手摸得到每一條傘繩的紮實紋理。
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 2: Curated Product Showcase Shelf */}
            <section
              id="collection-shelf"
              className="max-w-[1140px] mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-12"
            >
              <div className="text-center mb-10 space-y-2">
                <p className="font-ui-en text-[11px] tracking-[0.28em] uppercase text-[#8f8174]">
                  CURATED COLLECTIONS
                </p>
                <h2 className="font-serif-jp text-xl sm:text-2xl text-[#634d3e] tracking-[0.16em]">
                  經典手作系列
                </h2>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 mb-12 border-b border-[#e6ddd1] pb-4">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setActiveCategory(cat.key)}
                      className={`nav-link-underline text-xs sm:text-[13px] tracking-[0.16em] pb-1 transition-colors cursor-pointer ${
                        isActive
                          ? 'active text-[#5c4938] font-medium'
                          : 'text-[#8f8174] hover:text-[#2e2722]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {searchQuery.trim() && (
                <div className="flex items-center justify-between mb-8 px-4 py-2.5 bg-[#f2ebe0]/70 border border-[#e6ddd1] text-xs text-[#634d3e]">
                  <span>
                    搜尋「{searchQuery}」：共找到 {filteredProducts.length} 件作品
                  </span>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="underline hover:text-[#2e2722] cursor-pointer"
                  >
                    顯示全部
                  </button>
                </div>
              )}

              {filteredProducts.length === 0 ? (
                <div className="text-center py-16 text-[#8f8174] space-y-3">
                  <p className="font-serif-jp text-sm tracking-[0.12em]">
                    目前沒有符合條件的作品
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('all');
                      setSearchQuery('');
                    }}
                    className="text-xs tracking-[0.18em] underline text-[#5c4938] cursor-pointer"
                  >
                    檢視全部手作作品
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-14">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onSelect={(p) => setSelectedProduct(p)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* SECTION 3: Editorial Lookbook Collage II */}
            <section
              id="lookbook-custom"
              className="max-w-[1140px] mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-8"
              aria-label="婚禮小物與色票形象集"
            >
              <div className="text-center mb-10 space-y-1.5">
                <p className="font-ui-en text-[11px] tracking-[0.28em] uppercase text-[#8f8174]">
                  LOOKBOOK 02 · GIFTS &amp; COLOR PALETTE
                </p>
                <h2 className="font-serif-jp text-lg sm:text-xl text-[#634d3e] tracking-[0.18em]">
                  專屬色票與贈禮溫度
                </h2>
              </div>

              <div className="space-y-2.5 sm:space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(productById(5))}
                    className="group relative aspect-square overflow-hidden bg-[#f2ebe0] cursor-pointer text-left"
                  >
                    <img
                      src="./img/婚禮小物.png"
                      alt="婚禮小物與客製化禮盒包裝"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#2e2722]/55 via-[#2e2722]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="font-serif-jp text-xs tracking-[0.18em] text-[#fffdfa]">
                        婚禮小物 / 客製化手作 — 查看詳情
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedProduct(productById(6))}
                    className="group relative aspect-square overflow-hidden bg-[#fffdfa] border border-[#e6ddd1]/70 cursor-pointer text-left"
                  >
                    <img
                      src="./img/色票.png"
                      alt="MOMMOMHAND 專屬傘繩色票選擇"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#2e2722]/55 via-[#2e2722]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="font-serif-jp text-xs tracking-[0.18em] text-[#fffdfa]">
                        專屬色票選擇 — 瀏覽 12 款色號
                      </span>
                    </div>
                  </button>
                </div>

                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f2ebe0]">
                  <img
                    src="./img/lookbook-atelier.jpg"
                    alt="日系手作編織傘繩與酒紅緞帶牛皮紙禮盒平拍"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </section>

            {/* SECTION 4: Craft Ordering Process */}
            <section
              id="craft-process"
              className="max-w-[1140px] mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-8"
            >
              <div className="bg-[#fffdfa] border border-[#e6ddd1] px-6 sm:px-12 py-12 sm:py-16">
                <div className="text-center mb-12 space-y-1.5">
                  <p className="font-ui-en text-[11px] tracking-[0.28em] uppercase text-[#8f8174]">
                    BESPOKE ORDER GUIDE
                  </p>
                  <h2 className="font-serif-jp text-lg sm:text-xl text-[#634d3e] tracking-[0.18em]">
                    客製手作訂製流程
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#e6ddd1]">
                  {CRAFT_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="lg:px-7 first:lg:pl-2 last:lg:pr-2 space-y-3 text-center sm:text-left"
                    >
                      <span className="font-editorial-en text-2xl italic text-[#8f5a3c] block">
                        {item.step}
                      </span>
                      <h3 className="font-serif-jp text-sm font-medium text-[#2e2722] tracking-[0.12em]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#634d3e] leading-[1.9] tracking-[0.04em]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTION 5: About MOMMOMHAND */}
            <section
              id="about-section"
              className="max-w-[760px] mx-auto px-6 pt-20 sm:pt-24 pb-20 text-center"
            >
              <div className="border-t border-[#e6ddd1] pt-16 space-y-9">
                <div className="flex flex-col items-center space-y-4">
                  <CraftSeal text="手作" />
                  <p className="font-ui-en text-[11px] tracking-[0.3em] uppercase text-[#8f8174]">
                    ABOUT MOMMOMHAND
                  </p>
                </div>

                <p className="font-serif-jp text-lg sm:text-[22px] text-[#2e2722] leading-[2.1] tracking-[0.12em]">
                  簡潔有質感的編織美學，
                  <br />
                  手作將溫暖的生活配件傳遞給你。
                </p>

                <div className="w-8 h-px bg-[#cfc3b3] mx-auto" />

                <div className="space-y-2.5 text-sm text-[#634d3e] leading-loose tracking-[0.08em]">
                  <p>2025 孕育新生命來到宇宙裡 ♡</p>
                  <p>2026 開放客製訂單與出沒市集</p>
                </div>

                <div className="w-8 h-px bg-[#cfc3b3] mx-auto" />

                <div className="space-y-2">
                  <p className="inline-flex items-center gap-1.5 text-xs text-[#8f8174] tracking-[0.2em]">
                    <CraftHouseMark className="w-3.5 h-3.5 text-[#8f5a3c]" />
                    寄賣所
                  </p>
                  <div>
                    <a
                      href={SHOP_CONFIG.consignmentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-ui-en text-sm tracking-[0.08em] text-[#2e2722] border-b border-[#cfc3b3] pb-0.5 hover:border-[#8f5a3c] hover:text-[#8f5a3c] transition-colors"
                    >
                      {SHOP_CONFIG.consignmentHandle}
                    </a>
                  </div>
                </div>

                <div className="w-8 h-px bg-[#cfc3b3] mx-auto" />

                <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-[#8f8174] tracking-[0.08em]">
                  <span>#媽媽手傘繩編織</span>
                  <span>#節日禮物</span>
                  <span>#婚禮小物</span>
                  <span>#客製化</span>
                </div>

                <div className="pt-4 space-y-4">
                  <a
                    href={SHOP_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-col items-center gap-2 text-[#634d3e] hover:text-[#2e2722] transition-colors"
                  >
                    <span className="w-10 h-10 rounded-full bg-[#5c4938] text-[#fffdfa] flex items-center justify-center hover:bg-[#8f5a3c] transition-colors">
                      <Instagram size={17} strokeWidth={1.6} />
                    </span>
                    <span className="font-ui-en text-[10px] tracking-[0.24em] uppercase">
                      FOLLOW {SHOP_CONFIG.instagramHandle}
                    </span>
                  </a>
                  <p className="text-[10px] text-[#a6988a] tracking-[0.32em] uppercase">
                    MOMMOMHAND 商標註冊
                  </p>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* SECTION 6: Clean 4-Column Editorial Footer */}
      <footer className="bg-[#fffdfa] border-t border-[#e6ddd1] text-[#634d3e] mt-8">
        <div className="max-w-[1140px] mx-auto px-6 py-14 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-xs leading-relaxed">
            <div className="space-y-4">
              <h3 className="font-ui-en text-[11px] font-semibold tracking-[0.22em] uppercase text-[#2e2722]">
                CONTACT US
              </h3>
              <div className="space-y-1.5 text-[#634d3e]">
                <p className="font-serif-jp text-[#2e2722] text-[13px] tracking-[0.08em]">
                  MOMMOMHAND 媽媽手
                </p>
                <p>手作｜編織傘繩生活配件</p>
                <p>
                  寄賣空間：
                  <a
                    href={SHOP_CONFIG.consignmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#cfc3b3] hover:text-[#8f5a3c]"
                  >
                    {SHOP_CONFIG.consignmentHandle}
                  </a>
                </p>
                <p>Instagram：{SHOP_CONFIG.instagramHandle}</p>
              </div>
              <div className="pt-1 flex items-center gap-2.5">
                <a
                  href={SHOP_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-[#5c4938] text-[#fffdfa] flex items-center justify-center hover:bg-[#8f5a3c] transition-colors"
                >
                  <Instagram size={14} />
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-ui-en text-[11px] font-semibold tracking-[0.22em] uppercase text-[#2e2722]">
                SHOP COLLECTIONS
              </h3>
              <ul className="space-y-2.5">
                {products.slice(0, 6).map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setShowCheckout(false);
                        setSelectedProduct(item);
                      }}
                      className="hover:text-[#2e2722] transition-colors text-left cursor-pointer"
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-ui-en text-[11px] font-semibold tracking-[0.22em] uppercase text-[#2e2722]">
                SHIPPING &amp; PAYMENT
              </h3>
              <ul className="space-y-2.5 text-[#634d3e]">
                <li>配送：蝦皮店到店 NT$ 45・7-11／全家 NT$ 60・宅配 NT$ 80</li>
                <li>優惠：全館任選 2 件享免運（自取免運）</li>
                <li>付款：{paymentSummary}</li>
                <li>手工接單製作：約 3–7 個工作天</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-ui-en text-[11px] font-semibold tracking-[0.22em] uppercase text-[#2e2722]">
                CUSTOMER SERVICE
              </h3>
              <p className="text-[#634d3e] leading-[1.9]">
                每件作品皆由雙手編織而成，傘繩結紋與長度可能略有 ±0.5 cm 手作誤差，正是獨一無二的溫度印記。
              </p>
              <div className="flex flex-col items-start gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsOrderHistoryOpen(true)}
                  className="text-[11px] tracking-[0.14em] text-[#5c4938] hover:text-[#2e2722] underline underline-offset-4 cursor-pointer"
                >
                  查看本機訂購紀錄
                </button>
                <a
                  href={SHOP_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] tracking-[0.14em] text-[#8f8174] hover:text-[#2e2722] underline underline-offset-4"
                >
                  Instagram 客製私訊諮詢
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#e6ddd1] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8f8174] tracking-[0.12em]">
            <div className="flex items-center gap-4 font-ui-en">
              <span>NT$ TWD</span>
              <span className="text-[#d4c7b7]">|</span>
              <span>繁體中文</span>
            </div>
            <p className="text-center sm:text-right">
              © 2026 MOMMOMHAND 媽媽手｜用心製作，傳遞美好生活
            </p>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        cartTotal={cartTotal}
        onClose={() => setIsCartOpen(false)}
        onRemove={removeFromCart}
        onUpdateQuantity={updateCartQuantity}
        onProceedToCheckout={openCheckoutPage}
      />

      {/* Local Order History Modal */}
      <OrderLookupModal
        isOpen={isOrderHistoryOpen}
        onClose={() => setIsOrderHistoryOpen(false)}
      />

      {/* Floating Back-to-Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="回到頂部"
          className="fixed right-5 bottom-6 z-40 w-10 h-10 bg-[#fffdfa]/90 border border-[#d4c7b7] text-[#5c4938] flex items-center justify-center shadow-sm hover:bg-[#5c4938] hover:text-[#fffdfa] transition-colors cursor-pointer"
        >
          <ArrowUp size={16} strokeWidth={1.6} />
        </button>
      )}
    </div>
  );
}

export default App;

export const SHOP_CONFIG = {
  brandName: 'MOMMOMHAND 媽媽手',
  instagramHandle: '@mommomhand',
  instagramUrl: 'https://www.instagram.com/mommomhand/',
  consignmentHandle: '@tousouthwind_cafe',
  consignmentUrl: 'https://www.instagram.com/tousouthwind_cafe',
  freeShippingMinItems: 2,
};

export const SHIPPING_METHODS = [
  {
    id: 'shopee_spx',
    label: '蝦皮店到店',
    fee: 45,
    supportsCod: true,
    addressLabel: '蝦皮店到店門市名稱（或店號）',
    addressPlaceholder: '例：蝦皮店到店 台北信義永春店',
    note: '運費 NT$ 45，滿 2 件免運・支援取貨付款',
  },
  {
    id: 'seven_eleven',
    label: '7-11 店到店',
    fee: 60,
    supportsCod: true,
    addressLabel: '7-11 門市名稱與店號（6 碼）',
    addressPlaceholder: '例：7-11 統佳門市（182941）',
    note: '運費 NT$ 60，滿 2 件免運・支援取貨付款',
  },
  {
    id: 'family_mart',
    label: '全家店到店',
    fee: 60,
    supportsCod: true,
    addressLabel: '全家門市名稱（或服務代號）',
    addressPlaceholder: '例：全家 大安仁愛店',
    note: '運費 NT$ 60，滿 2 件免運・支援取貨付款',
  },
  {
    id: 'home_delivery',
    label: '郵寄／宅配到府',
    fee: 80,
    supportsCod: false,
    addressLabel: '完整收件地址（含郵遞區號）',
    addressPlaceholder: '例：106 台北市大安區仁愛路四段...',
    note: '運費 NT$ 80，滿 2 件免運',
  },
  {
    id: 'studio_pickup',
    label: '市集／寄賣所自取',
    fee: 0,
    supportsCod: false,
    addressLabel: '預計自取地點／場次',
    addressPlaceholder: '例：@tousouthwind_cafe 寄賣所自取，或指定市集場次',
    note: '免運費・完成編織後私訊通知取件',
  },
];

export const PAYMENT_METHODS = [
  {
    id: 'bank_transfer',
    label: '銀行轉帳 / ATM 匯款',
    badge: '免手續費',
    description: '私訊送出訂購單後，媽媽手會回覆專屬匯款帳號，匯款後即排單編織。',
    requiresCodShipping: false,
  },
  {
    id: 'cod',
    label: '超商／蝦皮店到店取貨付款',
    badge: '貨到付款',
    description: '適用蝦皮店到店、7-11、全家取貨時付款，免先匯款。',
    requiresCodShipping: true,
  },
];

export function formatOrderMessage(order) {
  const itemLines = order.items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.name} × ${item.quantity}（${
          item.price === 0
            ? '色票參考'
            : `NT$ ${(item.price * item.quantity).toLocaleString()}`
        }）${item.customNote ? `\n   └ 色票／客製：${item.customNote}` : ''}`
    )
    .join('\n');

  return [
    `【MOMMOMHAND 手作訂購單】`,
    `訂購編號：${order.id}`,
    `────────────────`,
    `■ 訂購作品：`,
    itemLines,
    `────────────────`,
    `■ 商品小計：NT$ ${order.subtotal.toLocaleString()}`,
    `■ 配送方式：${order.shippingLabel}（${
      order.shippingFee === 0 ? '免運費' : `NT$ ${order.shippingFee}`
    }）`,
    `■ 收件門市／地址：${order.shippingDestination}`,
    `■ 付款方式：${order.paymentLabel}`,
    `■ 預估總計：NT$ ${order.total.toLocaleString()}`,
    `────────────────`,
    `■ 收件人：${order.customer.name}`,
    `■ 聯絡手機：${order.customer.phone}`,
    order.customer.instagram ? `■ IG 帳號：${order.customer.instagram}` : null,
    order.orderNote ? `■ 訂單備註：${order.orderNote}` : null,
    `────────────────`,
    `您好！以上是我的訂購明細，再麻煩確認色票與排單時間，謝謝 🤍`,
  ]
    .filter(Boolean)
    .join('\n');
}

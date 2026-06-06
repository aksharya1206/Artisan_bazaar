import { findProduct } from "./customerProducts.js";

let cartItems = [
  {
    productId: "terracotta-candle-vessel",
    name: "Terracotta Glow Candle Vessel",
    artisan: "Arun Kumar",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=900&auto=format&fit=crop",
    quantity: 1,
    price: 1199,
    verified: true,
    certificateId: "BZA-2026-0274",
    qrCodeText: "Artisan Bazaar verification for Terracotta Glow Candle Vessel",
  },
];

let orderHistory = [
  {
    orderId: "AB-2026-0001",
    date: "2026-05-22",
    status: "Delivered",
    total: 3435,
    shipping: 99,
    taxes: 136,
    items: [
      {
        name: "Handpainted Terracotta Vase",
        artisan: "Anil Kumar",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=900&auto=format&fit=crop",
        quantity: 1,
        price: 3199,
        verified: true,
        certificateId: "BZA-2026-0001",
      },
    ],
    shippingAddress: {
      fullName: "Ananya Sharma",
      address: "23 Heritage Lane",
      city: "Jaipur",
      state: "Rajasthan",
      country: "India",
      pincode: "302001",
    },
    paymentMethod: "Card ending 4242",
  },
  {
    orderId: "AB-2026-0002",
    date: "2026-05-30",
    status: "Processing",
    total: 1845,
    shipping: 99,
    taxes: 98,
    items: [
      {
        name: "Madhubani Teal Cushion Cover",
        artisan: "Neha Yadav",
        image: "https://images.unsplash.com/photo-1495121605193-b116b5b09a8f?q=80&w=900&auto=format&fit=crop",
        quantity: 1,
        price: 1599,
        verified: true,
        certificateId: "BZA-2026-0337",
      },
    ],
    shippingAddress: {
      fullName: "Rahul Mehta",
      address: "114 Green Street",
      city: "Lucknow",
      state: "Uttar Pradesh",
      country: "India",
      pincode: "226001",
    },
    paymentMethod: "UPI",
  },
];

export function getCartItems() {
  return cartItems;
}

export function addCartItem(product, price, quantity = 1) {
  const existing = cartItems.find((item) => item.productId === product.id);
  if (existing) {
    existing.quantity += quantity;
    existing.price = price;
    return;
  }

  cartItems.push({
    productId: product.id,
    name: product.name,
    artisan: product.artisan,
    image: product.image,
    category: product.category,
    quantity,
    price,
    verified: product.certStatus === "Verified",
    certificateId: product.certificateId,
    qrCodeText: product.qrCodeText,
  });
}

export function updateCartQuantity(productId, quantity) {
  const item = cartItems.find((entry) => entry.productId === productId);
  if (item) {
    item.quantity = Math.max(1, quantity);
  }
}

export function removeCartItem(productId) {
  cartItems = cartItems.filter((entry) => entry.productId !== productId);
}

export function clearCart() {
  cartItems = [];
}

export function getCartTotals() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = cartItems.length ? 99 : 0;
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + shipping + taxes;
  return { subtotal, shipping, taxes, total };
}

export function getOrderHistory() {
  return orderHistory;
}

export function getLatestOrder() {
  return orderHistory[0] || null;
}

export function placeOrder(shippingInfo, paymentMethod) {
  const totals = getCartTotals();
  const order = {
    orderId: "AB-2026-0001",
    date: new Date().toLocaleDateString("en-CA"),
    status: "Processing",
    total: totals.total,
    shipping: totals.shipping,
    taxes: totals.taxes,
    items: cartItems.map((item) => ({ ...item })),
    shippingAddress: { ...shippingInfo },
    paymentMethod,
  };

  orderHistory = [order, ...orderHistory];
  clearCart();
  return order;
}

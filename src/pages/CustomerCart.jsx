import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Minus, Trash2, CheckCircle, Download, QrCode } from "lucide-react";
import { getCartItems, removeCartItem, updateCartQuantity, getCartTotals } from "../data/cartState.js";
import { imageMatchesCategory } from "../data/customerProducts.js";

export default function CustomerCart() {
  const [items, setItems] = useState([]);
  const [totals, setTotals] = useState({ subtotal: 0, shipping: 0, taxes: 0, total: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    setItems(getCartItems());
    setTotals(getCartTotals());
  }, []);

  const refreshCart = () => {
    setItems(getCartItems());
    setTotals(getCartTotals());
  };

  const handleQuantity = (productId, delta) => {
    const item = items.find((entry) => entry.productId === productId);
    if (!item) return;
    updateCartQuantity(productId, item.quantity + delta);
    refreshCart();
  };

  const handleRemove = (productId) => {
    removeCartItem(productId);
    refreshCart();
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,95,70,0.14),_transparent_32%),linear-gradient(to_bottom,_#f7f3ed,_#edf9f1)] text-slate-950 py-10">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 rounded-[2rem] border border-emerald-100/80 bg-white/95 p-6 shadow-2xl shadow-emerald-200/15 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Shopping Cart</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950">Review your chosen artisan treasures</h1>
          </div>
          <button
            type="button"
            onClick={() => navigate("/customer-dashboard")}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
          >
            <ArrowLeft size={18} /> Continue Shopping
          </button>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.4fr,0.8fr]">
          <section className="space-y-6">
            {items.length ? (
              items.map((item) => (
                <div key={item.productId} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-center gap-4">
                      <img src={item.image} alt={item.name} className="h-28 w-28 rounded-[1.75rem] object-cover" />
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{item.artisan}</p>
                        <h2 className="mt-2 text-xl font-semibold text-slate-950">{item.name}</h2>
                        <p className="mt-2 text-sm text-slate-600">Accepted price ₹{item.price.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-3 py-2">
                        <button
                          type="button"
                          onClick={() => handleQuantity(item.productId, -1)}
                          className="rounded-full bg-white p-2 text-slate-700 shadow-sm transition hover:bg-slate-100"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="min-w-[2rem] text-center text-sm font-semibold text-slate-950">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => handleQuantity(item.productId, 1)}
                          className="rounded-full bg-white p-2 text-slate-700 shadow-sm transition hover:bg-slate-100"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemove(item.productId)}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                      >
                        <Trash2 size={16} /> Remove
                      </button>
                    </div>
                  </div>
                  <div className="mt-6 rounded-[1.75rem] border border-emerald-100/70 bg-emerald-50 p-5 text-sm text-slate-700">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      {imageMatchesCategory(item) ? (
                        <p className="font-semibold text-slate-950">Verified Craft ✓</p>
                      ) : (
                        <p className="font-semibold text-amber-800">This image may not match the selected craft category.</p>
                      )}
                      <div className="flex flex-wrap gap-3">
                        <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100">
                          <CheckCircle size={14} /> View Certificate
                        </button>
                        <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100">
                          <Download size={14} /> Download Certificate
                        </button>
                        <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100">
                          <QrCode size={14} /> Verify QR
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-sm shadow-slate-200/40">
                <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Cart empty</p>
                <h2 className="mt-4 text-3xl font-semibold text-slate-950">No items in your bag yet</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">Browse artisan collections and add an item to start your order.</p>
                <Link
                  to="/customer-dashboard"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
                >
                  Continue Shopping
                </Link>
              </div>
            )}
          </section>

          <aside className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
              <p className="text-sm uppercase tracking-[0.28em] text-emerald-700/90">Order Summary</p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-950">Ready to checkout</h2>
              <div className="mt-6 space-y-4 text-sm text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span>₹{totals.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Shipping estimate</span>
                  <span>₹{totals.shipping.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Taxes estimate</span>
                  <span>₹{totals.taxes.toLocaleString()}</span>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between rounded-[1.75rem] bg-slate-50 px-5 py-4 text-lg font-semibold text-slate-950">
                <span>Grand Total</span>
                <span>₹{totals.total.toLocaleString()}</span>
              </div>
              <button
                type="button"
                onClick={() => navigate("/customer-dashboard/checkout")}
                disabled={!items.length}
                className="mt-6 w-full rounded-full bg-emerald-700 px-5 py-4 text-sm font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Proceed to Checkout
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { CheckCircle, ArrowLeft, Download, Package, Clock } from "lucide-react";
import { getLatestOrder } from "../data/cartState.js";

export default function CustomerOrderConfirmation() {
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const lastOrder = getLatestOrder();
    setOrder(lastOrder);
  }, [location]);

  if (!order) {
    return (
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,95,70,0.14),_transparent_32%),linear-gradient(to_bottom,_#f7f3ed,_#edf9f1)] text-slate-950 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-2xl shadow-emerald-200/10 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Order status</p>
            <h1 className="mt-4 text-3xl font-semibold text-slate-950">No order found</h1>
            <p className="mt-3 text-sm leading-7 text-slate-600">Please return to the marketplace and submit your order again.</p>
            <button
              onClick={() => navigate("/customer-dashboard")}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
            >
              <ArrowLeft size={18} /> Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,95,70,0.14),_transparent_32%),linear-gradient(to_bottom,_#f7f3ed,_#edf9f1)] text-slate-950 py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-emerald-100 bg-white p-10 shadow-2xl shadow-emerald-200/10">
          <div className="flex flex-col gap-6 rounded-[2rem] border border-slate-200 bg-emerald-50 p-8 text-center shadow-sm shadow-emerald-200/30">
            <div className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full bg-white text-emerald-700 shadow-lg shadow-emerald-200/40">
              <CheckCircle size={34} />
            </div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Order Confirmed</p>
            <h1 className="text-4xl font-semibold text-slate-950">Thank you for your purchase</h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-600 mx-auto">Your artisan order has been placed successfully and is being prepared for shipment.</p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
            <div className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Order ID</p>
                  <p className="mt-2 text-xl font-semibold text-slate-950">{order.orderId}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Estimated Delivery</p>
                  <p className="mt-2 text-xl font-semibold text-slate-950">5-7 Days</p>
                </div>
              </div>
              <div className="rounded-[1.75rem] bg-slate-50 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Product</p>
                    <p className="mt-2 text-lg font-semibold text-slate-950">{order.items?.[0]?.name}</p>
                    <p className="mt-1 text-sm text-slate-600">Artisan: {order.items?.[0]?.artisan}</p>
                  </div>
                  <p className="text-lg font-semibold text-slate-950">₹{order.items?.[0]?.price.toLocaleString()}</p>
                </div>
              </div>
              <div className="rounded-[1.75rem] bg-slate-50 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Shipping Address</p>
                <p className="mt-3 text-sm text-slate-600">
                  {order.shippingAddress.fullName}<br />
                  {order.shippingAddress.address}, {order.shippingAddress.city}<br />
                  {order.shippingAddress.state}, {order.shippingAddress.country} - {order.shippingAddress.pincode}
                </p>
              </div>
            </div>

            <aside className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Order status</p>
                <span className="rounded-full bg-emerald-100 px-3 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">{order.status}</span>
              </div>
              <div className="rounded-[1.75rem] bg-slate-50 p-4 text-sm text-slate-700">
                <p className="font-semibold text-slate-950">Verified Craft ✓</p>
                <p className="mt-2">This product is backed by Artisan Bazaar provenance and certification.</p>
              </div>
              <div className="grid gap-3">
                <button className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                  <Download size={16} /> Download Invoice
                </button>
                <button className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                  <Package size={16} /> Track Order
                </button>
                <Link
                  to="/customer-dashboard"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
                >
                  <ArrowLeft size={16} /> Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}

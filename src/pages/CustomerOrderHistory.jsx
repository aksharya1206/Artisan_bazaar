import { Link } from "react-router-dom";
import { Clock, Download, MessageCircle, ShieldCheck } from "lucide-react";
import { getOrderHistory } from "../data/cartState.js";
import { imageMatchesCategory } from "../data/customerProducts.js";

export default function CustomerOrderHistory() {
  const orders = getOrderHistory();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,95,70,0.14),_transparent_32%),linear-gradient(to_bottom,_#f7f3ed,_#edf9f1)] text-slate-950 py-10">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-[2rem] border border-emerald-100/80 bg-white/95 p-6 shadow-2xl shadow-emerald-200/15">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Order History</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-950">Your artisan purchase timeline</h1>
            </div>
            <Link
              to="/customer-dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
            >
              Continue Shopping
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.orderId} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
              <div className="grid gap-6 lg:grid-cols-[1fr,0.8fr] lg:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-50 text-emerald-700">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{order.orderId}</p>
                      <h2 className="mt-2 text-xl font-semibold text-slate-950">{order.items?.[0]?.name}</h2>
                      <p className="mt-1 text-sm text-slate-600">Ordered on {order.date}</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700">{order.status}</span>
                  <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">₹{order.total.toLocaleString()}</span>
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <Link
                  to="/customer-dashboard/order-confirmation"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  <Clock size={16} /> View Details
                </Link>
                <button className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                  <Download size={16} /> Download Invoice
                </button>
                <Link
                  to="/artisan-dashboard/chat"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
                >
                  <MessageCircle size={16} /> Contact Artisan
                </Link>
              </div>
              {order.items?.[0] && !imageMatchesCategory(order.items[0]) ? (
                <div className="mt-3 text-amber-800">This order contains an item whose image may not match the selected craft category.</div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle, CreditCard, Wallet, Banknote, QrCode } from "lucide-react";
import { getCartItems, getCartTotals, placeOrder } from "../data/cartState.js";
import { imageMatchesCategory } from "../data/customerProducts.js";

export default function CustomerCheckout() {
  const [cartItems, setCartItems] = useState([]);
  const [totals, setTotals] = useState({ subtotal: 0, shipping: 0, taxes: 0, total: 0 });
  const [shippingInfo, setShippingInfo] = useState({
    fullName: "",
    email: "",
    mobile: "",
    address: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("Card");
  const [paymentDetails, setPaymentDetails] = useState({
    cardHolder: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    setCartItems(getCartItems());
    setTotals(getCartTotals());
  }, []);

  const handleShippingChange = (field, value) => {
    setShippingInfo((current) => ({ ...current, [field]: value }));
  };

  const handlePaymentChange = (field, value) => {
    setPaymentDetails((current) => ({ ...current, [field]: value }));
  };

  const handlePlaceOrder = () => {
    if (!cartItems.length) return;
    const order = placeOrder(shippingInfo, paymentMethod);
    navigate("/customer-dashboard/order-confirmation", { state: { orderId: order.orderId } });
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,95,70,0.14),_transparent_32%),linear-gradient(to_bottom,_#f7f3ed,_#edf9f1)] text-slate-950 py-10">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 rounded-[2rem] border border-emerald-100/80 bg-white/95 p-6 shadow-2xl shadow-emerald-200/15 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Checkout</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950">Secure your artisan order</h1>
          </div>
          <Link
            to="/customer-dashboard/cart"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
          >
            <ArrowLeft size={18} /> Back to Cart
          </Link>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.5fr,0.75fr]">
          <div className="space-y-6">
            <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Shipping Information</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-950">Delivery details</h2>
                </div>
                <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">Step 1</span>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  value={shippingInfo.fullName}
                  onChange={(event) => handleShippingChange("fullName", event.target.value)}
                  placeholder="Full Name"
                  className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                />
                <input
                  type="email"
                  value={shippingInfo.email}
                  onChange={(event) => handleShippingChange("email", event.target.value)}
                  placeholder="Email"
                  className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                />
                <input
                  type="tel"
                  value={shippingInfo.mobile}
                  onChange={(event) => handleShippingChange("mobile", event.target.value)}
                  placeholder="Mobile Number"
                  className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                />
                <input
                  type="text"
                  value={shippingInfo.address}
                  onChange={(event) => handleShippingChange("address", event.target.value)}
                  placeholder="Address"
                  className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                />
                <input
                  type="text"
                  value={shippingInfo.city}
                  onChange={(event) => handleShippingChange("city", event.target.value)}
                  placeholder="City"
                  className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                />
                <input
                  type="text"
                  value={shippingInfo.state}
                  onChange={(event) => handleShippingChange("state", event.target.value)}
                  placeholder="State"
                  className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                />
                <input
                  type="text"
                  value={shippingInfo.country}
                  onChange={(event) => handleShippingChange("country", event.target.value)}
                  placeholder="Country"
                  className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                />
                <input
                  type="text"
                  value={shippingInfo.pincode}
                  onChange={(event) => handleShippingChange("pincode", event.target.value)}
                  placeholder="Pincode"
                  className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            </section>

            <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Payment Information</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-950">Mock payment details</h2>
                </div>
                <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">Step 2</span>
              </div>
              <div className="mt-6 grid gap-4">
                <input
                  type="text"
                  value={paymentDetails.cardHolder}
                  onChange={(event) => handlePaymentChange("cardHolder", event.target.value)}
                  placeholder="Card Holder Name"
                  className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                />
                <input
                  type="text"
                  value={paymentDetails.cardNumber}
                  onChange={(event) => handlePaymentChange("cardNumber", event.target.value)}
                  placeholder="Card Number"
                  className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    value={paymentDetails.expiry}
                    onChange={(event) => handlePaymentChange("expiry", event.target.value)}
                    placeholder="Expiry Date"
                    className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                  />
                  <input
                    type="text"
                    value={paymentDetails.cvv}
                    onChange={(event) => handlePaymentChange("cvv", event.target.value)}
                    placeholder="CVV"
                    className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>
                <div className="space-y-3 rounded-[1.75rem] bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-900">Alternative payment methods</p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      { label: "Card", icon: CreditCard },
                      { label: "UPI", icon: Wallet },
                      { label: "Net Banking", icon: Banknote },
                    ].map((method) => {
                      const Icon = method.icon;
                      return (
                        <button
                          key={method.label}
                          type="button"
                          onClick={() => setPaymentMethod(method.label)}
                          className={`flex items-center justify-center gap-2 rounded-3xl border px-4 py-3 text-sm font-semibold transition ${
                            paymentMethod === method.label
                              ? "border-emerald-700 bg-emerald-700 text-white"
                              : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300"
                          }`}
                        >
                          <Icon size={18} /> {method.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
              <p className="text-sm uppercase tracking-[0.28em] text-emerald-700/90">Order Summary</p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-950">Review your cart</h2>
              <div className="mt-6 space-y-4 text-sm text-slate-600">
                {cartItems.map((item) => (
                  <div key={item.productId} className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="h-16 w-16 rounded-3xl object-cover" />
                      <div>
                        <p className="font-semibold text-slate-950">{item.name}</p>
                        <p className="text-xs text-slate-600">Qty {item.quantity}</p>
                        {!imageMatchesCategory(item) ? (
                          <p className="mt-1 text-xs text-amber-800">This image may not match the selected craft category.</p>
                        ) : null}
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-sm text-slate-700">
                      <span>Price</span>
                      <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  </div>
                ))}
                <div className="flex items-center justify-between">
                  <span>Shipping</span>
                  <span>₹{totals.shipping.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Taxes</span>
                  <span>₹{totals.taxes.toLocaleString()}</span>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between rounded-[1.75rem] bg-slate-50 px-5 py-4 text-lg font-semibold text-slate-950">
                <span>Total Amount</span>
                <span>₹{totals.total.toLocaleString()}</span>
              </div>
              <button
                type="button"
                onClick={handlePlaceOrder}
                disabled={!cartItems.length}
                className="mt-6 w-full rounded-full bg-emerald-700 px-5 py-4 text-sm font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Place Order
              </button>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
              <div className="flex items-center gap-3 text-slate-900">
                <CheckCircle size={24} className="text-emerald-700" />
                <div>
                  <p className="text-sm font-semibold">Verified Craft on every purchase</p>
                  <p className="text-sm text-slate-600">Your artisan order includes certificate, QR verification, and provenance details.</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

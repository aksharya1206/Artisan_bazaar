import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  ShoppingCart,
  Send,
  Sparkles,
  ShieldCheck,
  QrCode,
  Box,
  Download,
  MapPin,
  MessageSquare,
  CheckCircle,
  Gift,
} from "lucide-react";
import { customerProducts, findProduct, imageMatchesCategory } from "../data/customerProducts.js";
import { addCartItem } from "../data/cartState.js";

export default function CustomerProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const product = useMemo(() => findProduct(productId), [productId]);
  const [activeImage, setActiveImage] = useState(product?.gallery?.[0] ?? product?.image);
  const [offerValue, setOfferValue] = useState(product?.price ?? 0);
  const [offerStatus, setOfferStatus] = useState("Pending");
  const minAcceptable = Math.max(1500, Math.round(product.price * 0.84));
  const [offerMessage, setOfferMessage] = useState("");
  const [counterOffer, setCounterOffer] = useState(null);
  const [stylistOpen, setStylistOpen] = useState(false);
  const [stylistQuery, setStylistQuery] = useState("");
  const [stylistMessages, setStylistMessages] = useState([
    {
      role: "assistant",
      text: "Hello! Ask about styling, gifting, decor, or festival ideas for this product.",
    },
  ]);

  const relatedProducts = useMemo(
    () => customerProducts.filter((item) => item.category === product?.category && item.id !== product?.id).slice(0, 3),
    [product]
  );

  const handleOfferChange = (value) => {
    setOfferValue(Number(value));
  };

  const handleSubmitOffer = () => {
    if (offerValue < minAcceptable) {
      setOfferStatus("Rejected");
      setOfferMessage("Offer rejected. Please increase your offer.");
      setCounterOffer(null);
    } else if (offerValue >= product.price) {
      setOfferStatus("Accepted");
      setOfferMessage("Offer sent to artisan and accepted.");
      setCounterOffer(null);
    } else {
      setOfferStatus("Pending");
      setOfferMessage("Offer sent to artisan.");
      setCounterOffer(null);
    }
  };

  const handleCounterOffer = () => {
    const suggested = Math.max(minAcceptable + 100, Math.min(product.price - 100, Math.round(product.price * 0.92)));
    setCounterOffer(suggested);
    setOfferStatus("Countered");
    setOfferMessage(`Artisan Counter Offer: ₹${suggested.toLocaleString()}`);
  };

  const handleAcceptOffer = () => {
    setOfferStatus("Accepted");
    setOfferMessage("You accepted the artisan's counter offer.");
    setCounterOffer(null);
  };

  const handleNegotiateAgain = () => {
    setOfferStatus("Pending");
    setOfferMessage("Negotiate again with a revised offer.");
    setCounterOffer(null);
  };

  const handleAddToCart = (goToCheckout = false) => {
    const selectedPrice = offerStatus === "Accepted" ? offerValue : product.price;
    addCartItem(product, selectedPrice);
    if (goToCheckout) {
      navigate("/customer-dashboard/checkout");
    }
  };

  const handleAskStylist = () => {
    if (!stylistQuery.trim()) return;
    const userText = stylistQuery.trim();
    setStylistMessages((current) => [...current, { role: "user", text: userText }]);

    const response = (() => {
      const text = userText.toLowerCase();
      if (text.includes("style") || text.includes("decorate") || text.includes("home")) {
        return `This ${product.name.toLowerCase()} pairs beautifully with neutral woods, textured throws, and warm brass accents to create a serene artisan-inspired corner.`;
      }
      if (text.includes("gift")) {
        return `This makes a thoughtful gift with premium packaging in Artisan Bazaar. Add a handwritten note to highlight its hand-made provenance and tradition.`;
      }
      if (text.includes("festival") || text.includes("diwali") || text.includes("celebration")) {
        return `For festive styling, place it near candles, marigold garlands, or on a layered textile to bring heritage warmth to your celebration.`;
      }
      return `This product is versatile and elegant. Use it as a statement piece with soft neutrals, artisan-made accents, and natural light to let its craftsmanship shine.`;
    })();

    setStylistMessages((current) => [...current, { role: "assistant", text: response }]);
    setStylistQuery("");
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,95,70,0.14),_transparent_32%),linear-gradient(to_bottom,_#f7f3ed,_#edf9f1)] text-slate-950">
        <div className="mx-auto max-w-5xl px-4 py-24 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Not found</p>
          <h1 className="mt-4 text-4xl font-semibold">Product not available</h1>
          <p className="mt-4 text-slate-600">The product details you requested could not be loaded. Please return to the marketplace.</p>
          <button
            onClick={() => navigate("/customer-dashboard")}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
          >
            <ArrowLeft size={18} /> Back to Marketplace
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,95,70,0.14),_transparent_32%),linear-gradient(to_bottom,_#f7f3ed,_#edf9f1)] text-slate-950">
      <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-emerald-100/80 bg-white/95 p-6 shadow-2xl shadow-emerald-200/15 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Product details</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950">{product.name}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigate("/customer-dashboard")}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
            >
              <ArrowLeft size={18} /> Back to marketplace
            </button>
            <Link
              to="/artisan-dashboard/chat"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
            >
              <Send size={18} /> Chat with Artisan
            </Link>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.4fr,0.95fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/50">
              <div className="overflow-hidden rounded-[1.75rem] bg-slate-100">
                <img src={activeImage} alt={product.name} className="h-[520px] w-full object-cover" />
              </div>
              {!imageMatchesCategory(product) ? (
                <div className="mt-4 rounded-[1.25rem] border border-amber-200 bg-amber-50 p-3 text-amber-800">
                  This image may not match the selected craft category.
                </div>
              ) : null}
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {(product.gallery || [product.image]).map((src) => (
                  <button
                    key={src}
                    onClick={() => setActiveImage(src)}
                    className={`h-20 min-w-[90px] overflow-hidden rounded-3xl border transition ${activeImage === src ? "border-emerald-500" : "border-slate-200"}`}
                  >
                    <img src={src} alt="gallery" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-emerald-500">Product overview</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-950">Detailed information</h2>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
                  {product.category}
                </span>
              </div>
              <div className="mt-5 grid gap-4">
                <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Product</p>
                      <p className="mt-2 text-xl font-semibold text-slate-950">{product.name}</p>
                    </div>
                    <p className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white">₹{product.price.toLocaleString()}</p>
                  </div>
                </div>
                <p className="text-sm leading-7 text-slate-600">{product.description}</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.75rem] bg-slate-50 p-5">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Craft tradition</p>
                    <p className="mt-3 text-base font-semibold text-slate-950">{product.tradition}</p>
                  </div>
                  <div className="rounded-[1.75rem] bg-slate-50 p-5">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Materials</p>
                    <p className="mt-3 text-base font-semibold text-slate-950">{product.materials}</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-emerald-500">✨ AI Stylist</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-950">Get personalized styling suggestions for this handcrafted product.</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setStylistOpen((open) => !open)}
                  className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/20 transition hover:opacity-95"
                >
                  Ask AI Stylist
                </button>
              </div>
              <div className="mt-5 space-y-4">
                <div className="rounded-[1.75rem] bg-slate-50 p-5">
                  <ul className="space-y-3 text-sm leading-6 text-slate-600">
                    <li>Ask AI how to style this product</li>
                    <li>Outfit recommendations</li>
                    <li>Home decor placement suggestions</li>
                    <li>Gift recommendations</li>
                    <li>Matching artisan products</li>
                  </ul>
                </div>
                <div className="rounded-[1.75rem] border border-slate-200 bg-white p-4">
                  <input
                    type="text"
                    value={stylistQuery}
                    onChange={(event) => setStylistQuery(event.target.value)}
                    placeholder="Ask how to style this product..."
                    className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                  />
                  <div className="mt-4 space-y-2 text-xs text-slate-500">
                    <p>Examples:</p>
                    <ul className="space-y-2">
                      <li>• What clothes match this item?</li>
                      <li>• How can I use this in home decor?</li>
                      <li>• What products pair well with this craft?</li>
                    </ul>
                  </div>
                  {stylistOpen ? (
                    <div className="mt-5 rounded-[1.75rem] bg-slate-50 p-4">
                      <div className="space-y-3">
                        {stylistMessages.map((message, index) => (
                          <div
                            key={index}
                            className={`rounded-3xl p-4 ${message.role === "assistant" ? "bg-white text-slate-700" : "bg-emerald-100 text-slate-900"}`}
                          >
                            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">
                              {message.role === "assistant" ? "Stylist" : "You"}
                            </p>
                            <p className="mt-2 text-sm leading-6">{message.text}</p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 flex gap-3">
                        <input
                          type="text"
                          value={stylistQuery}
                          onChange={(event) => setStylistQuery(event.target.value)}
                          placeholder="Ask how to style this product..."
                          className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                        />
                        <button
                          type="button"
                          onClick={handleAskStylist}
                          className="rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
                        >
                          Ask AI Stylist
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </section>

            <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">💬 Make an Offer</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-950">Many artisans are open to reasonable offers.</h2>
                </div>
                <span
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] ${
                    offerStatus === "Accepted"
                      ? "bg-emerald-100 text-emerald-700"
                      : offerStatus === "Countered"
                      ? "bg-amber-100 text-amber-700"
                      : offerStatus === "Rejected"
                      ? "bg-rose-100 text-rose-700"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {offerStatus}
                </span>
              </div>
              <div className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.75rem] bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Artisan Price</p>
                    <p className="mt-2 text-lg font-semibold text-slate-950">₹{product.price.toLocaleString()}</p>
                  </div>
                  <div className="rounded-[1.75rem] bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Minimum Acceptable</p>
                    <p className="mt-2 text-lg font-semibold text-slate-950">₹{minAcceptable.toLocaleString()}</p>
                  </div>
                </div>
                <div className="rounded-[1.75rem] bg-slate-50 p-4">
                  <input
                    type="number"
                    value={offerValue}
                    min={minAcceptable}
                    max={product.price}
                    onChange={(event) => handleOfferChange(event.target.value)}
                    placeholder="Enter your offer"
                    className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>
                <div>
                  <input
                    type="range"
                    min={minAcceptable}
                    max={product.price}
                    step={50}
                    value={offerValue}
                    onChange={(event) => handleOfferChange(event.target.value)}
                    className="w-full accent-emerald-600"
                  />
                  <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
                    <span>₹{minAcceptable.toLocaleString()}</span>
                    <span>₹{product.price.toLocaleString()}</span>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleSubmitOffer}
                    className="rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
                  >
                    Submit Offer
                  </button>
                  <button
                    type="button"
                    onClick={handleCounterOffer}
                    className="rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    Counter Offer
                  </button>
                </div>
                {offerMessage ? (
                  <div className="rounded-[1.75rem] bg-slate-50 p-4 text-sm text-slate-700">
                    {offerMessage}
                  </div>
                ) : null}
                {counterOffer ? (
                  <div className="space-y-3 rounded-[1.75rem] bg-slate-50 p-4">
                    <p className="text-sm font-semibold text-slate-950">Artisan Counter Offer: ₹{counterOffer.toLocaleString()}</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={handleAcceptOffer}
                        className="rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={handleNegotiateAgain}
                        className="rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                      >
                        Negotiate Again
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            </section>

            <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Product info</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-950">Buy with confidence</h2>
                </div>
                <div className="rounded-full bg-emerald-100 px-3 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
                  {product.certStatus}
                </div>
              </div>
              <div className="mt-6 space-y-4">
                <div className="rounded-[1.75rem] bg-slate-50 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Artisan</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">{product.artisan}</p>
                  <p className="mt-1 text-sm text-slate-600">{product.artisanLocation}</p>
                </div>
                <div className="rounded-[1.75rem] bg-slate-50 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Ready to purchase</p>
                  <p className="mt-2 text-sm text-slate-600">Offer your price using our secure negotiation system and connect directly with the artisan.</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleAddToCart(false)}
                  className="w-full rounded-full bg-emerald-700 px-5 py-4 text-sm font-semibold text-white transition hover:bg-emerald-600"
                >
                  <ShoppingCart size={18} className="inline-block mr-2 align-middle" /> Add to cart
                </button>
                <button
                  type="button"
                  onClick={() => handleAddToCart(true)}
                  className="w-full rounded-full border border-emerald-700 bg-white px-5 py-4 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
                >
                  Buy now
                </button>
                <button className="w-full rounded-full bg-slate-950 px-5 py-4 text-sm font-semibold text-white transition hover:bg-slate-800">
                  <Heart size={18} className="inline-block mr-2 align-middle" /> Add to wishlist
                </button>
              </div>
            </section>

            <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Certificate</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-950">Authenticity</h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
                  <CheckCircle size={16} /> Verified
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                The certificate, QR verification, and provenance are managed by Artisan Bazaar's digital authenticity module.
              </p>
              <div className="mt-5 grid gap-3">
                <button className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                  <Box size={16} /> View Certificate
                </button>
                <button className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                  <Download size={16} /> Download Certificate
                </button>
                <button className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                  <QrCode size={16} /> QR Verification
                </button>
              </div>
            </section>
          </aside>
        </div>

        <section className="mt-8 space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Related Products</p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-950">You may also like</h2>
            </div>
            <Link
              to="/customer-dashboard"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
            >
              Back to marketplace
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                to={`/customer-dashboard/product/${item.id}`}
                className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm shadow-slate-200/40 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative overflow-hidden">
                  <img src={item.image} alt={item.name} className="h-52 w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-white shadow-sm">
                    {item.category}
                  </span>
                </div>
                <div className="space-y-3 p-5">
                  <h3 className="text-xl font-semibold text-slate-950">{item.name}</h3>
                  <p className="text-sm text-slate-600">by {item.artisan}</p>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <p className="text-lg font-semibold text-slate-950">₹{item.price.toLocaleString()}</p>
                    <span className="rounded-full bg-emerald-100 px-3 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
                      View
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
        </div>
      </div>
    );}
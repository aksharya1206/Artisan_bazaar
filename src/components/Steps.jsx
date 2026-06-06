import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { UserPlus, Upload, Cpu, Handshake, Globe, ArrowRight } from "lucide-react";

const steps = [
  {
    title: "Create Your Artisan Profile",
    icon: UserPlus,
    description: "Tell your story, add your craft category, and build your digital identity.",
    path: "/create-profile",
  },
  {
    title: "Showcase Your Products",
    icon: Upload,
    description: "Upload products, photos, descriptions, and pricing.",
    path: "/upload-products",
  },
  {
    title: "Use AI Growth Tools",
    icon: Cpu,
    description: "Generate product descriptions, social media posts, and improve product images.",
    path: "/ai-growth-tools",
  },
  {
    title: "Get Community Support",
    icon: Handshake,
    description: "Connect with volunteers, photographers, marketers, and designers.",
    path: "/community-support",
  },
  {
    title: "Sell & Grow Globally",
    icon: Globe,
    description: "Reach new customers, build your brand, and grow your business.",
    path: "/sell-globally",
  },
];

export default function Steps() {
  const navigate = useNavigate();

  return (
    <section id="steps" className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.28em] text-emerald-700">Simple success path</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">Five easy steps to grow your craft.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
            A focused artisan journey with every step designed to help you build audience, polish listings, and scale your handmade business.
          </p>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute left-1/2 top-12 hidden h-[2px] w-[calc(100%-4rem)] -translate-x-1/2 bg-slate-200 md:block" />
          <div className="grid gap-6 md:grid-cols-5">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  whileHover={{ y: -8, scale: 1.01 }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className="group rounded-[2rem] border border-slate-200 bg-white p-6 text-center shadow-lg shadow-slate-900/5 transition cursor-pointer"
                  onClick={() => navigate(step.path)}
                  onKeyDown={(event) => event.key === "Enter" && navigate(step.path)}
                  role="button"
                  tabIndex={0}
                >
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-700 transition group-hover:bg-emerald-200">
                    <Icon size={24} />
                  </div>
                  <div className="text-3xl font-bold text-slate-900">{index + 1}</div>
                  <h3 className="mt-4 text-xl font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
                  <div className="mt-6 inline-flex items-center justify-center gap-2 text-emerald-700 font-semibold opacity-80 transition group-hover:opacity-100">
                    View details <ArrowRight size={16} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

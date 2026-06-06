import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Palette, Users, ShoppingBag, ArrowRight, ArrowLeft, Upload } from "lucide-react";

const roleOptions = [
  {
    id: "artisan",
    title: "Artisan",
    description: "Create, showcase and grow your handmade business.",
    icon: Palette,
  },
  {
    id: "volunteer",
    title: "Volunteer",
    description: "Help artisans with photography, marketing, design and digital skills.",
    icon: Users,
  },
  {
    id: "customer",
    title: "Customer",
    description: "Discover authentic handmade products and support artisans.",
    icon: ShoppingBag,
  },
];

const profileFields = {
  artisan: [
    { name: "fullName", label: "Full Name", type: "text", required: true },
    { name: "location", label: "Location", type: "text", required: true },
    { name: "craftCategory", label: "Craft Category", type: "text", required: true },
    { name: "bio", label: "Short Bio", type: "textarea", required: true },
    { name: "yearsExperience", label: "Years of Experience", type: "text", required: false, optional: true },
    { name: "profileImage", label: "Profile Image Upload", type: "file", required: false, optional: true },
  ],
  volunteer: [
    { name: "fullName", label: "Full Name", type: "text", required: true },
    { name: "location", label: "Location", type: "text", required: true },
    { name: "skills", label: "Skills", type: "text", required: true },
    { name: "bio", label: "Short Bio", type: "textarea", required: true },
    { name: "portfolioLink", label: "Portfolio Link", type: "text", required: false, optional: true },
    { name: "profileImage", label: "Profile Image Upload", type: "file", required: false, optional: true },
  ],
  customer: [
    { name: "fullName", label: "Full Name", type: "text", required: true },
    { name: "location", label: "Location", type: "text", required: true },
    { name: "interests", label: "Interests", type: "text", required: true },
    { name: "favoriteCategories", label: "Favorite Categories", type: "text", required: true },
    { name: "profileImage", label: "Profile Image Upload", type: "file", required: false, optional: true },
  ],
};

const initialData = {
  fullName: "",
  location: "",
  craftCategory: "",
  skills: "",
  interests: "",
  favoriteCategories: "",
  bio: "",
  yearsExperience: "",
  portfolioLink: "",
  profileImage: null,
};

const destinationByRole = {
  artisan: "/artisan-dashboard",
  volunteer: "/volunteer-dashboard",
  customer: "/customer-dashboard",
};

export default function Login() {
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState("");
  const [formData, setFormData] = useState(initialData);
  const navigate = useNavigate();

  const selectedRoleLabel = roleOptions.find((role) => role.id === selectedRole)?.title || "";
  const currentFields = selectedRole ? profileFields[selectedRole] : [];

  const isProfileComplete = currentFields.every((field) => {
    if (!field.required) return true;
    const value = formData[field.name];
    return field.type === "file" ? value !== null : value.toString().trim().length > 0;
  });

  const handleRoleSelect = (roleId) => {
    setSelectedRole(roleId);
    setFormData((prev) => ({
      ...prev,
      craftCategory: roleId === "artisan" ? prev.craftCategory : "",
      skills: roleId === "volunteer" ? prev.skills : "",
      interests: roleId === "customer" ? prev.interests : "",
      favoriteCategories: roleId === "customer" ? prev.favoriteCategories : "",
    }));
  };

  const handleContinue = () => {
    if (selectedRole) setStep(2);
  };

  const handleBack = () => setStep(1);

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isProfileComplete) return;
    navigate(destinationByRole[selectedRole] || "/");
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,95,70,0.18),_transparent_30%),linear-gradient(to_bottom,_#f7f3ed,_#e9f7f1)] text-slate-900">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-[2rem] border border-emerald-100/80 bg-white/95 shadow-2xl shadow-emerald-200/15"
        >
          <div className="px-6 py-10 sm:px-10 sm:py-12">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-emerald-700/80">Onboarding</p>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                  Welcome to Artisan Bazaar
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                  Choose the right experience for your journey and finish your profile in a few simple steps.
                </p>
              </div>
              <Link
                to="/"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
              >
                Back to Home
              </Link>
            </div>

            <div className="mb-12 flex items-center gap-3">
              <div className={`h-2 flex-1 rounded-full ${step === 1 ? "bg-emerald-500" : "bg-emerald-200"}`} />
              <div className={`h-2 flex-1 rounded-full ${step === 2 ? "bg-emerald-500" : "bg-emerald-200"}`} />
            </div>

            {step === 1 ? (
              <section>
                <p className="text-sm font-medium uppercase tracking-[0.3em] text-emerald-700/90">
                  Choose how you would like to continue
                </p>
                <div className="mt-8 grid gap-6 md:grid-cols-3">
                  {roleOptions.map((role) => {
                    const Icon = role.icon;
                    const active = selectedRole === role.id;
                    return (
                      <button
                        type="button"
                        key={role.id}
                        onClick={() => handleRoleSelect(role.id)}
                        className={`group flex h-full flex-col justify-between rounded-[1.75rem] border p-8 text-left transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 ${
                          active
                            ? "border-emerald-600/90 bg-emerald-50 shadow-[0_25px_60px_-40px_rgba(6,95,70,0.65)]"
                            : "border-slate-200 bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-700 to-emerald-500 text-white shadow-lg shadow-emerald-300/20">
                            <Icon size={24} />
                          </span>
                          {active && (
                            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-lg shadow-emerald-700/20">
                              <ArrowRight size={18} />
                            </span>
                          )}
                        </div>
                        <div className="mt-8">
                          <h2 className="text-xl font-semibold text-slate-900">{role.title}</h2>
                          <p className="mt-3 text-sm leading-6 text-slate-600">{role.description}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-slate-600">
                    Select a role to continue your onboarding experience.
                  </p>
                  <button
                    type="button"
                    onClick={handleContinue}
                    disabled={!selectedRole}
                    className="inline-flex items-center justify-center rounded-full bg-emerald-700 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-700/20 transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:bg-emerald-300 disabled:text-slate-200"
                  >
                    Continue
                  </button>
                </div>
              </section>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                onSubmit={handleSubmit}
              >
                <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-emerald-700/90">Profile completion</p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                      Complete Your {selectedRoleLabel} Profile
                    </h2>
                    <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                      A few details are all we need to build your personalized dashboard and help you connect with the right community.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
                  >
                    <ArrowLeft size={18} className="mr-2" />
                    Back
                  </button>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  {currentFields.map((field) => {
                    if (field.type === "textarea") {
                      return (
                        <label key={field.name} className="space-y-3">
                          <span className="text-sm font-medium text-slate-700">
                            {field.label}
                            {field.optional ? " (Optional)" : ""}
                          </span>
                          <textarea
                            name={field.name}
                            rows={5}
                            value={formData[field.name] || ""}
                            onChange={handleChange}
                            className="min-h-[140px] w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                            placeholder={`Enter ${field.label.toLowerCase()}`}
                          />
                        </label>
                      );
                    }

                    if (field.type === "file") {
                      return (
                        <label key={field.name} className="space-y-3">
                          <span className="text-sm font-medium text-slate-700">
                            {field.label}
                            {field.optional ? " (Optional)" : ""}
                          </span>
                          <div className="flex items-center gap-3 rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-4 py-5">
                            <Upload className="h-5 w-5 text-emerald-700" />
                            <div className="min-w-0 flex-1 text-sm text-slate-600">
                              <p>{formData.profileImage?.name ?? "Choose a profile image"}</p>
                              <p className="text-xs text-slate-400">PNG, JPG or SVG up to 5MB.</p>
                            </div>
                            <input
                              name={field.name}
                              type="file"
                              accept="image/*"
                              onChange={handleChange}
                              className="cursor-pointer text-sm text-slate-700"
                            />
                          </div>
                        </label>
                      );
                    }

                    return (
                      <label key={field.name} className="space-y-3">
                        <span className="text-sm font-medium text-slate-700">
                          {field.label}
                          {field.optional ? " (Optional)" : ""}
                        </span>
                        <input
                          name={field.name}
                          type={field.type}
                          value={formData[field.name] || ""}
                          onChange={handleChange}
                          placeholder={`Enter ${field.label.toLowerCase()}`}
                          className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                        />
                      </label>
                    );
                  })}
                </div>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-slate-500">
                    Your profile will be ready in seconds.
                  </p>
                  <button
                    type="submit"
                    disabled={!isProfileComplete}
                    className="inline-flex items-center justify-center rounded-full bg-emerald-700 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-700/20 transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:bg-emerald-300 disabled:text-slate-200"
                  >
                    Save & Continue
                  </button>
                </div>
              </motion.form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

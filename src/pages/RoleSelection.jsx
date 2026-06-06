import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getAuth, saveAuth} from "../lib/authClient";

const roleOptions = [
  { id: "artisan", label: "Artisan", description: "Build and sell authentic handmade products." },
  { id: "volunteer", label: "Volunteer", description: "Support artisans with creative, digital and marketing skills." },
  { id: "customer", label: "Customer", description: "Discover unique artisan products and support makers." },
];

const roleDestinations = {
  artisan: "/artisan-dashboard",
  volunteer: "/volunteer-dashboard",
  customer: "/customer-dashboard",
};

function capitalize(text) {
  return text ? `${text.charAt(0).toUpperCase()}${text.slice(1)}` : "";
}

export default function RoleSelection() {
  const navigate = useNavigate();
  const { token, user } = getAuth();
  const [selectedRole, setSelectedRole] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) {
      navigate("/auth/login", { replace: true });
      return;
    }
    
  }, [token, user, navigate]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError(null);
    if (!selectedRole) {
      setError("Please select a role to continue.");
      return;
    }
    saveAuth({
  token,
  user: {
    ...user,
    role: selectedRole,
  },
});
    navigate(roleDestinations[selectedRole]);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-3xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/40 sm:p-12">
        <div className="mb-8 space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Role Required</p>
          <h1 className="text-3xl font-semibold text-slate-950 sm:text-4xl">Choose your Artisan Bazaar role</h1>
          <p className="max-w-2xl text-sm leading-7 text-slate-600">
            Your account needs a role to continue. Select Artisan, Volunteer, or Customer and we will send you to the right dashboard.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-3">
            {roleOptions.map((option) => {
              const active = selectedRole === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedRole(option.id)}
                  className={`rounded-[1.75rem] border p-6 text-left transition-all duration-200 ${
                    active ? "border-emerald-600 bg-emerald-50 shadow-lg shadow-emerald-200/60" : "border-slate-200 bg-white hover:border-emerald-300"
                  }`}
                >
                  <p className="text-lg font-semibold text-slate-950">{option.label}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{option.description}</p>
                </button>
              );
            })}
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
          >
            Continue to {selectedRole ? capitalize(selectedRole) : "dashboard"}
            <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}

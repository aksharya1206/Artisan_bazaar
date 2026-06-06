import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import AuthLogin from "./pages/AuthLogin.jsx";
import AuthRegister from "./pages/AuthRegister.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import ArtisanDashboard from "./pages/ArtisanDashboard.jsx";
import AIMarketAssistant from "./pages/dashboard/AIMarketAssistant.jsx";
import PhotoStudio from "./pages/dashboard/PhotoStudio.jsx";
import VolunteerHub from "./pages/dashboard/VolunteerHub.jsx";
import Provenance from "./pages/dashboard/Provenance.jsx";
import Finance from "./pages/dashboard/Finance.jsx";
import Training from "./pages/dashboard/Training.jsx";
import Marketplace from "./pages/dashboard/Marketplace.jsx";
import Chat from "./pages/dashboard/Chat.jsx";
import Profile from "./pages/dashboard/Profile.jsx";
import Settings from "./pages/dashboard/Settings.jsx";
import VolunteerDashboard from "./pages/VolunteerDashboard.jsx";
import CustomerDashboard from "./pages/CustomerDashboard.jsx";
import CustomerProductDetails from "./pages/CustomerProductDetails.jsx";
import CustomerCart from "./pages/CustomerCart.jsx";
import CustomerCheckout from "./pages/CustomerCheckout.jsx";
import CustomerOrderConfirmation from "./pages/CustomerOrderConfirmation.jsx";
import CustomerOrderHistory from "./pages/CustomerOrderHistory.jsx";
import CreateProfile from "./pages/CreateProfile.jsx";
import UploadProducts from "./pages/UploadProducts.jsx";
import RoleSelection from "./pages/RoleSelection.jsx";
import AIGrowthTools from "./pages/AIGrowthTools.jsx";
import CommunitySupport from "./pages/CommunitySupport.jsx";
import SellGlobally from "./pages/SellGlobally.jsx";

function AppRoutes() {
  const privatePaths = ["/artisan-dashboard", "/volunteer-dashboard", "/customer-dashboard", "/role-selection", "/auth/login", "/auth/register"];
  const hidePublicLayout = privatePaths.some((path) => window.location.pathname.startsWith(path));

  return (
    <div className="scroll-smooth bg-[#f7f3ed] text-slate-900">
      {!hidePublicLayout && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/artisan-dashboard" element={<ProtectedRoute roles={["artisan"]}><ArtisanDashboard /></ProtectedRoute>} />
        <Route path="/artisan-dashboard/ai-market" element={<ProtectedRoute roles={["artisan"]}><AIMarketAssistant /></ProtectedRoute>} />
        <Route path="/artisan-dashboard/photo-studio" element={<ProtectedRoute roles={["artisan"]}><PhotoStudio /></ProtectedRoute>} />
        <Route path="/artisan-dashboard/volunteer-hub" element={<ProtectedRoute roles={["artisan"]}><VolunteerHub /></ProtectedRoute>} />
        <Route path="/volunteer-hub" element={<ProtectedRoute roles={["artisan"]}><VolunteerHub /></ProtectedRoute>} />
        <Route path="/artisan-dashboard/provenance" element={<ProtectedRoute roles={["artisan"]}><Provenance /></ProtectedRoute>} />
        <Route path="/artisan-dashboard/finance" element={<ProtectedRoute roles={["artisan"]}><Finance /></ProtectedRoute>} />
        <Route path="/artisan-dashboard/training" element={<ProtectedRoute roles={["artisan"]}><Training /></ProtectedRoute>} />
        <Route path="/artisan-dashboard/marketplace" element={<ProtectedRoute roles={["artisan"]}><Marketplace /></ProtectedRoute>} />
        <Route path="/artisan-dashboard/chat" element={<ProtectedRoute roles={["artisan"]}><Chat /></ProtectedRoute>} />
        <Route path="/artisan-dashboard/profile" element={<ProtectedRoute roles={["artisan"]}><Profile /></ProtectedRoute>} />
        <Route path="/artisan-dashboard/settings" element={<ProtectedRoute roles={["artisan"]}><Settings /></ProtectedRoute>} />
        <Route path="/volunteer-dashboard" element={<ProtectedRoute roles={["volunteer"]}><VolunteerDashboard /></ProtectedRoute>} />
        <Route path="/customer-dashboard" element={<ProtectedRoute roles={["customer"]}><CustomerDashboard /></ProtectedRoute>} />
        <Route path="/customer-dashboard/cart" element={<ProtectedRoute roles={["customer"]}><CustomerCart /></ProtectedRoute>} />
        <Route path="/customer-dashboard/checkout" element={<ProtectedRoute roles={["customer"]}><CustomerCheckout /></ProtectedRoute>} />
        <Route path="/customer-dashboard/order-confirmation" element={<ProtectedRoute roles={["customer"]}><CustomerOrderConfirmation /></ProtectedRoute>} />
        <Route path="/customer-dashboard/orders" element={<ProtectedRoute roles={["customer"]}><CustomerOrderHistory /></ProtectedRoute>} />
        <Route path="/customer-dashboard/product/:productId" element={<ProtectedRoute roles={["customer"]}><CustomerProductDetails /></ProtectedRoute>} />
        <Route path="/role-selection" element={<ProtectedRoute><RoleSelection /></ProtectedRoute>} />
        <Route path="/create-profile" element={<CreateProfile />} />
        <Route path="/auth/login" element={<AuthLogin />} />
        <Route path="/auth/register" element={<AuthRegister />} />
        <Route path="/upload-products" element={<UploadProducts />} />
        <Route path="/ai-growth-tools" element={<AIGrowthTools />} />
        <Route path="/community-support" element={<CommunitySupport />} />
        <Route path="/sell-globally" element={<SellGlobally />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!hidePublicLayout && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "./pages/landing/Home.tsx";
import About from "./pages/landing/About.tsx";
import Contact from "./pages/landing/Contact.tsx";
import JoinUs from "./pages/landing/JoinUs.tsx";
import Download from "./pages/landing/Download.tsx";
import SurveyPage from "./pages/landing/SurveyPage.tsx";
import { SURVEYS } from "./components/landing/surveysSpec.ts";
import Category from "./pages/landing/Category.tsx";
import CategoryProduct from "./pages/landing/CategoryProduct.tsx";
import Menu from "./pages/landing/Menu.tsx";
import Vendors from "./pages/landing/Vendors.tsx";
import VendorProfile from "./pages/landing/VendorProfile.tsx";
import Blog from "./pages/landing/Blog.tsx";
import BlogPost from "./pages/landing/BlogPost.tsx";
import VerifyReceipt from "./pages/landing/VerifyReceipt.tsx";
import Terms from "./pages/landing/Terms.tsx";
import Privacy from "./pages/landing/Privacy.tsx";
import NotFound from "./pages/NotFound.tsx";
import RedirectToDownload from "./components/routing/RedirectToDownload.tsx";
import ScrollToTop from "./components/routing/ScrollToTop.tsx";
import { AiChatWidget } from "./components/ai/AiChatWidget.tsx";
import { ROUTES } from "./lib/routes.ts";

import { CartProvider } from "./context/CartContext";

// App (web) pages
import Login from "./pages/app/Login.tsx";
import Register from "./pages/app/Register.tsx";
import ForgotPassword from "./pages/app/ForgotPassword.tsx";
import AcceptInvite from "./pages/app/AcceptInvite.tsx";

import ProtectedRoute from "./components/app/ProtectedRoute.tsx";
import Discover from "./pages/app/Discover.tsx";
import KitchenProfile from "./pages/app/KitchenProfile.tsx";
import Cart from "./pages/app/Cart.tsx";
import Checkout from "./pages/app/Checkout.tsx";
import MyOrders from "./pages/app/MyOrders.tsx";
import OrderDetail from "./pages/app/OrderDetail.tsx";
import Favorites from "./pages/app/Favorites.tsx";
import Profile from "./pages/app/Profile.tsx";

// Chef dashboard
import ChefOverview from "./pages/dashboard/chef/ChefOverview.tsx";
import ChefOrders from "./pages/dashboard/chef/ChefOrders.tsx";
import ChefMenu from "./pages/dashboard/chef/ChefMenu.tsx";
import ChefEarnings from "./pages/dashboard/chef/ChefEarnings.tsx";
import ChefSettings from "./pages/dashboard/chef/ChefSettings.tsx";

// Rider dashboard
import RiderOverview from "./pages/dashboard/rider/RiderOverview.tsx";
import RiderEarnings from "./pages/dashboard/rider/RiderEarnings.tsx";
import RiderSettings from "./pages/dashboard/rider/RiderSettings.tsx";

// Fleet dashboard
import FleetOverview from "./pages/dashboard/fleet/FleetOverview.tsx";
import FleetDeliveries from "./pages/dashboard/fleet/FleetDeliveries.tsx";
import FleetRiders from "./pages/dashboard/fleet/FleetRiders.tsx";
import FleetSettings from "./pages/dashboard/fleet/FleetSettings.tsx";

const queryClient = new QueryClient();

function AdminRedirect() {
  const url = import.meta.env.VITE_ADMIN_URL || "http://localhost:3001";
  window.location.href = url;
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CartProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <AiChatWidget />
          <Routes>
            {/* Marketing site */}
            <Route path={ROUTES.home} element={<Home />} />
            <Route path={ROUTES.about} element={<About />} />
            <Route path={ROUTES.contact} element={<Contact />} />
            <Route path={ROUTES.join} element={<JoinUs />} />
            <Route path={ROUTES.download} element={<Download />} />
            {SURVEYS.map((survey) => (
              <Route key={survey.id} path={survey.to} element={<SurveyPage survey={survey} />} />
            ))}
            <Route path={ROUTES.category} element={<Category />} />
            <Route path="/category/:productId" element={<CategoryProduct />} />
            <Route path="/menu" element={<Menu />} />
            <Route path={ROUTES.vendors} element={<Vendors />} />
            <Route path="/vendors/:slug" element={<VendorProfile />} />
            <Route path={ROUTES.blog} element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path={ROUTES.verifyReceiptPath} element={<VerifyReceipt />} />
            <Route path="/verify" element={<VerifyReceipt />} />            <Route path={ROUTES.terms} element={<Terms />} />
            <Route path={ROUTES.privacy} element={<Privacy />} />

            {/* Auth */}
            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/register" element={<Register />} />
            <Route path="/auth/forgot-password" element={<ForgotPassword />} />
            <Route path={ROUTES.acceptInvite} element={<AcceptInvite />} />

            {/* Customer marketplace */}
            <Route path="/discover" element={<Discover />} />
            <Route path="/kitchen/:vendorSlug/:productSlug?" element={<KitchenProfile />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<ProtectedRoute roles={["customer"]}><Checkout /></ProtectedRoute>} />
            <Route path="/orders" element={<ProtectedRoute roles={["customer"]}><MyOrders /></ProtectedRoute>} />
            <Route path="/orders/:id" element={<ProtectedRoute roles={["customer"]}><OrderDetail /></ProtectedRoute>} />
            <Route path="/favorites" element={<ProtectedRoute roles={["customer"]}><Favorites /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

            {/* Chef dashboard */}
            <Route path="/chef" element={<ProtectedRoute roles={["chef"]}><ChefOverview /></ProtectedRoute>} />
            <Route path="/chef/orders" element={<ProtectedRoute roles={["chef"]}><ChefOrders /></ProtectedRoute>} />
            <Route path="/chef/menu" element={<ProtectedRoute roles={["chef"]}><ChefMenu /></ProtectedRoute>} />
            <Route path="/chef/earnings" element={<ProtectedRoute roles={["chef"]}><ChefEarnings /></ProtectedRoute>} />
            <Route path="/chef/settings" element={<ProtectedRoute roles={["chef"]}><ChefSettings /></ProtectedRoute>} />

            {/* Rider dashboard */}
            <Route path="/rider" element={<ProtectedRoute roles={["rider"]}><RiderOverview /></ProtectedRoute>} />
            <Route path="/rider/earnings" element={<ProtectedRoute roles={["rider"]}><RiderEarnings /></ProtectedRoute>} />
            <Route path="/rider/settings" element={<ProtectedRoute roles={["rider"]}><RiderSettings /></ProtectedRoute>} />

            {/* Fleet dashboard */}
            <Route path="/fleet" element={<ProtectedRoute roles={["company_rider"]}><FleetOverview /></ProtectedRoute>} />
            <Route path="/fleet/deliveries" element={<ProtectedRoute roles={["company_rider"]}><FleetDeliveries /></ProtectedRoute>} />
            <Route path="/fleet/riders" element={<ProtectedRoute roles={["company_rider"]}><FleetRiders /></ProtectedRoute>} />
            <Route path="/fleet/settings" element={<ProtectedRoute roles={["company_rider"]}><FleetSettings /></ProtectedRoute>} />

            {/* Admin — external dashboard */}
            <Route path="/admin" element={<AdminRedirect />} />
            <Route path="/admin/*" element={<AdminRedirect />} />

            {/* Legacy app paths → Android download (kept for non-routed legacy slugs) */}
            <Route path="/signup" element={<Navigate to={ROUTES.download} replace />} />
            <Route path="/explore" element={<Navigate to="/discover" replace />} />
            <Route path="/dishes" element={<Navigate to="/discover" replace />} />
            <Route path="/restaurants" element={<Navigate to="/discover" replace />} />
            <Route path="/dashboard" element={<Navigate to={ROUTES.home} replace />} />
            <Route path="/dashboard/*" element={<Navigate to={ROUTES.home} replace />} />
            <Route path="/customer/*" element={<Navigate to="/discover" replace />} />
            <Route path="/discover/orders" element={<Navigate to="/orders" replace />} />

            {/* Legacy top-level slugs (e.g. kitchen vanity URLs) → app kitchen page */}
            <Route path="/:slug" element={<RedirectToDownload />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

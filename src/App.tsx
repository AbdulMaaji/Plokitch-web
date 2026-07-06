import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "./pages/landing/Home.tsx";
import About from "./pages/landing/About.tsx";
import Contact from "./pages/landing/Contact.tsx";
import JoinUs from "./pages/landing/JoinUs.tsx";
import Category from "./pages/landing/Category.tsx";
import CategoryProduct from "./pages/landing/CategoryProduct.tsx";
import Menu from "./pages/landing/Menu.tsx";
import Vendors from "./pages/landing/Vendors.tsx";
import VendorProfile from "./pages/landing/VendorProfile.tsx";
import Blog from "./pages/landing/Blog.tsx";
import BlogPost from "./pages/landing/BlogPost.tsx";
import Terms from "./pages/landing/Terms.tsx";
import Privacy from "./pages/landing/Privacy.tsx";
import NotFound from "./pages/NotFound.tsx";
import Login from "./pages/auth/Login.tsx";
import Register from "./pages/auth/Register.tsx";
import ForgotPassword from "./pages/auth/ForgotPassword.tsx";
import AcceptInvite from "./pages/auth/AcceptInvite.tsx";
import {
  DashboardHome,
  DashboardOrders,
  DashboardMenu,
  DashboardAnalytics,
  DashboardSettings,
  DashboardUsers
} from "./components/routing/UnifiedDashboard.tsx";
import Kitchens from "./pages/customer/Kitchens.tsx";
import Discover from "./pages/customer/Discover.tsx";
import ChefProfile from "./pages/customer/ChefProfile.tsx";
import CustomerDiscoveryShell from "./components/customer/CustomerDiscoveryShell.tsx";
import LiveTrack from "./pages/customer/LiveTrack.tsx";
import Explore from "./pages/Explore.tsx";
import Dishes from "./pages/customer/Dishes.tsx";
import Restaurants from "./pages/customer/Restaurants.tsx";
import CustomerProfile from "./pages/customer/CustomerProfile.tsx";
import Cart from "./pages/customer/Cart.tsx";
import Checkout from "./pages/customer/Checkout.tsx";
import OrderConfirmation from "./pages/customer/OrderConfirmation.tsx";
import FleetOverview from "./pages/dashboard/fleet/FleetOverview.tsx";
import FleetRiders from "./pages/dashboard/fleet/FleetRiders.tsx";
import FleetDeliveries from "./pages/dashboard/fleet/FleetDeliveries.tsx";
import FleetSettings from "./pages/dashboard/fleet/FleetSettings.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";

import { CartProvider } from "./context/CartContext";
import { useParams } from "react-router-dom";

const RedirectToChef = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={`/discover/chef/${slug}`} replace />;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CartProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
        <Routes>
          {/* Public landing site */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/join" element={<JoinUs />} />
          <Route path="/category" element={<Category />} />
          <Route path="/category/:productId" element={<CategoryProduct />} />
          <Route path="/signup" element={<Navigate to="/auth/register" replace />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route path="/vendors/:slug" element={<VendorProfile />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />

          {/* Public routes */}
          <Route path="/explore" element={<Explore />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
          <Route path="/auth/forgot-password" element={<ForgotPassword />} />
          <Route path="/accept-invite" element={<AcceptInvite />} />
          <Route path="/dishes" element={<Dishes />} />
          <Route path="/restaurants" element={<Restaurants />} />
          
          {/* Chef/Vendor Routes */}
          <Route path="/chef" element={<ProtectedRoute requiredRole="chef"><DashboardHome /></ProtectedRoute>} />
          <Route path="/chef/orders" element={<ProtectedRoute requiredRole="chef"><DashboardOrders /></ProtectedRoute>} />
          <Route path="/chef/menu" element={<ProtectedRoute requiredRole="chef"><DashboardMenu /></ProtectedRoute>} />
          <Route path="/chef/analytics" element={<ProtectedRoute requiredRole="chef"><DashboardAnalytics /></ProtectedRoute>} />
          <Route path="/chef/settings" element={<ProtectedRoute requiredRole="chef"><DashboardSettings /></ProtectedRoute>} />

          {/* Rider Routes */}
          <Route path="/rider" element={<ProtectedRoute requiredRole="rider"><DashboardHome /></ProtectedRoute>} />
          <Route path="/rider/orders" element={<ProtectedRoute requiredRole="rider"><DashboardOrders /></ProtectedRoute>} />
          <Route path="/rider/analytics" element={<ProtectedRoute requiredRole="rider"><DashboardAnalytics /></ProtectedRoute>} />
          <Route path="/rider/settings" element={<ProtectedRoute requiredRole="rider"><DashboardSettings /></ProtectedRoute>} />

          {/* Fleet (delivery company) Routes */}
          <Route path="/fleet" element={<ProtectedRoute requiredRole="company_rider"><FleetOverview /></ProtectedRoute>} />
          <Route path="/fleet/riders" element={<ProtectedRoute requiredRole="company_rider"><FleetRiders /></ProtectedRoute>} />
          <Route path="/fleet/deliveries" element={<ProtectedRoute requiredRole="company_rider"><FleetDeliveries /></ProtectedRoute>} />
          <Route path="/fleet/settings" element={<ProtectedRoute requiredRole="company_rider"><FleetSettings /></ProtectedRoute>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><DashboardHome /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute requiredRole="admin"><DashboardUsers /></ProtectedRoute>} />
          <Route path="/admin/settings" element={<ProtectedRoute requiredRole="admin"><DashboardSettings /></ProtectedRoute>} />
          <Route path="/admin/analytics" element={<ProtectedRoute requiredRole="admin"><DashboardAnalytics /></ProtectedRoute>} />
          <Route path="/admin/orders" element={<ProtectedRoute requiredRole="admin"><DashboardOrders /></ProtectedRoute>} />

          {/* Fallback Legacy Redirects */}
          <Route path="/dashboard" element={<Navigate to="/" replace />} />
          <Route path="/dashboard/*" element={<Navigate to="/" replace />} />
          
          {/* Customer Routes (auth-protected Operating Environment) */}
          <Route path="/customer" element={<Navigate to="/discover" replace />} />
          
          <Route path="/discover" element={<CustomerDiscoveryShell />}>
            <Route index element={<Discover />} />
            <Route path="chef/:idOrSlug" element={<ChefProfile />} />
            <Route path="orders" element={<ProtectedRoute><LiveTrack /></ProtectedRoute>} />
            <Route path="orders/:orderId" element={<ProtectedRoute><LiveTrack /></ProtectedRoute>} />
            <Route path="checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
            <Route path="profile" element={<ProtectedRoute><CustomerProfile /></ProtectedRoute>} />
          </Route>

          {/* Payment callback landing — Paystack redirects here after checkout */}
          <Route path="/customer/orders/:orderId" element={<ProtectedRoute><OrderConfirmation /></ProtectedRoute>} />

          {/* Legacy & Clean redirects back into the Discover Operating Environment */}
          <Route path="/customer/discover" element={<Navigate to="/discover" replace />} />
          <Route path="/customer/discover/*" element={<Navigate to="/discover" replace />} />
          <Route path="/customer/kitchens" element={<Navigate to="/discover" replace />} />
          <Route path="/customer/kitchens/:idOrSlug" element={<Navigate to="/discover" replace />} />
          <Route path="/customer/marketplace" element={<Navigate to="/discover" replace />} />
          <Route path="/customer/track" element={<Navigate to="/discover/orders" replace />} />
          <Route path="/customer/track/:orderId" element={<Navigate to="/discover/orders/:orderId" replace />} />
          <Route path="/customer/cart" element={<Navigate to="/discover" replace />} />
          <Route path="/customer/checkout" element={<Navigate to="/discover/checkout" replace />} />
          <Route path="/customer/profile" element={<Navigate to="/discover/profile" replace />} />
          
          {/* Top-level restaurant wildcard slug redirects into Discover Environment */}
          <Route path="/:slug" element={<RedirectToChef />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

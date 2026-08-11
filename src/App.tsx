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
import Terms from "./pages/landing/Terms.tsx";
import Privacy from "./pages/landing/Privacy.tsx";
import NotFound from "./pages/NotFound.tsx";
import AcceptInvite from "./pages/auth/AcceptInvite.tsx";
import RedirectToDownload from "./components/routing/RedirectToDownload.tsx";
import ScrollToTop from "./components/routing/ScrollToTop.tsx";
import { AiChatWidget } from "./components/ai/AiChatWidget.tsx";
import { ROUTES } from "./lib/routes.ts";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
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
          <Route path={ROUTES.terms} element={<Terms />} />
          <Route path={ROUTES.privacy} element={<Privacy />} />

          {/* Operator onboarding — credentials setup, then download app */}
          <Route path={ROUTES.acceptInvite} element={<AcceptInvite />} />

          {/* Legacy web apps → Android download */}
          <Route path="/signup" element={<Navigate to={ROUTES.download} replace />} />
          <Route path="/auth/*" element={<RedirectToDownload />} />
          <Route path="/discover/*" element={<RedirectToDownload />} />
          <Route path="/customer/*" element={<RedirectToDownload />} />
          <Route path="/explore" element={<RedirectToDownload />} />
          <Route path="/dishes" element={<RedirectToDownload />} />
          <Route path="/restaurants" element={<RedirectToDownload />} />
          <Route path="/chef/*" element={<RedirectToDownload />} />
          <Route path="/rider/*" element={<RedirectToDownload />} />
          <Route path="/fleet/*" element={<RedirectToDownload />} />
          <Route path="/admin/*" element={<RedirectToDownload />} />
          <Route path="/dashboard/*" element={<Navigate to={ROUTES.home} replace />} />

          {/* Legacy top-level slugs (e.g. kitchen vanity URLs) */}
          <Route path="/:slug" element={<RedirectToDownload />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

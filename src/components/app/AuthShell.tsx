import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAppBody } from "@/hooks/useAppBody";
import { ROUTES } from "@/lib/routes";

export function AuthShell({
  children,
  kicker,
  title,
  subtitle,
  heroTitle,
  heroCopy,
}: {
  children: ReactNode;
  kicker?: string;
  title?: string;
  subtitle?: string;
  heroTitle?: string;
  heroCopy?: string;
}) {
  useAppBody();
  const { pathname } = useLocation();
  const onLogin = pathname.includes("/login");
  const onRegister = pathname.includes("/register");

  return (
    <div className="pk-app min-h-screen">
      <header className="pk-app-nav">
        <div className="pk-app-nav-inner">
          <Link to="/" className="flex shrink-0 items-center">
            <img
              src="/brand/plokitch-logo.svg"
              alt="Plokitch"
              width={137}
              height={32}
              className="h-8 w-auto"
            />
          </Link>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="pk-btn-outline hidden border-pk-cream text-pk-cream hover:bg-white/10 sm:inline-flex"
            >
              Home
            </Link>
            {onLogin ? (
              <Link to={ROUTES.register} className="pk-btn-primary px-5 py-2 text-sm">
                Create account
              </Link>
            ) : onRegister ? (
              <Link to={ROUTES.login} className="pk-btn-primary px-5 py-2 text-sm">
                Sign in
              </Link>
            ) : (
              <Link to={ROUTES.login} className="pk-btn-primary px-5 py-2 text-sm">
                Sign in
              </Link>
            )}
          </div>
        </div>
      </header>

      <div className="pk-auth-layout">
        <aside className="pk-auth-aside">
          <p className="pk-sr-label">Plokitch</p>
          <h2 className="pk-auth-hero-title">{heroTitle || "Where Flavour Finds You"}</h2>
          <p className="pk-auth-hero-copy">
            {heroCopy ||
              "Explore verified home kitchens in Gombe, order seamlessly, and follow every delivery — all in one place."}
          </p>
        </aside>

        <main className="pk-auth-main">
          <div className="pk-auth-card">
            <div className="pk-form-panel">
              {title && (
                <header className="mb-8">
                  {kicker && <p className="pk-sr-label">{kicker}</p>}
                  <h1 className="pk-auth-title mt-1">{title}</h1>
                  {subtitle && <p className="pk-auth-subtitle">{subtitle}</p>}
                </header>
              )}
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export function AuthFooterLink({ children }: { children: ReactNode }) {
  return <div className="pk-auth-footer">{children}</div>;
}

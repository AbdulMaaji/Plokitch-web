import { Navigate, useSearchParams } from "react-router-dom";

/** Legacy /menu route — preserves ?category= query params */
export default function Menu() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const to = category ? `/category?category=${encodeURIComponent(category)}` : "/category";
  return <Navigate to={to} replace />;
}

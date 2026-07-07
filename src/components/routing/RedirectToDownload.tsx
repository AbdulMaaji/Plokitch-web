import { Navigate } from "react-router-dom";
import { ROUTES } from "@/lib/routes";

export default function RedirectToDownload() {
  return <Navigate to={ROUTES.download} replace />;
}

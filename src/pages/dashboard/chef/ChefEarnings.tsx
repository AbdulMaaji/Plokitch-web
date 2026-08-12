import { LayoutDashboard, ClipboardList, Utensils, Wallet, Settings } from "lucide-react";
import { DashboardLayout } from "@/components/app/DashboardLayout";
import { WalletPanel } from "@/components/app/WalletPanel";

const NAV = [
  { to: "/chef", label: "Overview", icon: <LayoutDashboard size={18} /> },
  { to: "/chef/orders", label: "Orders", icon: <ClipboardList size={18} /> },
  { to: "/chef/menu", label: "Menu", icon: <Utensils size={18} /> },
  { to: "/chef/earnings", label: "Earnings", icon: <Wallet size={18} /> },
  { to: "/chef/settings", label: "Settings", icon: <Settings size={18} /> },
];

export default function ChefEarnings() {
  return (
    <DashboardLayout title="Earnings" nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
      <h1 className="pk-section-title mb-6">Earnings</h1>
      <WalletPanel />
    </DashboardLayout>
  );
}

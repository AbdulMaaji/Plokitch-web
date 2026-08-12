import { MapPin, Wallet, Settings } from "lucide-react";
import { DashboardLayout } from "@/components/app/DashboardLayout";
import { WalletPanel } from "@/components/app/WalletPanel";

const NAV = [
  { to: "/rider", label: "Deliveries", icon: <MapPin size={18} /> },
  { to: "/rider/earnings", label: "Earnings", icon: <Wallet size={18} /> },
  { to: "/rider/settings", label: "Settings", icon: <Settings size={18} /> },
];

export default function RiderEarnings() {
  return (
    <DashboardLayout title="Earnings" nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
      <h1 className="pk-section-title mb-6">Earnings</h1>
      <WalletPanel />
    </DashboardLayout>
  );
}

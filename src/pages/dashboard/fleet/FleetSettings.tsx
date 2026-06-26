import { useQuery } from "@tanstack/react-query";
import { Building2, Mail, Phone, User, Hash, Users } from "lucide-react";
import FleetLayout from "@/components/layouts/FleetLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { authClient } from "@/lib/auth-client";
import { fleetApi } from "@/lib/fleet";

const FleetSettings = () => {
  const { data: session } = authClient.useSession();
  const token = session?.session?.token;

  const { data: me, isLoading } = useQuery({
    queryKey: ["fleet-me"],
    queryFn: () => fleetApi.getMe(token!),
    enabled: !!token,
  });

  const rows = [
    { icon: Building2, label: "Company name", value: me?.companyName },
    { icon: User, label: "Contact name", value: me?.contactName },
    { icon: Mail, label: "Contact email", value: me?.contactEmail },
    { icon: Phone, label: "Contact phone", value: me?.contactPhone },
    { icon: Hash, label: "RC number", value: me?.rcNumber || "—" },
    { icon: Users, label: "Declared fleet size", value: me?.fleetSize?.toString() ?? "0" },
  ];

  return (
    <FleetLayout companyName={me?.companyName}>
      <div className="space-y-6 max-w-2xl">
        <PageHeader title="Company" subtitle="Your fleet's registered details on Plokitch." />

        <div className="bg-dark-surface border border-gold/10 rounded-2xl divide-y divide-gold/5">
          {isLoading ? (
            <div className="py-16 text-center text-sm text-muted-foreground animate-pulse">Loading…</div>
          ) : (
            rows.map((row) => (
              <div key={row.label} className="flex items-center gap-4 p-4">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <row.icon size={18} className="text-gold" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                    {row.label}
                  </p>
                  <p className="text-sm font-medium text-white truncate">{row.value || "—"}</p>
                </div>
              </div>
            ))
          )}
        </div>

        <p className="text-xs text-muted-foreground">
          Need to update these details? Contact the Plokitch team — company records are managed centrally.
        </p>
      </div>
    </FleetLayout>
  );
};

export default FleetSettings;

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Bike, MapPin, Plus, Mail, Clock, Star } from "lucide-react";
import { toast } from "sonner";
import FleetLayout from "@/components/layouts/FleetLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { authClient } from "@/lib/auth-client";
import { fleetApi, type FleetRider } from "@/lib/fleet";

function lastSeenLabel(rider: FleetRider): string {
  if (rider.isOnline) return "Online now";
  if (!rider.lastSeenAt) return "Never connected";
  const diffMs = Date.now() - new Date(rider.lastSeenAt).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

const FleetRiders = () => {
  const { data: session } = authClient.useSession();
  const token = session?.session?.token;
  const queryClient = useQueryClient();

  const [inviteOpen, setInviteOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const { data: me } = useQuery({
    queryKey: ["fleet-me"],
    queryFn: () => fleetApi.getMe(token!),
    enabled: !!token,
  });

  const { data, isLoading } = useQuery({
    queryKey: ["fleet-riders"],
    queryFn: () => fleetApi.getRiders(token!),
    enabled: !!token,
    refetchInterval: 15000,
  });

  const invite = useMutation({
    mutationFn: () => fleetApi.inviteRider(token!, email.trim(), name.trim() || undefined),
    onSuccess: (res: any) => {
      toast.success(res?.reused ? "Invitation re-sent" : "Rider invited", {
        description: `An onboarding link was emailed to ${email.trim()}.`,
      });
      setInviteOpen(false);
      setEmail("");
      setName("");
      queryClient.invalidateQueries({ queryKey: ["fleet-riders"] });
    },
    onError: (err: any) => toast.error(err?.message || "Failed to send invite"),
  });

  const riders = data?.riders ?? [];

  return (
    <FleetLayout companyName={me?.companyName}>
      <div className="space-y-6">
        <PageHeader
          title="Riders"
          subtitle="Onboard and manage the riders working under your fleet."
          action={
            <Button onClick={() => setInviteOpen(true)} className="bg-gold text-background hover:bg-gold/90 gap-2">
              <Plus size={16} /> Invite Rider
            </Button>
          }
        />

        {isLoading ? (
          <div className="py-16 text-center text-sm text-muted-foreground animate-pulse">Loading riders…</div>
        ) : riders.length === 0 ? (
          <div className="bg-dark-surface border border-gold/10 rounded-2xl py-16 px-6 text-center">
            <Bike size={36} className="text-gold/40 mx-auto mb-4" />
            <h3 className="font-heading text-lg font-bold text-white">No riders yet</h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-sm mx-auto">
              Invite riders to join your fleet. They'll get an onboarding link to set up their account and start
              accepting deliveries.
            </p>
            <Button onClick={() => setInviteOpen(true)} className="bg-gold text-background hover:bg-gold/90 gap-2 mt-6">
              <Plus size={16} /> Invite your first rider
            </Button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {riders.map((r) => (
              <div key={r.id} className="bg-dark-surface border border-gold/10 rounded-2xl p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                      <Bike size={18} className="text-gold" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-white truncate">{r.name ?? "Pending rider"}</p>
                      <p className="text-[11px] text-muted-foreground truncate">{r.email ?? "—"}</p>
                    </div>
                  </div>
                  <span
                    className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider shrink-0 ${
                      r.isOnline ? "text-green-400" : "text-muted-foreground"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${r.isOnline ? "bg-green-400 animate-pulse" : "bg-muted-foreground/50"}`}
                    />
                    {r.isOnline ? "Online" : "Offline"}
                  </span>
                </div>

                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock size={13} className="text-gold/60" /> {lastSeenLabel(r)}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin size={13} className="text-gold/60" />
                    {r.currentLocation
                      ? `${r.currentLocation.lat.toFixed(4)}, ${r.currentLocation.lng.toFixed(4)}`
                      : "Location unavailable"}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-gold/5">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Star size={13} className="text-gold/60" /> {Number(r.rating ?? 0).toFixed(1)}
                    </span>
                    <span className="text-muted-foreground">{r.totalDeliveries ?? 0} deliveries</span>
                    {!r.isVerified && (
                      <span className="text-[10px] font-bold text-amber-400 uppercase">Unverified</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent className="bg-dark-surface border-gold/20 text-white">
          <DialogHeader>
            <DialogTitle className="font-heading text-gold flex items-center gap-2">
              <Mail size={18} /> Invite a rider
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              They'll receive an email to set up their account under {me?.companyName ?? "your fleet"}.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="rider-name" className="text-xs text-muted-foreground">
                Rider name (optional)
              </Label>
              <Input
                id="rider-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Musa Bello"
                className="bg-dark-deep border-gold/10 text-white"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rider-email" className="text-xs text-muted-foreground">
                Email address
              </Label>
              <Input
                id="rider-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="rider@example.com"
                className="bg-dark-deep border-gold/10 text-white"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="ghost" onClick={() => setInviteOpen(false)} className="text-muted-foreground">
              Cancel
            </Button>
            <Button
              onClick={() => invite.mutate()}
              disabled={!email.trim() || invite.isPending}
              className="bg-gold text-background hover:bg-gold/90"
            >
              {invite.isPending ? "Sending…" : "Send Invite"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </FleetLayout>
  );
};

export default FleetRiders;

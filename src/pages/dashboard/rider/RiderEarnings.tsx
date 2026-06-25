/**
 * TODO — Rider Earnings: wire to the real payout system.
 *
 * Everything on this page is currently a placeholder. To make it live:
 *   - GET  /api/riders/me/earnings      → total balance, last payout, weekly totals
 *   - GET  /api/riders/me/transactions  → payout + withdrawal history list
 *   - POST /api/riders/me/withdraw      → initiate a withdrawal (enables the Withdraw button)
 *   - Derive each delivery payout from order.deliveryFee (already on the order table)
 *   - Replace the <EmptyState/> below with the real balance summary + transaction list.
 */
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { Wallet } from "lucide-react";

const RiderEarnings = () => {
  return (
    <DashboardLayout role="rider">
      <div className="space-y-8">
        <PageHeader
          title="Earnings"
          subtitle="Your payout summary"
          teal
          action={
            <Button
              disabled
              title="Payout system coming soon"
              variant="teal"
              className="px-10 h-12 cursor-not-allowed"
            >
              Withdraw
            </Button>
          }
        />

        <div className="card-surface rounded-lg">
          <EmptyState
            icon={<Wallet />}
            title="Earnings data coming soon"
            subtitle="Your real earnings will appear here once the payout system is connected."
          />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default RiderEarnings;

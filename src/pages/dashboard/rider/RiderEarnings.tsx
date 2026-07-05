import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  Wallet,
  TrendingUp,
  Banknote,
  Plus,
  Trash2,
  Star,
  ArrowDownToLine,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { walletApi } from "@/lib/wallet-api";

const naira = (n: number | string) => `₦${Number(n).toLocaleString(undefined, { minimumFractionDigits: 0 })}`;

const CATEGORY_LABEL: Record<string, string> = {
  delivery_earning: "Delivery earning",
  order_revenue: "Order revenue",
  payout: "Withdrawal",
  payout_reversal: "Refund",
  commission: "Commission",
  adjustment: "Adjustment",
};

const PAYOUT_STATUS: Record<string, { label: string; cls: string; icon: typeof Clock }> = {
  pending: { label: "Pending", cls: "text-amber-400", icon: Clock },
  processing: { label: "Processing", cls: "text-blue-400", icon: Clock },
  paid: { label: "Paid", cls: "text-green-400", icon: CheckCircle2 },
  failed: { label: "Failed", cls: "text-red-400", icon: XCircle },
  cancelled: { label: "Cancelled", cls: "text-muted-foreground", icon: XCircle },
};

const RiderEarnings = () => {
  const { data: session } = authClient.useSession();
  const token = session?.session?.token;
  const queryClient = useQueryClient();

  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [addBankOpen, setAddBankOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState<string>("");

  const [bankCode, setBankCode] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["wallet-summary"] });
    queryClient.invalidateQueries({ queryKey: ["wallet-transactions"] });
    queryClient.invalidateQueries({ queryKey: ["wallet-payouts"] });
    queryClient.invalidateQueries({ queryKey: ["wallet-methods"] });
  };

  const { data: summary } = useQuery({
    queryKey: ["wallet-summary"],
    queryFn: () => walletApi.getSummary(token!),
    enabled: !!token,
    refetchInterval: 30000,
  });

  const { data: transactions = [] } = useQuery({
    queryKey: ["wallet-transactions"],
    queryFn: () => walletApi.getTransactions(token!),
    enabled: !!token,
  });

  const { data: methods = [] } = useQuery({
    queryKey: ["wallet-methods"],
    queryFn: () => walletApi.getTransferMethods(token!),
    enabled: !!token,
  });

  const { data: payouts = [] } = useQuery({
    queryKey: ["wallet-payouts"],
    queryFn: () => walletApi.getPayouts(token!),
    enabled: !!token,
  });

  const { data: banks = [] } = useQuery({
    queryKey: ["wallet-banks"],
    queryFn: () => walletApi.getBanks(token!),
    enabled: !!token && addBankOpen,
  });

  const addBank = useMutation({
    mutationFn: () => {
      const bank = banks.find((b) => b.code === bankCode);
      return walletApi.addTransferMethod(token!, {
        bankName: bank?.name ?? "Bank",
        bankCode,
        accountNumber: accountNumber.trim(),
        accountName: accountName.trim() || undefined,
      });
    },
    onSuccess: () => {
      toast.success("Bank account added");
      setAddBankOpen(false);
      setBankCode("");
      setAccountNumber("");
      setAccountName("");
      invalidateAll();
    },
    onError: (e: any) => toast.error(e?.message || "Failed to add bank account"),
  });

  const removeBank = useMutation({
    mutationFn: (id: string) => walletApi.deleteTransferMethod(token!, id),
    onSuccess: () => {
      toast.success("Bank account removed");
      invalidateAll();
    },
    onError: (e: any) => toast.error(e?.message || "Failed to remove"),
  });

  const makeDefault = useMutation({
    mutationFn: (id: string) => walletApi.setDefaultTransferMethod(token!, id),
    onSuccess: () => invalidateAll(),
    onError: (e: any) => toast.error(e?.message || "Failed to update"),
  });

  const withdraw = useMutation({
    mutationFn: () => walletApi.requestPayout(token!, Number(amount), selectedMethod || undefined),
    onSuccess: () => {
      toast.success("Withdrawal requested", {
        description: "Your payout is pending review and will be settled shortly.",
      });
      setWithdrawOpen(false);
      setAmount("");
      invalidateAll();
    },
    onError: (e: any) => toast.error(e?.message || "Withdrawal failed"),
  });

  const balance = summary?.balance ?? 0;
  const defaultMethod = methods.find((m) => m.isDefault) ?? methods[0];

  const openWithdraw = () => {
    if (methods.length === 0) {
      toast.error("Add a bank account first");
      setAddBankOpen(true);
      return;
    }
    setSelectedMethod(defaultMethod?.id ?? "");
    setWithdrawOpen(true);
  };

  const stats = [
    { icon: Wallet, label: "Available Balance", value: balance, accent: "text-gold" },
    { icon: TrendingUp, label: "This Week", value: summary?.thisWeek ?? 0, accent: "text-teal" },
    { icon: Banknote, label: "Total Earned", value: summary?.totalEarned ?? 0, accent: "text-green-400" },
  ];

  return (
    <DashboardLayout role="rider">
      <div className="space-y-8">
        <PageHeader
          title="Earnings"
          subtitle="Your wallet, payouts, and transaction history"
          teal
          action={
            <Button onClick={openWithdraw} disabled={balance <= 0} variant="teal" className="px-8 h-11 gap-2">
              <ArrowDownToLine size={16} /> Withdraw
            </Button>
          }
        />

        {/* Balance stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="card-surface rounded-2xl p-6"
            >
              <s.icon size={22} className={s.accent} />
              <p className="text-3xl font-black text-foreground mt-4">{naira(s.value)}</p>
              <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mt-1">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bank accounts */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-foreground">Bank accounts</h2>
            <Button onClick={() => setAddBankOpen(true)} variant="outline-gold" className="h-9 gap-2">
              <Plus size={15} /> Add Bank
            </Button>
          </div>
          {methods.length === 0 ? (
            <div className="card-surface rounded-2xl py-8 px-6 text-center text-sm text-muted-foreground">
              No bank account yet. Add one to withdraw your earnings.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-3">
              {methods.map((m) => (
                <div key={m.id} className="card-surface rounded-2xl p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-bold text-foreground truncate">{m.bankName}</p>
                    <p className="text-sm text-muted-foreground">
                      ••{m.accountNumber.slice(-4)} · {m.accountName}
                    </p>
                    {m.isDefault && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gold mt-1">
                        <Star size={11} /> Default
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {!m.isDefault && (
                      <button
                        onClick={() => makeDefault.mutate(m.id)}
                        className="text-xs font-bold text-teal hover:underline px-2"
                      >
                        Set default
                      </button>
                    )}
                    <button
                      onClick={() => removeBank.mutate(m.id)}
                      className="text-muted-foreground hover:text-red-400 transition-colors p-1.5"
                      aria-label="Remove bank account"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Transactions + payouts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-foreground">Recent transactions</h2>
            <div className="card-surface rounded-2xl divide-y divide-white/5">
              {transactions.length === 0 ? (
                <div className="py-10 text-center text-sm text-muted-foreground">No transactions yet.</div>
              ) : (
                transactions.slice(0, 12).map((t) => {
                  const isCredit = t.type === "credit";
                  return (
                    <div key={t.id} className="flex items-center gap-3 p-4">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                          isCredit ? "bg-green-400/10 text-green-400" : "bg-red-400/10 text-red-400"
                        }`}
                      >
                        {isCredit ? <ArrowDownToLine size={16} /> : <ArrowUpRight size={16} />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-foreground truncate">
                          {CATEGORY_LABEL[t.category] ?? t.category}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {new Date(t.createdAt).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <p className={`text-sm font-bold ${isCredit ? "text-green-400" : "text-red-400"}`}>
                        {isCredit ? "+" : "−"}
                        {naira(t.amount)}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-foreground">Payout history</h2>
            <div className="card-surface rounded-2xl divide-y divide-white/5">
              {payouts.length === 0 ? (
                <div className="py-10 text-center text-sm text-muted-foreground">No withdrawals yet.</div>
              ) : (
                payouts.map((p) => {
                  const meta = PAYOUT_STATUS[p.status] ?? PAYOUT_STATUS.pending;
                  return (
                    <div key={p.id} className="flex items-center gap-3 p-4">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-foreground">{naira(p.amount)}</p>
                        <p className="text-[11px] text-muted-foreground truncate">
                          {p.destinationBankName} ••{p.destinationAccountNumber?.slice(-4)} ·{" "}
                          {new Date(p.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                        </p>
                        {p.failureReason && <p className="text-[11px] text-red-400 mt-0.5">{p.failureReason}</p>}
                      </div>
                      <span className={`flex items-center gap-1.5 text-xs font-bold ${meta.cls}`}>
                        <meta.icon size={14} /> {meta.label}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Withdraw dialog */}
      <Dialog open={withdrawOpen} onOpenChange={setWithdrawOpen}>
        <DialogContent className="bg-dark-surface border-gold/20 text-white">
          <DialogHeader>
            <DialogTitle className="font-heading text-gold">Withdraw earnings</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Available balance: {naira(balance)}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Amount (₦)</Label>
              <Input
                type="number"
                min={1}
                max={balance}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                className="bg-dark-deep border-gold/10 text-white"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Destination</Label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="w-full text-left rounded-xl bg-dark-deep border border-gold/10 px-4 py-3 text-sm text-white">
                    {(() => {
                      const m = methods.find((x) => x.id === selectedMethod) ?? defaultMethod;
                      return m ? `${m.bankName} ••${m.accountNumber.slice(-4)}` : "Select bank account";
                    })()}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-dark-surface border-gold/10 text-white w-72">
                  {methods.map((m) => (
                    <DropdownMenuItem
                      key={m.id}
                      onClick={() => setSelectedMethod(m.id)}
                      className="hover:bg-gold/10 cursor-pointer"
                    >
                      {m.bankName} ••{m.accountNumber.slice(-4)} · {m.accountName}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <DialogFooter>
            <Button variant="ghost" onClick={() => setWithdrawOpen(false)} className="text-muted-foreground">
              Cancel
            </Button>
            <Button
              variant="teal"
              onClick={() => withdraw.mutate()}
              disabled={
                withdraw.isPending ||
                !amount ||
                Number(amount) <= 0 ||
                Number(amount) > balance
              }
            >
              {withdraw.isPending ? "Requesting…" : `Withdraw ${amount ? naira(amount) : ""}`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add bank dialog */}
      <Dialog open={addBankOpen} onOpenChange={setAddBankOpen}>
        <DialogContent className="bg-dark-surface border-gold/20 text-white">
          <DialogHeader>
            <DialogTitle className="font-heading text-gold">Add bank account</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Where should we send your payouts?
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Bank</Label>
              <select
                value={bankCode}
                onChange={(e) => setBankCode(e.target.value)}
                className="w-full rounded-xl bg-dark-deep border border-gold/10 px-4 py-3 text-sm text-white outline-none"
              >
                <option value="">Select a bank…</option>
                {banks.map((b) => (
                  <option key={b.code} value={b.code}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Account number</Label>
              <Input
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="0123456789"
                inputMode="numeric"
                className="bg-dark-deep border-gold/10 text-white"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Account name</Label>
              <Input
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                placeholder="As it appears on your account"
                className="bg-dark-deep border-gold/10 text-white"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="ghost" onClick={() => setAddBankOpen(false)} className="text-muted-foreground">
              Cancel
            </Button>
            <Button
              variant="teal"
              onClick={() => addBank.mutate()}
              disabled={addBank.isPending || !bankCode || accountNumber.trim().length < 6}
            >
              {addBank.isPending ? "Adding…" : "Add Account"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default RiderEarnings;

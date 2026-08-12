import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, formatNaira, timeAgo } from "@/lib/api";
import { Spinner } from "@/components/app/AppUI";
import { toast } from "sonner";

export function WalletPanel() {
  const qc = useQueryClient();

  const { data: summary, isLoading } = useQuery({
    queryKey: ["wallet"],
    queryFn: () => api.walletSummary(),
  });
  const { data: txns } = useQuery({ queryKey: ["wallet-txns"], queryFn: () => api.walletTransactions() });
  const { data: methods } = useQuery({ queryKey: ["wallet-methods"], queryFn: () => api.transferMethods() });
  const { data: banks } = useQuery({ queryKey: ["banks"], queryFn: () => api.banks() });

  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState({ bankCode: "", accountNumber: "", bankName: "" });
  const [amount, setAmount] = useState("");

  const addMethod = useMutation({
    mutationFn: () => {
      const bank = banks?.find((b) => b.code === addForm.bankCode);
      return api.addTransferMethod({
        bankName: bank?.name || addForm.bankName || "Bank",
        bankCode: addForm.bankCode,
        accountNumber: addForm.accountNumber,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["wallet-methods"] });
      setShowAdd(false);
      setAddForm({ bankCode: "", accountNumber: "", bankName: "" });
      toast.success("Bank account added");
    },
    onError: (e: Error) => toast.error(e.message || "Could not add bank account"),
  });

  const payout = useMutation({
    mutationFn: () => api.requestPayout(Number(amount), methods?.[0]?.id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["wallet"] });
      qc.invalidateQueries({ queryKey: ["wallet-txns"] });
      setAmount("");
      toast.success("Withdrawal requested");
    },
    onError: (e: Error) => toast.error(e.message || "Could not request withdrawal"),
  });

  const deleteMethod = useMutation({
    mutationFn: (id: string) => api.deleteTransferMethod(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["wallet-methods"] });
      toast.success("Bank account removed");
    },
  });

  if (isLoading) {
    return <Spinner />;
  }

  const selectedBank = banks?.find((b) => b.code === addForm.bankCode);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="pk-stat-dark">
          <p className="pk-sr-label text-[10px] text-pk-cream/70">Current balance</p>
          <p className="pk-stat-value pk-stat-value-light mt-2">{formatNaira(summary?.balance)}</p>
          <p className="pk-muted mt-1 text-sm text-pk-cream/60">{summary?.currency}</p>
        </div>
        <div className="pk-card">
          <p className="pk-sr-label text-[10px]">Lifetime earned</p>
          <p className="pk-stat-value mt-2 text-2xl">{formatNaira(summary?.totalEarned)}</p>
        </div>
        <div className="pk-card">
          <p className="pk-sr-label text-[10px]">This week</p>
          <p className="pk-stat-value mt-2 text-2xl">{formatNaira(summary?.thisWeek)}</p>
        </div>
      </div>

      <div className="pk-card">
        <h3 className="pk-panel-title">Withdraw earnings</h3>
        {methods && methods.length > 0 ? (
          <div className="mt-4 flex flex-wrap items-end gap-3">
            <div>
              <label className="pk-label">Amount (₦)</label>
              <input type="number" min="1" className="pk-input sm:w-48" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0" />
            </div>
            <div className="min-w-40 flex-1">
              <label className="pk-label">To</label>
              <p className="rounded-lg border border-pk-divider bg-pk-amber/25 px-3 py-2.5 pk-muted text-sm">
                {methods[0].bankName} ••{methods[0].accountNumber.slice(-4)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => payout.mutate()}
              disabled={payout.isPending || !amount || Number(amount) <= 0}
              className="pk-btn pk-btn-primary"
            >
              {payout.isPending ? "Requesting…" : "Withdraw"}
            </button>
          </div>
        ) : (
          <p className="pk-muted mt-2 text-sm">Add a bank account to withdraw your earnings.</p>
        )}

        <div className="mt-5 border-t border-pk-divider pt-4">
          <div className="flex items-center justify-between">
            <h4 className="pk-panel-title text-base">Bank accounts</h4>
            <button type="button" onClick={() => setShowAdd(!showAdd)} className="pk-link text-sm">
              {showAdd ? "Cancel" : "+ Add"}
            </button>
          </div>

          {showAdd && (
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div className="sm:col-span-3">
                <label className="pk-label">Bank</label>
                <select className="pk-input" value={addForm.bankCode} onChange={(e) => setAddForm({ ...addForm, bankCode: e.target.value })}>
                  <option value="">Select bank…</option>
                  {(banks || []).map((b) => (
                    <option key={b.code} value={b.code}>{b.name}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-3">
                <label className="pk-label">Account number</label>
                <input className="pk-input" value={addForm.accountNumber} onChange={(e) => setAddForm({ ...addForm, accountNumber: e.target.value })} placeholder="0123456789" inputMode="numeric" />
              </div>
              {selectedBank && (
                <p className="pk-muted sm:col-span-3 text-xs">Account name will be verified automatically.</p>
              )}
              <button type="button" onClick={() => addMethod.mutate()} disabled={addMethod.isPending || !addForm.bankCode || !addForm.accountNumber} className="pk-btn pk-btn-primary sm:col-span-3">
                {addMethod.isPending ? "Adding…" : "Add bank account"}
              </button>
            </div>
          )}

          {methods && methods.length > 0 && (
            <div className="mt-3 space-y-2">
              {methods.map((m) => (
                <div key={m.id} className="flex items-center justify-between rounded-xl border border-pk-divider bg-white px-3 py-2 text-sm">
                  <span className="pk-muted">{m.bankName} ••{m.accountNumber.slice(-4)}{m.isDefault ? " · Default" : ""}</span>
                  <button type="button" onClick={() => deleteMethod.mutate(m.id)} className="text-red-600 hover:underline">Remove</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="pk-card">
        <h3 className="pk-panel-title">Transactions</h3>
        {!txns?.length ? (
          <p className="pk-muted mt-3 text-sm">No transactions yet.</p>
        ) : (
          <div className="mt-3 space-y-2">
            {txns.map((t) => (
              <div key={t.id} className="flex items-center justify-between border-b border-pk-divider py-2 text-sm last:border-0">
                <div>
                  <p className="pk-body font-medium capitalize">{t.category.replace(/_/g, " ")}</p>
                  <p className="pk-muted text-xs">{timeAgo(t.createdAt)} · {t.description || ""}</p>
                </div>
                <span className={`font-semibold ${t.type === "credit" ? "text-emerald-600" : "text-red-500"}`}>
                  {t.type === "credit" ? "+" : "−"}{formatNaira(t.amount)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

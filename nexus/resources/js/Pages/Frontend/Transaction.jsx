import React, { useState } from "react";
import { Head, usePage, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";

export default function Transactions() {
  const { transactions = [], auth = {}, flash = {} } = usePage().props;

  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [transferRecipient, setTransferRecipient] = useState("");

  const handleDeposit = async (e) => {
    e.preventDefault();
    if (!depositAmount || Number(depositAmount) <= 0) {
      return alert("Enter a valid deposit amount");
    }

    try {
      const res = await window.axios.post(route("payment.deposit"), {
        amount: Number(depositAmount),
        currency: "USD",
      });

      if (res.data && res.data.redirect_url) {
        window.location.href = res.data.redirect_url;
      } else {
        alert("Failed to start deposit. Try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Deposit initialization failed.");
    }
  };

  const handleWithdraw = (e) => {
    e.preventDefault();
    if (!withdrawAmount || Number(withdrawAmount) <= 0) {
      return alert("Enter a valid withdraw amount");
    }
    router.post(route("payment.withdraw"), {
      amount: Number(withdrawAmount),
    });
  };

  const handleTransfer = (e) => {
    e.preventDefault();
    if (!transferRecipient) return alert("Enter recipient user id");
    if (!transferAmount || Number(transferAmount) <= 0) {
      return alert("Enter a valid amount");
    }
    router.post(route("payment.transfer"), {
      recipient_id: Number(transferRecipient),
      amount: Number(transferAmount),
    });
  };

  return (
    <AdminLayout>
      <Head title="Transactions" />
      <div className="p-6 max-w-5xl mx-auto space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Wallet & Transactions</h1>
        </header>

        {flash.success && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded">
            {flash.success}
          </div>
        )}
        {flash.error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-2 rounded">
            {flash.error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Deposit */}
          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold mb-3">Deposit (Stripe)</h2>
            <form onSubmit={handleDeposit} className="space-y-3">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Amount (USD)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  placeholder="e.g. 25.00"
                  required
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                >
                  Deposit
                </button>
                <button
                  type="button"
                  onClick={() => setDepositAmount("")}
                  className="bg-gray-100 px-4 py-2 rounded"
                >
                  Clear
                </button>
              </div>

              <p className="text-xs text-gray-500">
                You will be redirected to Stripe Checkout to complete the
                payment.
              </p>
            </form>
          </div>

          {/* Withdraw */}
          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold mb-3">Withdraw</h2>
            <form onSubmit={handleWithdraw} className="space-y-3">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Amount (USD)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  placeholder="e.g. 50.00"
                  required
                />
              </div>

              <div className="flex gap-2">
                <button
                  className="flex-1 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded"
                  type="submit"
                >
                  Request Withdraw
                </button>
                <button
                  type="button"
                  onClick={() => setWithdrawAmount("")}
                  className="bg-gray-100 px-4 py-2 rounded"
                >
                  Clear
                </button>
              </div>

              <p className="text-xs text-gray-500">
                Demo auto-completes immediately. Replace with payout provider
                later.
              </p>
            </form>
          </div>

          {/* Transfer */}
          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold mb-3">Transfer</h2>
            <form onSubmit={handleTransfer} className="space-y-3">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Recipient User ID
                </label>
                <input
                  type="number"
                  value={transferRecipient}
                  onChange={(e) => setTransferRecipient(e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  placeholder="Recipient user id"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Amount (USD)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  placeholder="e.g. 10.00"
                  required
                />
              </div>

              <div className="flex gap-2">
                <button
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
                  type="submit"
                >
                  Send Transfer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTransferAmount("");
                    setTransferRecipient("");
                  }}
                  className="bg-gray-100 px-4 py-2 rounded"
                >
                  Clear
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* History */}
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="font-semibold mb-4">Transaction History</h2>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500">
                  <th className="py-2 pr-4">#</th>
                  <th className="py-2 pr-4">Type</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2 pr-4">Amount</th>
                  <th className="py-2 pr-4">Currency</th>
                  {/* <th className="py-2 pr-4">Reference</th> */}
                  <th className="py-2 pr-4">Date</th>
                </tr>
              </thead>
              <tbody>
                {transactions.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="py-4 text-center text-gray-500"
                    >
                      No transactions yet.
                    </td>
                  </tr>
                )}
                {transactions.map((tx) => (
                  <tr key={tx.id} className="border-t">
                    <td className="py-2 pr-4">{tx.id}</td>
                    <td className="py-2 pr-4 capitalize">{tx.type}</td>
                    <td className="py-2 pr-4">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          tx.status === "Completed"
                            ? "bg-emerald-100 text-emerald-700"
                            : tx.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-rose-100 text-rose-700"
                        }`}
                      >
                        {tx.status}
                      </span>
                    </td>
                    <td className="py-2 pr-4">
                      {Number(tx.amount ?? tx.transaction_amount).toFixed(2)}
                    </td>
                    <td className="py-2 pr-4">
                      {tx.currency ?? tx.transaction_currency ?? "USD"}
                    </td>
                    {/* <td className="py-2 pr-4 text-xs">
                      {tx.reference || "-"}
                    </td> */}
                    <td className="py-2 pr-4">
                      {new Date(tx.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

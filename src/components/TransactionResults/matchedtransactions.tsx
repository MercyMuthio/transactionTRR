import { DollarSign, AlertCircle } from "lucide-react"
import { CSVExport } from "@/components/Reconciliation/exporttocsv"
import { MatchedTransactionsProps } from "../types/types"

export function MatchedTransactions({ transactions }: MatchedTransactionsProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-200">
          {transactions.length} Transaction{transactions.length !== 1 ? 's' : ''}
        </h3>
        {transactions.length > 0 && (
          <CSVExport
            data={transactions}
            filename="matched-transactions"
            label="Export to CSV"
            variant="outline"
            size="sm"
            className="text-black border-slate-600"
          />
        )}
      </div>

      {transactions.length > 0 ? (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {transactions.map((tx, i) => (
            <div key={i} className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4">
              <div className="font-medium flex items-center gap-2 text-slate-200">
                {tx.transaction_reference}
                {tx.mismatch && (
                  <div className="flex gap-1">
                    {tx.amountMismatch && (
                      <div className="flex items-center gap-1 px-2 py-1 bg-red-500/20 border border-red-500/30 rounded text-xs text-red-300">
                        <DollarSign className="w-3 h-3" />
                        Amount
                      </div>
                    )}
                    {tx.statusMismatch && (
                      <div className="flex items-center gap-1 px-2 py-1 bg-amber-500/20 border border-amber-500/30 rounded text-xs text-amber-300">
                        <AlertCircle className="w-3 h-3" />
                        Status
                      </div>
                    )}
                  </div>
                )}
              </div>
              {tx.mismatch && (
                <div className="text-xs mt-2 space-y-1">
                  {tx.amountMismatch && (
                    <div className="flex justify-between">
                      <span className="text-red-300">Amount:</span>
                      <span>
                        <span className="text-red-300">{tx.amount}</span>
                        <span className="text-slate-400 mx-1">→</span>
                        <span className="text-emerald-300">{tx.expectedAmount}</span>
                      </span>
                    </div>
                  )}
                  {tx.statusMismatch && (
                    <div className="flex justify-between">
                      <span className="text-amber-300">Status:</span>
                      <span>
                        <span className="text-amber-300">{tx.status}</span>
                        <span className="text-slate-400 mx-1">→</span>
                        <span className="text-emerald-300">{tx.expectedStatus}</span>
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-slate-400">
          No matched transactions found
        </div>
      )}
    </div>
  )
}
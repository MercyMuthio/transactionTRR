import { CSVExport } from "@/components/Reconciliation/exporttocsv"
import { ProviderOnlyTransactionsProps } from "../types/types"




export function ProviderOnlyTransactions({ transactions }: ProviderOnlyTransactionsProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-200">
          {transactions.length} Transaction{transactions.length !== 1 ? 's' : ''}
        </h3>
        {transactions.length > 0 && (
          <CSVExport
            data={transactions}
            filename="provider-only-transactions"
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
              <div className="font-medium text-slate-200 mb-2">
                {tx.transaction_reference}
              </div>
              <div className="text-sm text-slate-400 space-y-1">
                {tx.amount && (
                  <div className="flex justify-between">
                    <span>Amount:</span>
                    <span className="text-slate-300">{tx.amount}</span>
                  </div>
                )}
                {tx.status && (
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <span className="text-slate-300">{tx.status}</span>
                  </div>
                )}
                {Object.entries(tx)
                  .filter(([key]) => !['transaction_reference', 'amount', 'status'].includes(key))
                  .map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="capitalize">{key.replace(/_/g, ' ')}:</span>
                      <span className="text-slate-300">{value}</span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-slate-400">
          No provider-only transactions found
        </div>
      )}
    </div>
  )
}
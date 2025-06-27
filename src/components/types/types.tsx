export interface Results {title: string;
    count: number;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    items: any[];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    icon: any;
    color: string;
}
export interface CSVExportProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[]
  filename: string
  label?: string
  variant?: "default" | "outline" | "secondary"
  size?: "sm" | "default" | "lg"
  className?: string
}
export interface MatchedTransaction {
  transaction_reference: string
  amount: string
  status: string
  mismatch: boolean
  amountMismatch: boolean
  statusMismatch: boolean
  expectedAmount: string
  expectedStatus: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any
}
export interface MatchedTransactionsProps {
  transactions: MatchedTransaction[]
}
export interface Transaction {
  transaction_reference: string
  amount?: string
  status?: string
  
}
export interface ProviderOnlyTransactionsProps {
  transactions: Transaction[]
}
export interface Transaction {
  transaction_reference: string
  amount?: string
  status?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any
}
export interface InternalOnlyTransactionsProps {
  transactions: Transaction[]
}


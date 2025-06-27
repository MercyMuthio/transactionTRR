"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, FileText, CheckCircle, AlertTriangle, XCircle } from "lucide-react"
import { toast } from "sonner"
import { Header } from "@/components/SiteContents/Header"
import { MatchedTransactions } from "@/components/TransactionResults/matchedtransactions"
import { InternalOnlyTransactions } from "@/components/TransactionResults/Internalonly"
import { ProviderOnlyTransactions } from "@/components/TransactionResults/Provideronly"
import { PageNavHeader } from "@/components/ui/page-nav-header"



export default function ReconciliationPage() {
  const [internalFile, setInternalFile] = useState<File | null>(null)
  const [providerFile, setProviderFile] = useState<File | null>(null)
  const [results, setResults] = useState({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    matched: [] as any[],
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    internalOnly: [] as any[],
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    providerOnly: [] as any[],
  })

  const handleFileSelect = (file: File, type: "internal" | "provider") => {
    if (type === "internal") {
      setInternalFile(file)
    } else {
      setProviderFile(file)
    }
  }

  const handleCompare = async () => {
    if (!internalFile || !providerFile) return

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const parseCSV = async (file: File): Promise<any[]> => {
      const text = await file.text()
      const [headerLine, ...lines] = text
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
      const headers = headerLine.split(",").map((h) => h.trim())

      if (!headers.includes("transaction_reference")) {
        throw new Error(
          "No transaction reference found in the CSV file. Please ensure your file contains a 'transaction_reference' column.",
        )
      }

      return lines.map((line) => {
        const values = line.split(",")
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const obj: any = {}
        headers.forEach((key, index) => {
          obj[key] = values[index]?.trim()
        })
        return obj
      })
    }

    try {
      const internalData = await parseCSV(internalFile)
      const providerData = await parseCSV(providerFile)

      const matched = []
      const internalOnly = []
      const providerOnly = [...providerData]

      for (const internalTx of internalData) {
        const matchIndex = providerOnly.findIndex((p) => p.transaction_reference === internalTx.transaction_reference)
        if (matchIndex >= 0) {
          const providerTx = providerOnly[matchIndex]
          const amountMismatch = internalTx.amount !== providerTx.amount
          const statusMismatch = internalTx.status !== providerTx.status
          const hasMismatch = amountMismatch || statusMismatch

          matched.push({
            ...internalTx,
            mismatch: hasMismatch,
            amountMismatch,
            statusMismatch,
            expectedAmount: providerTx.amount,
            expectedStatus: providerTx.status,
          })
          providerOnly.splice(matchIndex, 1)
        } else {
          internalOnly.push(internalTx)
        }
      }

      setResults({ matched, internalOnly, providerOnly })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(error.message || "An error occurred while processing the files")
      console.error(error.message)
    }
  }

  const FileUploadCard = ({
    title,
    file,
    onFileSelect,
  }: {
    title: string
    file: File | null
    onFileSelect: (file: File) => void
    type: "internal" | "provider"
  }) => (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-emerald-500/30 transition-all duration-300">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-emerald-500/10 rounded-lg">
          <FileText className="w-5 h-5 text-emerald-400" />
        </div>
        <h3 className="text-lg font-semibold text-slate-200">{title}</h3>
      </div>

      <div className="space-y-3">
        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-600 rounded-lg cursor-pointer hover:border-emerald-500/50 transition-colors duration-300">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <Upload className="w-8 h-8 mb-2 text-slate-400" />
            <p className="text-sm text-slate-400">{file ? file.name : "Click to upload CSV file"}</p>
          </div>
          <input
            type="file"
            className="hidden"
            accept=".csv"
            onChange={(e) => {
              const selectedFile = e.target.files?.[0]
              if (selectedFile) onFileSelect(selectedFile)
            }}
          />
        </label>

        {file && (
          <div className="flex items-center gap-2 text-emerald-400 text-sm">
            <CheckCircle className="w-4 h-4" />
            <span>File loaded successfully</span>
          </div>
        )}
      </div>
    </div>
  )



  const hasResults = results.matched.length > 0 || results.internalOnly.length > 0 || results.providerOnly.length > 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-white relative">
      
      <Header />
        <PageNavHeader heading="Reconciliation board" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(12, 117, 16, 0.84),transparent_50%)]" />

      <div className="relative z-10 px-6 py-12">
        <div className="max-w-6xl mx-auto space-y-10">
          
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-medium">
              <CheckCircle className="w-4 h-4" />
              Automated Transaction Reconciliation
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-slate-200 to-emerald-300 bg-clip-text text-transparent">
              Reconciliation Dashboard
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Upload your internal and provider transaction files to identify discrepancies and maintain financial
              accuracy
            </p>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Please ensure your files have transaction references before uploading
            </p>
          </div>

          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FileUploadCard
              title="Internal Transactions"
              file={internalFile}
              onFileSelect={(file) => handleFileSelect(file, "internal")}
              type="internal"
            />
            <FileUploadCard
              title="Provider Transactions"
              file={providerFile}
              onFileSelect={(file) => handleFileSelect(file, "provider")}
              type="provider"
            />
          </div>

          
          <div className="flex justify-center">
            <Button
              onClick={handleCompare}
              disabled={!internalFile || !providerFile}
              className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-8 py-3 rounded-xl font-semibold text-lg shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Compare Transactions
            </Button>
          </div>

          
          {hasResults && (
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-slate-200 mb-2">Reconciliation Results</h2>
                <p className="text-slate-400">Analysis complete - review the findings below</p>
              </div>

              <Tabs defaultValue="matched" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-slate-800/50 border border-slate-700/50">
                  <TabsTrigger 
                    value="matched" 
                    className="flex items-center gap-2 data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-400 data-[state=active]:border-emerald-500/50"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Matched ({results.matched.length})
                  </TabsTrigger>
                  <TabsTrigger 
                    value="internal" 
                    className="flex items-center gap-2 data-[state=active]:bg-amber-500/20 data-[state=active]:text-amber-400 data-[state=active]:border-amber-500/50"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    Internal Only ({results.internalOnly.length})
                  </TabsTrigger>
                  <TabsTrigger 
                    value="provider" 
                    className="flex items-center gap-2 data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400 data-[state=active]:border-red-500/50"
                  >
                    <XCircle className="w-4 h-4" />
                    Provider Only ({results.providerOnly.length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="matched" className="mt-6">
                  <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
                    <MatchedTransactions transactions={results.matched} />
                  </div>
                </TabsContent>

                <TabsContent value="internal" className="mt-6">
                  <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
                    <InternalOnlyTransactions transactions={results.internalOnly} />
                  </div>
                </TabsContent>

                <TabsContent value="provider" className="mt-6">
                  <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
                    <ProviderOnlyTransactions transactions={results.providerOnly} />
                  </div>
                </TabsContent>
              </Tabs>

             
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
                <div className="grid grid-cols-1 md:grid-cols-6 gap-6 text-center">
                  <div>
                    <div className="text-2xl font-bold text-emerald-400">{results.matched.length}</div>
                    <div className="text-slate-400 text-sm">Matched</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-amber-400">
                      {results.matched.filter((tx) => tx.mismatch).length}
                    </div>
                    <div className="text-slate-400 text-sm">Total Mismatches</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-red-400">
                      {results.matched.filter((tx) => tx.amountMismatch).length}
                    </div>
                    <div className="text-slate-400 text-sm">Amount Issues</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-amber-400">
                      {results.matched.filter((tx) => tx.statusMismatch).length}
                    </div>
                    <div className="text-slate-400 text-sm">Status Issues</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-red-400">
                      {results.internalOnly.length + results.providerOnly.length}
                    </div>
                    <div className="text-slate-400 text-sm">Unmatched</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-black">
                      {results.matched.length + results.internalOnly.length + results.providerOnly.length}
                    </div>
                    <div className="text-black text-sm">Total</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
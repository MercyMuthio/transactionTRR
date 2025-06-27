"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { toast } from "sonner"
import { CSVExportProps } from "../types/types"



export function CSVExport({
  data,
  filename,
  label = "Export CSV",
  variant = "outline",
  size = "sm",
  className = "",
}: CSVExportProps) {
  const exportToCSV = () => {
    if (!data || data.length === 0) {
      toast.error("No data to export")
      return
    }

    try {
      // Get all unique keys from the data
      const allKeys = new Set<string>()
      data.forEach((item) => {
        Object.keys(item).forEach((key) => allKeys.add(key))
      })

      const headers = Array.from(allKeys)

      // Create CSV content
      const csvContent = [
        // Header row
        headers
          .map((header) => `"${header}"`)
          .join(","),
        // Data rows
        ...data.map((row) =>
          headers
            .map((header) => {
              const value = row[header] ?? ""
              return `"${String(value).replace(/"/g, '""')}"`
            })
            .join(","),
        ),
      ].join("\n")

      // Create and download file
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
      const link = document.createElement("a")
      const url = URL.createObjectURL(blob)

      link.setAttribute("href", url)
      link.setAttribute("download", filename.endsWith(".csv") ? filename : `${filename}.csv`)
      link.style.visibility = "hidden"

      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      URL.revokeObjectURL(url)
      toast.success(`${filename} exported successfully`)
    } catch (error) {
      console.error("Export error:", error)
      toast.error("Failed to export CSV")
    }
  }

  return (
    <Button
      onClick={exportToCSV}
      variant={variant}
      size={size}
      className={`${className} hover:bg-emerald-500/10 hover:border-emerald-500/50 transition-all duration-300`}
      disabled={!data || data.length === 0}
    >
      <Download className="w-4 h-4 mr-2" />
      {label}
    </Button>
  )
}

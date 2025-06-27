"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function UploadInternalCSV({ onFileSelect }: { onFileSelect: (file: File) => void }) {
  const [fileName, setFileName] = useState("");

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      onFileSelect(file);
    }
  }

  return (
    <div className="space-y-2">
      <Label htmlFor="internalCsv" className="text-white text-sm">
        Upload Internal System CSV
      </Label>
      <Input
        id="internalCsv"
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className="cursor-pointer"
      />
      {fileName && <p className="text-slate-300 text-sm">Selected: {fileName}</p>}
    </div>
  );
}

"use client"

import { Toaster as Sonner } from "sonner"

export function Toaster() {
  return (
    <Sonner
      position="bottom-left"
      richColors
      expand
      className="z-[9999]"
    />
  )
}

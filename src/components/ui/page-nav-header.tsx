"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { ArrowLeft, MoreVertical } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useRouter } from "next/navigation"

interface PageNavHeaderProps {
  heading: string
  description?: string | React.ReactNode
  callToActions?: React.ReactNode
}

export function PageNavHeader({ heading, description, callToActions }: PageNavHeaderProps) {
  const router = useRouter()

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back()
    } else {
      router.push("/") // Fallback to home page
    }
  }

  return (
    <div className=" bg-transparent sticky top-0 z-10">
      <div className="px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left side - Back button and title */}
          <div className="flex items-center space-x-4 min-w-0 flex-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBack}
              className="flex items-center gap-2 text-white hover:text-slate-900 hover:bg-slate-100 shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back</span>
            </Button>

            <div className="min-w-0 flex-1">
              <h1 className="text-xl font-semibold text-white truncate sm:text-2xl">{heading}</h1>
              {description && <p className="mt-1 text-sm text-slate-500 truncate">{description}</p>}
            </div>
          </div>

          {/* Right side - Actions */}
          {callToActions && (
            <div className="flex items-center space-x-2 ml-4">
              {/* Desktop Actions */}
              <div className="hidden sm:flex sm:space-x-2">{callToActions}</div>

              {/* Mobile Dropdown */}
              <div className="sm:hidden">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                      <span className="sr-only">More options</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <div className="p-1 space-y-1">{callToActions}</div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

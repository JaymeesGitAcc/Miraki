import React from "react"
import { Loader2 } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-screen w-full bg-background flex flex-col items-center justify-center gap-3">
      <Loader2
        className="w-7 h-7 sm:w-8 sm:h-8 text-primary animate-spin"
        strokeWidth={2}
      />
      <p className="font-sans text-sm text-text-light">Loading...</p>
    </div>
  )
}

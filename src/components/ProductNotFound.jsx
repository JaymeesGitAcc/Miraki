import React from "react"
import { SearchX, ArrowLeft } from "lucide-react"
import { Link } from "react-router-dom"

export default function ProductNotFound({
  backHref = "/",
  backLabel = "Back to Home",
}) {
  return (
    <section className="w-full bg-background px-5 sm:px-6 py-14 sm:py-20 flex items-center justify-center">
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto mb-6 sm:mb-8 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-blush/60 flex items-center justify-center">
          <SearchX
            className="w-6 h-6 sm:w-7 sm:h-7 text-primary"
            strokeWidth={1.5}
          />
        </div>

        <p className="font-sans text-[11px] sm:text-xs tracking-[0.2em] sm:tracking-[0.25em] uppercase text-text-light mb-2 sm:mb-3">
          Product Not Found
        </p>
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-text mb-3 sm:mb-4 leading-tight px-2">
          We couldn't find this product
        </h2>
        <p className="font-sans text-sm sm:text-base text-text-secondary mb-8 sm:mb-10 max-w-md mx-auto leading-relaxed px-2">
          It may have been removed, sold out for good, or the link might be
          incorrect. Take a look at what's available instead.
        </p>

        <Link
          to={backHref}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white! font-sans text-sm sm:text-base font-medium px-6 sm:px-7 py-2 rounded-full transition-colors"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          {backLabel}
        </Link>
      </div>
    </section>
  )
}

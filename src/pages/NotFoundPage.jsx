import React from "react"
import { Home, PackageX } from "lucide-react"
import { categories } from "@/data/categories"
import { Link } from "react-router-dom"

export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-background px-5 sm:px-6 py-14 sm:py-20 flex items-center justify-center">
      <div className="w-full max-w-xl text-center">
        <div className="mx-auto mb-6 sm:mb-8 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-peach/60 flex items-center justify-center">
          <PackageX
            className="w-6 h-6 sm:w-7 sm:h-7 text-primary"
            strokeWidth={1.5}
          />
        </div>

        <p className="font-sans text-[11px] sm:text-xs tracking-[0.2em] sm:tracking-[0.25em] uppercase text-text-light mb-2 sm:mb-3">
          Error 404
        </p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-text mb-3 sm:mb-4 leading-tight px-2">
          We couldn't find{" "}
          <span className="text-primary italic">this page</span>
        </h1>
        <p className="font-sans text-sm sm:text-base text-text-secondary mb-8 sm:mb-10 max-w-md mx-auto leading-relaxed px-2">
          It may have been moved or no longer exists. Let's get you back to
          browsing.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10 sm:mb-12 px-4 sm:px-0">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white! font-sans text-sm sm:text-base font-medium px-6 sm:px-7 py-3 rounded-full transition-colors"
          >
            <Home className="w-4 h-4" strokeWidth={2} />
            Back to Home
          </Link>
        </div>

        <div className="border-t border-border pt-6 sm:pt-8">
          <p className="font-sans text-xs sm:text-sm text-text-light mb-3 sm:mb-4">
            Or find your way to a favourite
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.slice(0, 3).map((cat) => (
              <Link
                key={cat.name}
                to={`/categories/${cat.slug}`}
                className="font-sans text-xs sm:text-sm text-text-secondary bg-muted hover:bg-peach hover:text-text border border-border px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

import React from "react"
import { Palette, ArrowLeft, Bell } from "lucide-react"
import { Link } from "react-router-dom"

/**
 * ComingSoon
 * Standalone placeholder for a category/page with no products yet.
 *
 * Usage:
 *   <ComingSoon category="Poshak" />
 *
 *   <ComingSoon
 *     category="Ring Platters"
 *     message="Our ring platter collection is still being hand-painted. Check back soon!"
 *     whatsappNumber="919876543210"
 *     backHref="/shop"
 *   />
 *
 * Props:
 *   category        string  - Name of the empty category, e.g. "Poshak" (used in default title/message)
 *   title           string  - Override the heading entirely (defaults to `category`)
 *   message         string  - Override the body copy (defaults to a message built from `category`)
 *   icon            Lucide icon component - defaults to Palette
 *   backHref        string  - Link for the primary button (defaults to "/shop")
 *   backLabel       string  - Label for the primary button (defaults to "Browse All Categories")
 *   whatsappNumber  string  - If provided (digits only, with country code), shows a "Notify Me"
 *                             button that opens WhatsApp with a prefilled message
 *   notifyHref      string  - Overrides the "Notify Me" button href entirely (takes priority
 *                             over whatsappNumber)
 */
export default function ComingSoon({
  category = "This collection",
  title,
  message,
  icon: Icon = Palette,
  backHref = "/",
  backLabel = "Back to Home",
  whatsappNumber,
  notifyHref,
}) {
  const heading = title || category
  const body =
    message ||
    `We're still handcrafting ${category.toLowerCase()} collection. Check back soon, or explore what's ready now.`

  const resolvedNotifyHref =
    notifyHref ||
    (whatsappNumber
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          `Hi! Could you let me know when ${category} is available?`,
        )}`
      : null)

  return (
    <section className="w-full bg-background px-5 sm:px-6 py-14 sm:py-20 flex items-center justify-center">
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto mb-6 sm:mb-8 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-sage/50 flex items-center justify-center">
          <Icon
            className="w-6 h-6 sm:w-7 sm:h-7 text-primary"
            strokeWidth={1.5}
          />
        </div>

        <p className="font-sans text-[11px] sm:text-xs tracking-[0.2em] sm:tracking-[0.25em] uppercase text-text-light mb-2 sm:mb-3">
          Coming Soon
        </p>
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-text mb-3 sm:mb-4 leading-tight px-2">
          {heading}
        </h2>
        <p className="font-sans text-sm sm:text-base text-text-secondary mb-8 sm:mb-10 max-w-md mx-auto leading-relaxed px-2">
          {body}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 px-4 sm:px-0">
          <Link
            to={backHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white! font-sans text-sm sm:text-base font-medium px-6 sm:px-7 py-3 rounded-full transition-colors"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2} />
            {backLabel}
          </Link>

          {resolvedNotifyHref && (
            <a
              href={resolvedNotifyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-primary text-primary hover:bg-primary hover:text-white font-sans text-sm sm:text-base font-medium px-6 sm:px-7 py-3 rounded-full transition-colors"
            >
              <Bell className="w-4 h-4" strokeWidth={2} />
              Notify Me
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

import React, { useState, useEffect } from "react"
import { Heart, X } from "lucide-react"
import { WORKSHOP_IMAGES } from "@/data/workshopImages"
import SpecialTitle from "@/components/SpecialTitle"

export default function WorkshopPage() {
  const [activeIndex, setActiveIndex] = useState(null)
  const isOpen = activeIndex !== null

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActiveIndex(null)
    }
    document.addEventListener("keydown", handleKeyDown)

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = originalOverflow
    }
  }, [isOpen])

  return (
    <section className="w-full bg-background px-4 sm:px-6 py-8 sm:py-14">
      <div className="p-4">
        <SpecialTitle>Kids Workshop</SpecialTitle>
        <div className="max-w-[800px] mx-auto text-center space-y-4">
          <p className="md:font-semibold text-sm md:text-base">
            A peek into our creative sessions — where little hands learn to
            paint, craft, and create. Join us offline or online for a fun,
            hands-on experience made just for kids.
          </p>
          <div className="text-[#d97a7a] flex items-center gap-2 justify-center">
            <div className="h-[1px] w-[40px] md:w-[100px] bg-[#d97a7a] rounded"></div>
            <Heart className="fill-current h-4 w-4" />
            <div className="h-[1px] w-[40px] md:w-[100px] bg-[#d97a7a] rounded"></div>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
        {WORKSHOP_IMAGES.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActiveIndex(i)}
            className="w-full aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden bg-muted border border-border cursor-pointer transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-text/70 backdrop-blur-md animate-[nf-fade_0.2s_ease-out]"
          onClick={() => setActiveIndex(null)}
        >
          <style>{`
            @keyframes nf-fade {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes nf-pop {
              from { opacity: 0; transform: scale(0.96); }
              to { opacity: 1; transform: scale(1); }
            }
          `}</style>

          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-primary text-white border border-white/30 backdrop-blur-sm transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={2} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-[nf-pop_0.25s_ease-out] bg-surface p-2 sm:p-3 rounded-2xl shadow-2xl max-w-[90vw] max-h-[85vh]"
          >
            <img
              src={WORKSHOP_IMAGES[activeIndex]}
              alt="full image of workshop"
              className="max-w-[86vw] max-h-[78vh] sm:max-w-[80vw] object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </section>
  )
}

import { Sparkle } from "lucide-react"

function SpecialTitle({ children, className = "text-2xl md:text-3xl" }) {
  return (
    <h2
      className={`font-display text-center flex items-center gap-2 justify-center mb-4 ${className}`}
    >
      <Sparkle size={15} className="icon" />
      {children}
      <Sparkle size={15} className="icon" />
    </h2>
  )
}

export default SpecialTitle

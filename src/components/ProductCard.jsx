import { openWhatsApp } from "@/utils/whatsapp"
import { IndianRupee } from "lucide-react"

export default function ProductCard({ product, className = "" }) {
  const name = product.actualName || product.name || ""
  const imageSource = product.image || "/images/placeholder-product.webp"

  return (
    <article className={`product-card ${className}`}>
      <img src={imageSource} alt={name} loading="lazy" />
      <div className="product-content space-y-4">
        <h3 className="">{name}</h3>
        <div className="flex items-center justify-center font-bold">
          <IndianRupee size={14} className="currency" />
          <p>{product.price}</p>
        </div>
        <button className="whatsapp-btn" onClick={() => openWhatsApp(product)}>
          ◔ Enquire on WhatsApp
        </button>
      </div>
    </article>
  )
}

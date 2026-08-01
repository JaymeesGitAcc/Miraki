import { openWhatsApp } from "@/utils/whatsapp"
import { IndianRupee } from "lucide-react"
import WhatsappIcon from "@/components/icons/WhatsappIcon"
import { Link } from "react-router-dom"

export default function ProductCard({ product, className = "" }) {
  const name = product.actualName || product.name || ""
  const imageSource = product.image || "/images/placeholder-product.webp"

  return (
    <article className={`product-card ${className}`}>
      <Link to={`/products/${product.productCode}`}>
        <div className="h-[150px] overflow-hidden">
          <img
            src={imageSource}
            alt={name}
            loading="lazy"
            className="duration-150 w-full h-full scale-110 hover:scale-100 object-cover"
          />
        </div>
      </Link>
      <div className="product-content space-y-4">
        <h3 className="">{name}</h3>
        <div className="flex items-center justify-center font-bold">
          <IndianRupee size={14} className="currency" />
          <p>{product.price}</p>
        </div>
        <div className="space-y-2">
          <Link to={`/products/${product.productCode}`} className="text-xs block bg-white px-4 py-2 rounded-md text-primary! border border-primary">View product</Link>
          <button
            className="whatsapp-btn"
            onClick={() => openWhatsApp(product)}
          >
            <WhatsappIcon className="h-4 w-4" />
            Enquire on WhatsApp
          </button>
        </div>
      </div>
    </article>
  )
}

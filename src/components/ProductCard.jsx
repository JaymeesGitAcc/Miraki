import { openWhatsApp } from "@/utils/socials"
import { Eye, IndianRupee } from "lucide-react"
import WhatsappIcon from "@/components/icons/WhatsappIcon"
import { Link } from "react-router-dom"
import ShareButton from "@/components/ShareButton"

export default function ProductCard({ product, className = "" }) {
  const name = product.actualName || product.name || ""
  const imageSource = product.image || "/images/placeholder-product.webp"

  const productNumber = name ? name : product.productCode.split("-")[1]

  return (
    <article className={`product-card ${className} relative`}>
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
        <h3 className="md:text-lg!">
          {name ? name : `Design-${parseInt(productNumber)}`}
        </h3>
        <div className="flex items-center justify-center font-bold">
          <IndianRupee size={14} className="currency" />
          <p>
            {product.price}{" "}
            {product.priceLabel ? <span>{product.priceLabel}</span> : null}
          </p>
        </div>
        <div className="md:flex md:items-center md:gap-2 block space-y-2 md:space-y-0">
          <Link
            to={`/products/${product.productCode}`}
            className="flex text-primary! border border-primary items-center justify-center gap-1 text-xs block px-4 py-2 rounded-md md:text-base"
          >
            <Eye className="h-4 w-4" />
            View
          </Link>
          <button
            className="flex border border-primary! items-center justify-center w-full text-xs gap-1 py-2 text-white! rounded-md bg-primary duration-150 md:text-base hover:bg-primary-hover"
            onClick={() => openWhatsApp(product)}
          >
            <WhatsappIcon className="h-3 w-3 md:h-4 md:w-4" />
            Enquire
          </button>
          <ShareButton product={product} className="absolute top-2 right-2 z-10"/>
        </div>
      </div>
    </article>
  )
}

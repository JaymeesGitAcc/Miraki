import { openWhatsApp } from "@/utils/socials"
import { ArrowUpRight, IndianRupee } from "lucide-react"
import WhatsappIcon from "@/components/icons/WhatsappIcon"
import { Link } from "react-router-dom"
import ShareButton from "@/components/ShareButton"

export default function ProductCard({ product, className = "" }) {
  const imageSource = product.image || "/images/placeholder-product.webp"

  return (
    <article className={`product-card ${className} relative`}>
      <ShareButton product={product} className="absolute top-2 right-2 z-10" />
      <Link to={`/products/${product.productCode}`}>
        <div className="h-[180px] overflow-hidden">
          <img
            src={imageSource}
            alt="Product Image"
            loading="lazy"
            className="duration-150 w-full h-full scale-110 hover:scale-100 object-cover"
          />
        </div>
      </Link>
      <div className="product-content space-y-4">
        <div className="flex items-center justify-center font-bold">
          {product.price ? (
            <IndianRupee size={14} className="currency" />
          ) : null}

          <p className="md:text-lg!">
            {product.price}{" "}
            {product.priceLabel ? <span>{product.priceLabel}</span> : null}
          </p>
        </div>
        <div className="flex items-center justify-center gap-1 md:gap-2">
          <Link
            to={`/products/${product.productCode}`}
            className="flex text-white! bg-primary items-center justify-center gap-1 text-xs block py-1 rounded-md h-8 w-full px-2 duration-150 md:text-base hover:bg-primary-hover"
          >
            View
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            className="flex border border-primary! items-center justify-center text-xs gap-1 py-1 px-2 text-white! rounded-md bg-primary duration-150 h-8 w-full md:text-base hover:bg-primary-hover"
            onClick={() => openWhatsApp(product)}
          >
            <WhatsappIcon className="h-3 w-3" />
            Enquire
          </button>
        </div>
      </div>
    </article>
  )
}

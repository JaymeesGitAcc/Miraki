import React, { useState } from "react"
import { Star, ArrowLeft, ImageOff } from "lucide-react"
import { Link, useParams } from "react-router-dom"
import { products } from "@/data/products"
import WhatsappIcon from "@/components/icons/WhatsappIcon"
import { openWhatsApp } from "@/utils/socials"
import ProductNotFound from "@/components/ProductNotFound"
import ShareButton from "@/components/ShareButton"

export default function ProductPage() {
  const { id } = useParams()
  const [imgError, setImgError] = useState(false)

  const product = products.find((p) => p.productCode === id)

  if (!product) return <ProductNotFound />

  const {
    productCode,
    name,
    actualName,
    category,
    price,
    featured,
    image,
    priceLabel,
  } = product

  const title = name || actualName || null

  const categoryLabel = category
    ? category
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
    : null

  const formattedPrice =
    typeof price === "number" ? price.toLocaleString("en-IN") : price

  return (
    <section className="w-full bg-background px-4 sm:px-6 py-8 sm:py-14">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 md:gap-14">
          {/* image */}
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-muted border border-border">
            {featured && (
              <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 bg-primary text-white text-[11px] sm:text-xs font-sans font-medium px-3 py-1 rounded-full">
                <Star className="w-3 h-3 fill-white" strokeWidth={0} />
                Featured
              </span>
            )}

            {!imgError && image ? (
              <img
                src={image}
                alt={title || "Product image"}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-text-light">
                <ImageOff className="w-8 h-8" strokeWidth={1.5} />
                <span className="text-xs font-sans">Image unavailable</span>
              </div>
            )}
          </div>

          {/* details */}
          <div className="flex flex-col">
            {categoryLabel && (
              <span className="inline-block w-fit font-sans text-[11px] sm:text-xs uppercase tracking-wider text-text bg-blush/60 px-3 py-1 rounded-full mb-3 sm:mb-4">
                {categoryLabel}
              </span>
            )}

            {title && (
              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl text-text leading-tight mb-2">
                {title}
              </h1>
            )}

            {productCode && (
              <p className="font-sans text-xs sm:text-sm text-text-light mb-4 sm:mb-6">
                Code: {productCode}
              </p>
            )}

            <p className="font-sans text-2xl sm:text-3xl font-semibold text-text mb-6 sm:mb-8">
              ₹{formattedPrice}{" "}
              {priceLabel ? <span>{product.priceLabel}</span> : null}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-8 sm:mb-10">
              <button
                onClick={() => openWhatsApp(product)}
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white! font-sans text-sm sm:text-base font-medium px-6 py-2 rounded-full transition-colors"
              >
                <WhatsappIcon className="w-4 h-4" />
                Order on WhatsApp
              </button>
              <ShareButton product={product} showLabel={true} className="rounded-full! text-base!" />
              <Link
                to={`/categories/${category}`}
                className="inline-flex items-center justify-center gap-2 border border-primary text-primary! hover:bg-primary hover:text-white! font-sans text-sm sm:text-base font-medium px-6 py-2 rounded-full transition-colors"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={2} />
                Back to List
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

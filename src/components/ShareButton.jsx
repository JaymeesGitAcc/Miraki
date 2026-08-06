import { Share2 } from "lucide-react"

const ShareButton = ({ product, className = "", showLabel = false }) => {
  const handleShare = async () => {
    const productUrl = `${window.location.origin}/products/${product.productCode}`
    const priceLabel = product.priceLabel || ""
    // Native share is supported
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name || product.productCode,
          text: `Check out this product from Meraki by Chhavi!`,
          url: productUrl,
          price: `${product.price} ${priceLabel}`,
        })
      } catch (error) {
        // AbortError means the user simply closed the share sheet
        if (error.name !== "AbortError") {
          console.error("Error sharing product:", error)
        }
      }

      return
    }

    // Fallback for browsers that don't support navigator.share()
    try {
      await navigator.clipboard.writeText(productUrl)
      alert("Product link copied!")
    } catch (error) {
      console.error("Failed to copy product link:", error)
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className={`flex items-center justify-center p-2 gap-2 bg-primary text-xs text-white! rounded-md duration-150 md:text-base hover:bg-primary-hover ${className}`}
      title="share"
      aria-label="Share product"
    >
      <Share2 className="h-4 w-4" />
      {showLabel && <span>Share this Product</span>}
    </button>
  )
}

export default ShareButton

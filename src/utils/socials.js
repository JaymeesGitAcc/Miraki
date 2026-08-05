const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER

export function openWhatsApp(product) {
  if (!product) {
    return window.open(`https://wa.me/${WHATSAPP_NUMBER}`)
  }

  const name = product.name || product.category
  const productUrl = `${window.location.origin}/products/${product.productCode}`
  const priceLabel = product.priceLabel || ""
  const message = `Hi Meraki!

I'm interested in this product:-
Product: ${name}
Product Code: ${product.productCode}
Price: ₹${product.price} ${priceLabel}
Product Link:
${productUrl}

Could you please share more details?`

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message,
  )}`

  window.open(url, "_blank", "noopener,noreferrer")
}

import { categories } from "@/data/categories"

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER

export function openWhatsApp(product) {
  if (!product) {
    return window.open(`https://wa.me/${WHATSAPP_NUMBER}`)
  }

  const category = categories.find((cat) => cat.slug === product.category)
  const productUrl = `${window.location.origin}/products/${product.productCode}`
  const priceInfo = product.price
    ? `Price: ₹${product.price} ${product.priceLabel || ""}\n`
    : ""

  const message = `Hi Meraki!

I'm interested in this product:-
Product Type: ${category.name}
Product Code: ${product.productCode}
${priceInfo}Product Link:
${productUrl}

Could you please share more details?`

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

  window.open(url, "_blank", "noopener,noreferrer")
}

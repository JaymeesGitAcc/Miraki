const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER

export function openWhatsApp(product) {
  const message = `Hi Meraki!

I'm interested in this product:-
Product: ${product.name}
Product Code: ${product.productCode}
Price: ₹${product.price}

Could you please share more details?`

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message,
  )}`

  window.open(url, "_blank", "noopener,noreferrer")
}

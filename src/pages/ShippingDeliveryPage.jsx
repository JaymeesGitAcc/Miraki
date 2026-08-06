const sections = [
  {
    heading: "1. Shipping Locations",
    body: `We currently ship Meraki By Chhavi products within India. If you are located outside our shipping zone, please contact us at meraki.by.chhavi@gmail.com to discuss potential shipping options.`,
  },
  {
    heading: "2. Processing Time",
    body: `All orders are processed within 3-4 business days after your order is confirmed.

Orders placed on weekends or public holidays will be processed on the next business day.

Custom orders or large quantities may require additional processing time, which will be communicated to you.`,
  },
  {
    heading: "3. Shipping Methods and Delivery Times",
    body: `Delivery times are estimates and can vary based on your location and external factors such as weather, logistical issues, or carrier delays. Generally it takes 7-10 business days to deliver the product.`,
  },
  {
    heading: "4. Shipping Charges",
    body: `Shipping charges are calculated based on the shipping method chosen, the delivery location, and the total weight/size of the items ordered.`,
  },
  {
    heading: "5. Order Tracking",
    body: `Once your order is shipped, you will receive a shipping confirmation with a tracking number through WhatsApp.`,
  },
  {
    heading: "6. Delivery Address",
    body: `Please ensure that the shipping address provided is accurate and complete. We will not be responsible for delays or lost shipments due to incorrect or incomplete addresses.`,
  },
  {
    heading: "7. Failed Delivery Attempts",
    body: `If the carrier attempts to deliver your package and you are unavailable, the carrier may leave a notice or contact you to arrange a new delivery attempt. In some cases, the package may be returned to us if delivery attempts are unsuccessful.

If a package is returned to us due to:`,
    list: [
      "Incorrect address provided by the customer",
      "Unsuccessful delivery attempts",
    ],
    after: `You will be responsible for any additional shipping costs to re-ship the package.`,
  },
  {
    heading: "8. Damaged or Lost Packages",
    body: `We take great care to ensure that your order arrives safely. However, in the event that your order arrives damaged or is lost during transit, please contact us within 48 hours of delivery with the following details:`,
    list: [
      "Your order number",
      "A description of the issue",
      "Photos and complete 360° videos of the damaged package",
    ],
    note: `Note: a 360° video while opening the product is necessary. Without this we will not take the guarantee of the damaged product.`,
    after: `We will work with the shipping carrier to resolve the issue and may offer a replacement or refund based on the situation.`,
  },
]

export default function ShippingDeliveryPage() {
  return (
    <section className="w-full bg-background px-5 sm:px-6 py-12 sm:py-20">
      <div className="max-w-3xl mx-auto">
        <p className="font-sans text-[11px] sm:text-xs tracking-[0.2em] sm:tracking-[0.25em] uppercase text-text-light mb-2 sm:mb-3">
          Legal
        </p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-text mb-6 sm:mb-8 leading-tight">
          Shipping and Delivery
        </h1>

        <div className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed mb-10 sm:mb-12">
          <p>
            At Meraki By Chhavi, we strive to provide efficient and reliable
            delivery of our crafts and gift items. This Shipment and Delivery
            Policy outlines the terms and conditions for the shipping and
            delivery of our products. Please read it carefully before making a
            purchase.
          </p>
        </div>

        <div className="space-y-8 sm:space-y-10">
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-display text-xl sm:text-2xl text-text mb-2.5 sm:mb-3">
                {section.heading}
              </h2>
              <div className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed space-y-3 sm:space-y-4">
                {section.body.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}

                {section.list && (
                  <ul className="list-disc pl-5 space-y-1.5">
                    {section.list.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}

                {section.note && (
                  <p className="text-text bg-muted border border-border rounded-lg px-4 py-3 text-sm">
                    {section.note}
                  </p>
                )}

                {section.after && <p>{section.after}</p>}
              </div>
            </div>
          ))}

          <div className="pt-2">
            <h2 className="font-display text-xl sm:text-2xl text-text mb-2.5 sm:mb-3">
              10. Contact Us
            </h2>
            <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed">
              For any questions regarding shipment and delivery, please contact
              our Customer Support at:{" "}
              <a
                href="mailto:meraki.by.chhavi@gmail.com"
                className="text-primary! hover:text-primary-hover! underline! underline-offset-2!"
              >
                meraki.by.chhavi@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

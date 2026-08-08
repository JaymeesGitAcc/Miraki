import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "Are all your products really handmade?",
    answer:
      "Yes! Every piece — from rakhis to wall hangings to gift hampers — is handcrafted by our team, so small variations in color, size, or finish are part of the charm rather than a flaw.",
  },
  {
    question: "How do I place an order?",
    answer:
      'Browse our collection, pick the items you love, and tap "Order on WhatsApp" on the product page. Our team will confirm availability, pricing, and delivery details with you directly over chat.',
  },
  {
    question: "How long does delivery take?",
    answer:
      "Orders are typically processed within 3-4 business days and delivered within 7-10 business days, depending on your location. You'll receive a tracking update on WhatsApp once your order ships.",
  },
  {
    question: "What if my order arrives damaged?",
    answer:
      "We're sorry if that happens! Please reach out within 48 hours of delivery with your order number and a 360° video of the unboxing — this helps us process a replacement or refund quickly.",
  },
  {
    question: "Do you offer customization or bulk orders?",
    answer:
      "Yes, we love custom projects and bulk orders for weddings, festivals, and corporate gifting. Message us on WhatsApp with your requirements and we'll work out the details together.",
  },
  {
    question: "Do you conduct workshops for kids?",
    answer:
      "Absolutely — we run both offline and online craft workshops for kids, designed to be fun, creative, and hands-on. Check out our Workshops page for photos and more details.",
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (i) => setOpenIndex(openIndex === i ? -1 : i)

  return (
    <section className="w-full bg-background px-5 sm:px-6 py-12 sm:py-20">
      <div className="max-w-3xl mx-auto">
        <p className="font-sans text-[11px] sm:text-xs tracking-[0.2em] sm:tracking-[0.25em] uppercase text-text-light mb-2 sm:mb-3">
          Support
        </p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-text mb-3 sm:mb-4 leading-tight">
          Frequently Asked Questions
        </h1>
        <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed mb-8 sm:mb-12 max-w-xl">
          Got a question about our products, orders, or workshops? Here are a
          few answers to get you started — reach out on WhatsApp if you don't
          see what you're looking for.
        </p>

        <div className="divide-y divide-border border-t border-b border-border">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div key={i}>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 py-4 sm:py-5 text-left"
                >
                  <span className="font-sans text-sm sm:text-base font-medium text-text">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={2}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed pb-4 sm:pb-5 pr-8">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

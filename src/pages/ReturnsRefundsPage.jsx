const H2 = ({ children }) => (
  <h2 className="font-display text-xl sm:text-2xl text-text mb-2.5 sm:mb-3">
    {children}
  </h2>
)

const H3 = ({ children }) => (
  <h3 className="font-sans text-sm sm:text-base font-semibold text-text mb-2">
    {children}
  </h3>
)

const P = ({ children }) => (
  <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed">
    {children}
  </p>
)

const BulletList = ({ items }) => (
  <ul className="list-disc pl-5 space-y-1.5 font-sans text-sm sm:text-base text-text-secondary leading-relaxed">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
)

const Note = ({ children }) => (
  <p className="font-sans text-sm text-text bg-muted border border-border rounded-lg px-4 py-3">
    {children}
  </p>
)

export default function ReturnsRefundsPage() {
  return (
    <section className="w-full bg-background px-5 sm:px-6 py-12 sm:py-20">
      <div className="max-w-3xl mx-auto">
        <p className="font-sans text-[11px] sm:text-xs tracking-[0.2em] sm:tracking-[0.25em] uppercase text-text-light mb-2 sm:mb-3">
          Legal
        </p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-text mb-6 sm:mb-8 leading-tight">
          Returns and Refunds Policy
        </h1>

        <div className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed mb-10 sm:mb-12">
          <p>
            At Meraki By Chhavi, we strive to ensure customer satisfaction with
            the quality of crafts and gift items. This policy outlines the terms
            and conditions regarding returns, refunds, and cancellations. Please
            read these carefully before making a purchase.
          </p>
        </div>

        <div className="space-y-10 sm:space-y-12">
          {/* 1. Return Policy */}
          <div>
            <H2>1. Return Policy</H2>

            <div className="space-y-4 sm:space-y-5">
              <div>
                <H3>a. Eligibility for Returns</H3>
                <div className="space-y-2.5">
                  <P>
                    We accept returns only in the case of defective or damaged
                    products. If you receive a product that is damaged or
                    defective upon arrival, you are eligible for a return under
                    the following conditions:
                  </P>
                  <BulletList
                    items={[
                      "The product must be unused and in its original packaging.",
                      "You must notify us within 7 days of receiving the product.",
                      "A valid proof of purchase (such as a receipt or order confirmation) must be provided.",
                      "A 360° video is necessary while opening the product received from us. Without this, no action will be taken on the defective goods.",
                    ]}
                  />
                </div>
              </div>

              <div>
                <H3>b. Non-Returnable Products</H3>
                <BulletList
                  items={[
                    "Products that have been used, altered, or tampered with.",
                    "Products purchased more than 7 days ago.",
                  ]}
                />
              </div>

              <div>
                <H3>c. Process for Returning Products</H3>
                <div className="space-y-2.5">
                  <P>
                    To initiate a return, please contact us at:{" "}
                    <a
                      href="mailto:meraki.by.chhavi@gmail.com"
                      className="text-primary hover:text-primary-hover underline underline-offset-2"
                    >
                      meraki.by.chhavi@gmail.com
                    </a>
                  </P>
                  <P>
                    After confirming the eligibility of the return, we will
                    provide instructions for returning the product to our
                    designated warehouse or office.
                  </P>
                  <P>
                    The product must be shipped back to us in its original
                    condition, along with all accessories, manuals, and
                    packaging.
                  </P>
                  <Note>
                    Note: Return shipping charges are the responsibility of the
                    customer unless the product was defective or damaged upon
                    delivery.
                  </Note>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Refund Policy */}
          <div>
            <H2>2. Refund Policy</H2>

            <div className="space-y-4 sm:space-y-5">
              <div>
                <H3>a. Refund Eligibility</H3>
                <div className="space-y-2.5">
                  <P>Refunds are only applicable if:</P>
                  <BulletList
                    items={[
                      "The product was found to be defective or damaged upon delivery.",
                      "The returned product passes our inspection and meets all the return eligibility requirements.",
                    ]}
                  />
                </div>
              </div>

              <div>
                <H3>b. Refund Process</H3>
                <div className="space-y-2.5">
                  <P>
                    Once we receive and inspect your returned product, we will
                    notify you of the approval or rejection of your refund. If
                    approved, refunds will be processed and credited to your
                    original method of payment within 10-15 business days.
                  </P>
                  <Note>
                    Note: Shipping fees are non-refundable, except in cases
                    where the product was defective or damaged.
                  </Note>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Cancellation Policy */}
          <div>
            <H2>3. Cancellation Policy</H2>

            <div className="space-y-4 sm:space-y-5">
              <div>
                <H3>a. Order Cancellations</H3>
                <div className="space-y-2.5">
                  <P>
                    Orders can only be cancelled under the following conditions:
                  </P>
                  <BulletList
                    items={[
                      "You can cancel your order within 12 hours of placing it, provided it has not yet been shipped.",
                    ]}
                  />
                  <P>
                    To cancel your order, contact us immediately at:{" "}
                    <a
                      href="mailto:meraki.by.chhavi@gmail.com"
                      className="text-primary hover:text-primary-hover underline underline-offset-2"
                    >
                      meraki.by.chhavi@gmail.com
                    </a>
                  </P>
                </div>
              </div>

              <div>
                <H3>b. Non-Cancellable Orders</H3>
                <P>
                  Orders that have been shipped or dispatched are not eligible
                  for cancellation.
                </P>
              </div>

              <div>
                <H3>c. Refund for Cancelled Orders</H3>
                <P>
                  If your order cancellation is approved within the eligible
                  period, you will receive a full refund within 10-15 business
                  days via your original payment method.
                </P>
              </div>
            </div>
          </div>

          {/* 4. Contact Us */}
          <div>
            <H2>4. Contact Us</H2>
            <P>
              For any issues related to returns, refunds, or cancellations,
              please contact us at:{" "}
              <a
                href="mailto:meraki.by.chhavi@gmail.com"
                className="text-primary hover:text-primary-hover underline underline-offset-2"
              >
                meraki.by.chhavi@gmail.com
              </a>
              <br />
              Or WhatsApp us at:{" "}
              <a
                href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary-hover underline underline-offset-2"
              >
                {import.meta.env.VITE_WHATSAPP_NUMBER.toString()
                  .split("")
                  .slice(2)
                  .join("")}
              </a>
            </P>
          </div>
        </div>
      </div>
    </section>
  )
}

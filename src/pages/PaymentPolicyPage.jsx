import React from "react"

const H2 = ({ children }) => (
  <h2 className="font-display text-xl sm:text-2xl text-text mb-2.5 sm:mb-3">
    {children}
  </h2>
)

const P = ({ children }) => (
  <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed">
    {children}
  </p>
)

export default function PaymentPolicyPage() {
  return (
    <section className="w-full bg-background px-5 sm:px-6 py-12 sm:py-20">
      <div className="max-w-3xl mx-auto">
        <p className="font-sans text-[11px] sm:text-xs tracking-[0.2em] sm:tracking-[0.25em] uppercase text-text-light mb-2 sm:mb-3">
          Legal
        </p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-text mb-6 sm:mb-8 leading-tight">
          Payment Policy
        </h1>

        <div className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed mb-10 sm:mb-12">
          <p>Following are the list of accessible payment choices:</p>
        </div>

        <div className="space-y-8 sm:space-y-10">
          <div>
            <H2>Debit Cards</H2>
            <P>
              We accept payments made using Visa, MasterCard, RuPay and Maestro
              debit cards.
            </P>
          </div>

          <div>
            <H2>Credit Cards</H2>
            <P>
              We accept payments using Visa, MasterCard and Diners Club credit
              cards.
            </P>
          </div>

          <div>
            <H2>Internet Banking</H2>
            <P>
              We accept practically all internet banking payment options
              available in India, including HDFC, Axis, ICICI, SBI, PNB,
              Citibank, Kotak Mahindra Bank and many more.
            </P>
          </div>

          <div>
            <H2>Bank Transfer</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>
                We accept payment through fund transfer. Your order will not
                ship until we receive payment. Our current bank account details
                are given below:
              </P>

              <div className="font-sans text-sm text-text-secondary bg-muted border border-border rounded-lg px-5 py-4 space-y-1.5">
                <p>
                  <span className="text-text font-medium">Bank:</span> Bank of
                  Baroda
                </p>
                <p>
                  <span className="text-text font-medium">Branch:</span>{" "}
                  Betiahata Branch
                </p>
                <p>
                  <span className="text-text font-medium">Account Name:</span>{" "}
                  Chhavi Tibrewal
                </p>
                <p>
                  <span className="text-text font-medium">Account No:</span>{" "}
                  57320100002911
                </p>
                <p>
                  <span className="text-text font-medium">IFSC:</span>{" "}
                  BARB0BETIAH
                </p>
              </div>
            </div>
          </div>

          <div>
            <H2>UPI</H2>
            <P>We also accept payments through UPI payment options.</P>
          </div>

          <div className="pt-2">
            <p className="font-sans text-sm text-text bg-muted border border-border rounded-lg px-4 py-3 mb-4">
              N.B. We will not process any order until we receive 100% payment.
            </p>
            <P>
              For any questions regarding payment, please contact our Customer
              Support at:{" "}
              <a
                href="mailto:meraki.by.chhavi@gmail.com"
                className="text-primary hover:text-primary-hover underline underline-offset-2"
              >
                meraki.by.chhavi@gmail.com
              </a>
            </P>
          </div>
        </div>
      </div>
    </section>
  )
}

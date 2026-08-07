const toc = [
  ["introduction", "Introduction"],
  ["licence-to-use-website", "2. Licence to Use Website"],
  ["acceptable-use", "3. Acceptable Use"],
  ["registration-and-accounts", "4. Registration and Accounts"],
  ["user-login-details", "5. User Login Details"],
  ["cancellation-and-suspension", "6. Cancellation and Suspension of Account"],
  ["your-content-licence", "7. Your Content: Licence"],
  ["your-content-rules", "8. Your Content: Rules"],
  ["limited-warranties", "9. Limited Warranties"],
  ["breaches", "10. Breaches of These Terms and Conditions"],
  ["variation", "11. Variation"],
  ["assignment", "12. Assignment"],
  ["severability", "13. Severability"],
  ["third-party-rights", "14. Third Party Rights"],
  ["entire-agreement", "15. Entire Agreement"],
  ["law-and-jurisdiction", "16. Law and Jurisdiction"],
  ["our-details", "17. Our Details"],
]

const H2 = ({ id, children }) => (
  <h2
    id={id}
    className="font-display text-xl sm:text-2xl text-text mb-2.5 sm:mb-3 scroll-mt-24 md:scroll-mt-32"
  >
    {children}
  </h2>
)

const P = ({ children }) => (
  <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed">
    {children}
  </p>
)

const AlphaList = ({ items }) => (
  <ul className="list-[lower-alpha] pl-5 space-y-1.5 font-sans text-sm sm:text-base text-text-secondary leading-relaxed">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
)

export default function TermsConditionsPage() {
  return (
    <section className="w-full bg-background px-5 sm:px-6 py-12 sm:py-20">
      <div className="max-w-3xl mx-auto">
        <p className="font-sans text-[11px] sm:text-xs tracking-[0.2em] sm:tracking-[0.25em] uppercase text-text-light mb-2 sm:mb-3">
          Legal
        </p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-text mb-6 sm:mb-8 leading-tight">
          Terms &amp; Conditions
        </h1>

        {/* Table of contents */}
        <nav className="bg-muted border border-border rounded-xl px-5 py-5 sm:px-6 sm:py-6 mb-10 sm:mb-12">
          <p className="font-sans text-xs uppercase tracking-wider text-text-light mb-3">
            On this page
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
            {toc.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="font-sans text-sm text-text-secondary hover:text-primary transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-8 sm:space-y-10">
          {/* Introduction */}
          <div>
            <H2 id="introduction">Introduction</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>
                1. These terms and conditions shall govern your use of our
                website.
              </P>
              <P>
                1.1. By using our website, you accept these terms and conditions
                in full; accordingly, if you disagree with these terms and
                conditions or any part of these terms and conditions, you must
                not use our website.
              </P>
              <P>
                1.2. If you register with our website, submit any material to
                our website, or use any of our website services, we will ask you
                to expressly agree to these terms and conditions.
              </P>
              <P>
                1.3. You must be at least 18 years of age to use our website; by
                using our website or agreeing to these terms and conditions, you
                warrant and represent to us that you are at least 18 years of
                age.
              </P>
              <P>
                1.4. Our website uses cookies; by using our website or agreeing
                to these terms and conditions, you consent to our use of cookies
                in accordance with the terms of our{" "}
                <a
                  href="/privacy-policy"
                  className="text-primary hover:text-primary-hover underline underline-offset-2"
                >
                  Privacy Policy
                </a>
                .
              </P>
            </div>
          </div>

          {/* 2. Licence to use website */}
          <div>
            <H2 id="licence-to-use-website">2. Licence to Use Website</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>2.1. You may:</P>
              <AlphaList
                items={[
                  "view pages from our website in a web browser;",
                  "download pages from our website for caching in a web browser;",
                  "print pages from our website; and",
                  "use our website services by means of a web browser,",
                ]}
              />
              <P>
                subject to the other provisions of these terms and conditions.
              </P>
              <P>
                2.2. Except as expressly permitted by the provisions of these
                terms and conditions, you must not download any material from
                our website or save any such material to your computer.
              </P>
              <P>
                2.3. You may only use our website for your own personal
                purposes, and you must not use our website for any other
                purposes.
              </P>
              <P>
                2.4. Except as expressly permitted by these terms and
                conditions, you must not edit or otherwise modify any material
                on our website.
              </P>
              <P>
                2.5. Unless you own or control the relevant rights in the
                material, you must not:
              </P>
              <AlphaList
                items={[
                  "re-publish material from our website (including republication on another website);",
                  "sell, rent or sub-license material from our website;",
                  "show any material from our website in public;",
                  "exploit material from our website for a commercial purpose; or",
                  "re-distribute material from our website.",
                ]}
              />
              <P>
                2.6. We reserve the right to restrict access to areas of our
                website, or indeed our whole website, at our discretion; you
                must not circumvent or bypass, or attempt to circumvent or
                bypass, any access restriction measures on our website.
              </P>
            </div>
          </div>

          {/* 3. Acceptable use */}
          <div>
            <H2 id="acceptable-use">3. Acceptable Use</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>3.1. You must not:</P>
              <AlphaList
                items={[
                  "use our website in any way or take any action that causes, or may cause, damage to the website or impairment of the performance, availability or accessibility of the website;",
                  "use our website in any way that is unlawful, illegal, fraudulent or harmful, or in connection with any unlawful, illegal, fraudulent or harmful purpose or activity;",
                  "use our website to copy, store, host, transmit, send, use, publish or distribute any material which consists of (or is linked to) any spyware, computer virus, Trojan horse, worm, keystroke logger, rootkit or other malicious computer software;",
                  "conduct any systematic or automated data collection activities (including without limitation scraping, data mining, data extraction and data harvesting) on or in relation to our website without our express written consent;",
                  "access or otherwise interact with our website using any robot, spider or other automated means, except for the purpose of search engine indexing;",
                  "violate the directives set out in the robots.txt file for our website; or",
                  "use data collected from our website for any direct marketing activity (including without limitation email marketing, SMS marketing, telemarketing and direct mailing).",
                ]}
              />
              <P>
                3.2. You must not use data collected from our website to contact
                individuals, companies or other persons or entities.
              </P>
              <P>
                3.3. You must ensure that all the information you supply to us
                through our website, or in relation to our website, is true,
                accurate, current, complete and non-misleading.
              </P>
            </div>
          </div>

          {/* 4. Registration and accounts */}
          <div>
            <H2 id="registration-and-accounts">4. Registration and Accounts</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>
                4.1. You may register for an account with our website by
                completing and submitting the account registration form on our
                website, and clicking on the verification link in the email that
                the website will send to you.
              </P>
              <P>
                4.2. You must not allow any other person to use your account to
                access the website.
              </P>
              <P>
                4.3. You must notify us in writing immediately if you become
                aware of any unauthorised use of your account.
              </P>
              <P>
                4.4. You must not use any other person's account to access the
                website unless you have that person's express permission to do
                so.
              </P>
            </div>
          </div>

          {/* 5. User login details */}
          <div>
            <H2 id="user-login-details">5. User Login Details</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>
                5.1. If you register for an account with our website, you will
                be asked to choose a user ID and password.
              </P>
              <P>
                5.2. Your user ID must not be liable to mislead; you must not
                use your account or user ID for or in connection with the
                impersonation of any person.
              </P>
              <P>5.3. You must keep your password confidential.</P>
              <P>
                5.4. You must notify us in writing immediately if you become
                aware of any disclosure of your password.
              </P>
              <P>
                5.5. You are responsible for any activity on our website arising
                out of any failure to keep your password confidential, and may
                be held liable for any losses arising out of such a failure.
              </P>
            </div>
          </div>

          {/* 6. Cancellation and suspension of account */}
          <div>
            <H2 id="cancellation-and-suspension">
              6. Cancellation and Suspension of Account
            </H2>
            <div className="space-y-3 sm:space-y-4">
              <P>6.1. We may:</P>
              <AlphaList
                items={[
                  "suspend your account;",
                  "cancel your account; and/or",
                  "edit your account details,",
                ]}
              />
              <P>
                at any time in our sole discretion without notice or
                explanation.
              </P>
              <P>
                6.2. You may cancel your account on our website using your
                account control panel on the website.
              </P>
            </div>
          </div>

          {/* 7. Your content: licence */}
          <div>
            <H2 id="your-content-licence">7. Your Content: Licence</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>
                7.1. In these terms and conditions, "your content" means all
                works and materials (including without limitation text,
                graphics, images, audio material, video material, audio-visual
                material, scripts, software and files) that you submit to us or
                our website for storage or publication on, processing by, or
                transmission via, our website.
              </P>
              <P>
                7.2. You grant to us a worldwide, irrevocable, non-exclusive,
                royalty-free licence to reproduce, store and publish your
                content on and in relation to this website and any successor
                website.
              </P>
              <P>
                7.3. You hereby waive all your moral rights in your content to
                the maximum extent permitted by applicable law; and you warrant
                and represent that all other moral rights in your content have
                been waived to the maximum extent permitted by applicable law.
              </P>
              <P>
                7.4. You may edit your content to the extent permitted using the
                editing functionality made available on our website.
              </P>
              <P>
                7.5. Without prejudice to our other rights under these terms and
                conditions, if you breach any provision of these terms and
                conditions in any way, or if we reasonably suspect that you have
                breached these terms and conditions in any way, we may delete,
                unpublish or edit any or all of your content.
              </P>
            </div>
          </div>

          {/* 8. Your content: rules */}
          <div>
            <H2 id="your-content-rules">8. Your Content: Rules</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>
                8.1. You warrant and represent that your content will comply
                with these terms and conditions.
              </P>
              <P>
                8.2. Your content must not be illegal or unlawful, must not
                infringe any person's legal rights, and must not be capable of
                giving rise to legal action against any person (in each case in
                any jurisdiction and under any applicable law).
              </P>
              <P>
                8.3. Your content, and the use of your content by us in
                accordance with these terms and conditions, must not:
              </P>
              <AlphaList
                items={[
                  "be libellous or maliciously false;",
                  "be obscene or indecent;",
                  "infringe any copyright, moral right, database right, trade mark right, design right, right in passing off, or other intellectual property right;",
                  "infringe any right of confidence, right of privacy or right under data protection legislation;",
                  "constitute negligent advice or contain any negligent statement;",
                  "constitute an incitement to commit a crime, instructions for the commission of a crime or the promotion of criminal activity;",
                  "be in contempt of any court, or in breach of any court order;",
                  "be in breach of racial or religious hatred or discrimination legislation;",
                  "be blasphemous;",
                  "be in breach of official secrets legislation;",
                  "be in breach of any contractual obligation owed to any person;",
                  "depict violence in an explicit, graphic or gratuitous manner;",
                  "be pornographic, lewd, suggestive or sexually explicit;",
                  "be untrue, false, inaccurate or misleading;",
                  "consist of or contain any instructions, advice or other information which may be acted upon and could, if acted upon, cause illness, injury or death, or any other loss or damage;",
                  "constitute spam;",
                  "be offensive, deceptive, fraudulent, threatening, abusive, harassing, anti-social, menacing, hateful, discriminatory or inflammatory; or",
                  "cause annoyance, inconvenience or needless anxiety to any person.",
                ]}
              />
            </div>
          </div>

          {/* 9. Limited warranties */}
          <div>
            <H2 id="limited-warranties">9. Limited Warranties</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>9.1. We do not warrant or represent:</P>
              <AlphaList
                items={[
                  "the completeness or accuracy of the information published on our website;",
                  "that the material on the website is up to date; or",
                  "that the website or any service on the website will remain available.",
                ]}
              />
              <P>
                9.2. We reserve the right to discontinue or alter any or all of
                our website services, and to stop publishing our website, at any
                time in our sole discretion without notice or explanation; and
                save to the extent expressly provided otherwise in these terms
                and conditions, you will not be entitled to any compensation or
                other payment upon the discontinuance or alteration of any
                website services, or if we stop publishing the website.
              </P>
              <P>
                9.3. To the maximum extent permitted by applicable law, we
                exclude all representations and warranties relating to the
                subject matter of these terms and conditions, our website and
                the use of our website.
              </P>
            </div>
          </div>

          {/* 10. Breaches */}
          <div>
            <H2 id="breaches">10. Breaches of These Terms and Conditions</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>
                10.1. Without prejudice to our other rights under these terms
                and conditions, if you breach these terms and conditions in any
                way, or if we reasonably suspect that you have breached these
                terms and conditions in any way, we may:
              </P>
              <AlphaList
                items={[
                  "send you one or more formal warnings;",
                  "temporarily suspend your access to our website;",
                  "permanently prohibit you from accessing our website;",
                  "block computers using your IP address from accessing our website;",
                  "contact any or all of your internet service providers and request that they block your access to our website;",
                  "commence legal action against you, whether for breach of contract or otherwise; and/or",
                  "suspend or delete your account on our website.",
                ]}
              />
              <P>
                10.2. Where we suspend or prohibit or block your access to our
                website or a part of our website, you must not take any action
                to circumvent such suspension or prohibition or blocking
                (including without limitation creating and/or using a different
                account).
              </P>
            </div>
          </div>

          {/* 11. Variation */}
          <div>
            <H2 id="variation">11. Variation</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>
                11.1. We may revise these terms and conditions from time to
                time.
              </P>
              <P>
                11.2. The revised terms and conditions shall apply to the use of
                our website from the date of publication of the revised terms
                and conditions on the website, and you hereby waive any right
                you may otherwise have to be notified of, or to consent to,
                revisions of these terms and conditions.
              </P>
              <P>
                11.3. If you have given your express agreement to these terms
                and conditions, we will ask for your express agreement to any
                revision of these terms and conditions; and if you do not give
                your express agreement to the revised terms and conditions
                within such period as we may specify, we will disable or delete
                your account on the website, and you must stop using the
                website.
              </P>
            </div>
          </div>

          {/* 12. Assignment */}
          <div>
            <H2 id="assignment">12. Assignment</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>
                12.1. You hereby agree that we may assign, transfer,
                sub-contract or otherwise deal with our rights and/or
                obligations under these terms and conditions.
              </P>
              <P>
                12.2. You may not without our prior written consent assign,
                transfer, sub-contract or otherwise deal with any of your rights
                and/or obligations under these terms and conditions.
              </P>
            </div>
          </div>

          {/* 13. Severability */}
          <div>
            <H2 id="severability">13. Severability</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>
                13.1. If a provision of these terms and conditions is determined
                by any court or other competent authority to be unlawful and/or
                unenforceable, the other provisions will continue in effect.
              </P>
              <P>
                13.2. If any unlawful and/or unenforceable provision of these
                terms and conditions would be lawful or enforceable if part of
                it were deleted, that part will be deemed to be deleted, and the
                rest of the provision will continue in effect.
              </P>
            </div>
          </div>

          {/* 14. Third party rights */}
          <div>
            <H2 id="third-party-rights">14. Third Party Rights</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>
                14.1. A contract under these terms and conditions is for our
                benefit and your benefit, and is not intended to benefit or be
                enforceable by any third party.
              </P>
              <P>
                14.2. The exercise of the parties' rights under a contract under
                these terms and conditions is not subject to the consent of any
                third party.
              </P>
            </div>
          </div>

          {/* 15. Entire agreement */}
          <div>
            <H2 id="entire-agreement">15. Entire Agreement</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>
                15.1. These terms and conditions, together with our{" "}
                <a
                  href="/privacy-policy"
                  className="text-primary hover:text-primary-hover underline underline-offset-2"
                >
                  Privacy Policy
                </a>
                , shall constitute the entire agreement between you and us in
                relation to your use of our website and shall supersede all
                previous agreements between you and us in relation to your use
                of our website.
              </P>
            </div>
          </div>

          {/* 16. Law and jurisdiction */}
          <div>
            <H2 id="law-and-jurisdiction">16. Law and Jurisdiction</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>
                16.1. These terms and conditions shall be governed by and
                construed in accordance with Indian Law.
              </P>
              <P>
                16.2. Any disputes relating to these terms and conditions shall
                be subject to the exclusive jurisdiction of the courts of India.
              </P>
            </div>
          </div>

          {/* 17. Our details */}
          <div>
            <H2 id="our-details">17. Our Details</H2>
            <div className="space-y-3 sm:space-y-4">
              <P>
                17.1. This website is owned and operated by MERAKI BY CHHAVI,
                and our address is 08, Awas Vikas Colony, Betiahata, Gorakhpur –
                273001.
                <br />
                Phone Number:{" "}
                <a
                  href="tel:+917084156603"
                  className="text-primary hover:text-primary-hover underline underline-offset-2"
                >
                  +91 70841 56603
                </a>
                <br />
                Email:{" "}
                <a
                  href="mailto:meraki.by.chhavi@gmail.com"
                  className="text-primary hover:text-primary-hover underline underline-offset-2"
                >
                  meraki.by.chhavi@gmail.com
                </a>
              </P>
              <P>17.2. You can contact us:</P>
              <AlphaList
                items={[
                  "by using our website contact form;",
                  "by telephone, on the contact number published on our website from time to time; or",
                  "by email, using the email address published on our website from time to time.",
                ]}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

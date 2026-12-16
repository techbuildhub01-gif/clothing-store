"use client";

import { type FormEvent, useState } from "react";
import { Check, Mail, MapPin, Phone, X } from "lucide-react";
import { MOCK_CATALOG } from "@/data/mockCatalog";

type PolicyModalKey = "shipping" | "returns" | "size-guide" | null;

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [activeModal, setActiveModal] = useState<PolicyModalKey>(null);

  const womenSizeChart = MOCK_CATALOG.find((p) => p.gender === "women")?.size_chart;
  const menSizeChart = MOCK_CATALOG.find((p) => p.gender === "men")?.size_chart;

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <>
      <footer className="mt-auto border-t border-hairline bg-surface text-ink">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <p className="font-serif text-2xl tracking-[0.16em] text-ink">
              ZARI &amp; LOOM
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-secondary">
              Contemporary Pakistani ready-to-wear and unstitched lawn crafted with Swiss voile, Egyptian Giza cotton, and heritage handloom weaves.
            </p>
            <div className="mt-5 space-y-2 text-xs text-ink-muted">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-terracotta" />
                Clifton Block 4, Karachi · Gulberg III, Lahore
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-terracotta" />
                +92 21 111 927 400 (Mon–Sat, 10 AM – 8 PM PKT)
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-terracotta" />
                care@zariandloom.pk
              </p>
            </div>
          </div>

          {/* Store Policies */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Store Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal("shipping")}
                  className="transition-colors hover:text-terracotta"
                >
                  Shipping Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal("returns")}
                  className="transition-colors hover:text-terracotta"
                >
                  Return &amp; Exchange
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal("size-guide")}
                  className="transition-colors hover:text-terracotta"
                >
                  Size Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Customer Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li>Cash on Delivery</li>
              <li>Nationwide Courier</li>
              <li>Order Tracking</li>
              <li>Fabric Care Guide</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Atelier Dispatch
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Receive early access to Summer Lawn drops, festive capsules, and seasonal tailoring previews.
            </p>

            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-sm border border-gold/50 bg-gold-soft px-3.5 py-2.5 text-xs font-medium text-ink">
                <Check className="h-4 w-4 text-terracotta" />
                <span>Subscribed — welcome to the Zari &amp; Loom atelier list.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="mt-4 flex">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-canvas transition-colors hover:bg-terracotta"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-hairline bg-canvas">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-ink-muted sm:flex-row sm:px-6">
            <p>&copy; 2026 Zari &amp; Loom Pakistan. All rights reserved.</p>
            <p>All prices displayed in Pakistani Rupees (PKR).</p>
          </div>
        </div>
      </footer>

      {/* Policy / Size Guide Modal */}
      {activeModal ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Store policy details"
        >
          <div
            className="fixed inset-0 bg-ink/50 backdrop-blur-[2px]"
            onClick={() => setActiveModal(null)}
          />
          <div className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-hairline bg-surface p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between border-b border-hairline pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                  Zari &amp; Loom Care
                </p>
                <h2 className="mt-1 font-serif text-2xl text-ink">
                  {activeModal === "shipping" && "Nationwide Shipping Policy"}
                  {activeModal === "returns" && "14-Day Return & Exchange"}
                  {activeModal === "size-guide" && "Garment Size Guide (Inches)"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
                className="rounded-sm p-1.5 text-ink-secondary hover:bg-muted hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-secondary">
              {activeModal === "shipping" ? (
                <>
                  <p>
                    Orders above <strong className="text-ink">Rs. 3,000</strong> ship free nationwide across Pakistan via tracked express courier. Orders below Rs. 3,000 carry a flat delivery fee of <strong className="text-ink">Rs. 250</strong>.
                  </p>
                  <p>
                    Cash on Delivery (COD) is available across Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, and 140+ cities. Standard dispatch takes 2–4 working days.
                  </p>
                </>
              ) : null}

              {activeModal === "returns" ? (
                <>
                  <p>
                    Unworn garments with original tags, packaging, and invoice may be exchanged or returned within <strong className="text-ink">14 days</strong> of delivery.
                  </p>
                  <p>
                    Altered or washed pieces cannot be returned unless a manufacturing defect is reported within 48 hours of receipt.
                  </p>
                </>
              ) : null}

              {activeModal === "size-guide" ? (
                <div className="space-y-6">
                  {womenSizeChart ? (
                    <div>
                      <h3 className="font-serif text-lg text-ink">
                        Womenswear Kurtas &amp; Lawn Suits
                      </h3>
                      <p className="mt-1 text-xs text-ink-muted">
                        {womenSizeChart.fit_note}
                      </p>
                      <div className="mt-3 overflow-x-auto">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-hairline bg-muted text-ink">
                              <th className="px-3 py-2 font-semibold">Size</th>
                              <th className="px-3 py-2 font-semibold">Chest</th>
                              <th className="px-3 py-2 font-semibold">Shoulder</th>
                              <th className="px-3 py-2 font-semibold">Length</th>
                              <th className="px-3 py-2 font-semibold">Sleeve</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-hairline">
                            {womenSizeChart.measurements.map((row) => (
                              <tr key={row.size}>
                                <td className="px-3 py-2 font-semibold text-ink">
                                  {row.size}
                                </td>
                                <td className="px-3 py-2">{row.chest}&Prime;</td>
                                <td className="px-3 py-2">{row.shoulder}&Prime;</td>
                                <td className="px-3 py-2">{row.length}&Prime;</td>
                                <td className="px-3 py-2">{row.sleeve}&Prime;</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : null}

                  {menSizeChart ? (
                    <div>
                      <h3 className="font-serif text-lg text-ink">
                        Menswear Shalwar Kameez &amp; Kurtas
                      </h3>
                      <p className="mt-1 text-xs text-ink-muted">
                        {menSizeChart.fit_note}
                      </p>
                      <div className="mt-3 overflow-x-auto">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-hairline bg-muted text-ink">
                              <th className="px-3 py-2 font-semibold">Size</th>
                              <th className="px-3 py-2 font-semibold">Chest</th>
                              <th className="px-3 py-2 font-semibold">Shoulder</th>
                              <th className="px-3 py-2 font-semibold">Length</th>
                              <th className="px-3 py-2 font-semibold">Sleeve</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-hairline">
                            {menSizeChart.measurements.map((row) => (
                              <tr key={row.size}>
                                <td className="px-3 py-2 font-semibold text-ink">
                                  {row.size}
                                </td>
                                <td className="px-3 py-2">{row.chest}&Prime;</td>
                                <td className="px-3 py-2">{row.shoulder}&Prime;</td>
                                <td className="px-3 py-2">{row.length}&Prime;</td>
                                <td className="px-3 py-2">{row.sleeve}&Prime;</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from '@/components/ui/section-heading'
import { Button } from '@/components/ui/button'
import { contactInfo, socialLinks } from '@/data/navigation'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your inquiry.");
      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Unable to send your inquiry.");
    }
  }

  return (
    <main className="pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-dark-800 to-brand-900 py-24">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold gradient-text tracking-tight mb-4">
            Contact Us
          </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Need a custom quote for sublimation basketball jerseys or a full team package? We would love to help.
            </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="glass-card rounded-xl p-6 border-white/5">
                <h2 className="font-display text-xl font-bold mb-6 gradient-text">Get in Touch</h2>
                <div className="space-y-6">
                  {contactInfo.email && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-brand-400" />
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">Email</h3>
                      <a href={`mailto:${contactInfo.email}`} className="text-sm text-muted-foreground hover:text-brand-400 transition-colors">
                        {contactInfo.email}
                      </a>
                    </div>
                  </div>)}
                  {contactInfo.phone && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-brand-400" />
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">Phone</h3>
                      <a href={`tel:${contactInfo.phone}`} className="text-sm text-muted-foreground hover:text-brand-400 transition-colors">
                        {contactInfo.phone}
                      </a>
                    </div>
                  </div>)}
                  {contactInfo.address && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-brand-400" />
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">Location</h3>
                      <p className="text-sm text-muted-foreground">{contactInfo.address}</p>
                    </div>
                  </div>)}
                </div>
                {socialLinks.length > 0 && (
                  <div className="mt-6 border-t border-border/50 pt-6">
                    <h3 className="mb-4 font-medium text-sm">Chat with us</h3>
                    <div className="flex flex-wrap gap-3">
                      {socialLinks.map((social) => (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-11 items-center gap-2 rounded-xl border border-border px-4 text-sm font-medium transition-colors hover:border-brand-500/50 hover:text-brand-400"
                          aria-label={`Contact Yenzhen Tailoring on ${social.name}`}
                        >
                          {social.name === "Facebook" && (
                            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                              <path fill="currentColor" d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.026 1.792-4.698 4.533-4.698 1.312 0 2.686.236 2.686.236v2.971h-1.513c-1.49 0-1.956.931-1.956 1.887v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
                            </svg>
                          )}
                          {social.name === "Messenger" && (
                            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                              <path fill="currentColor" d="M12 0C5.373 0 0 4.927 0 11.003c0 3.462 1.744 6.55 4.471 8.562v3.436l4.091-2.247a13.3 13.3 0 0 0 3.438.452c6.627 0 12-4.927 12-11.203S18.627 0 12 0zm1.192 14.815-3.057-3.26-5.97 3.26 6.566-6.968 3.132 3.262 5.895-3.262-6.566 6.968z" />
                            </svg>
                          )}
                          {social.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="glass-card rounded-xl p-6 border-white/5">
                <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-brand-400" />
                  Business Hours
                </h3>
                <div className="space-y-2 text-sm">
                  {[
                    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
                    { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
                    { day: 'Sunday', hours: 'Closed' },
                  ].map((item) => (
                    <div key={item.day} className="flex justify-between py-2 border-b border-border/50 last:border-0">
                      <span className="text-muted-foreground">{item.day}</span>
                      <span className="font-medium">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="glass-card rounded-xl p-6 sm:p-8 border-white/5">
                <h2 className="font-display text-xl font-bold mb-6 gradient-text">Send Us a Message</h2>
                <form onSubmit={submitInquiry} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-1.5">Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-1.5">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-500"
                      placeholder="Your contact number"
                    />
                    </div>
                    <div>
                      <label htmlFor="category" className="block text-sm font-medium mb-1.5">Product category</label>
                      <select id="category" name="category" className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground">
                        <option value="">Select category</option>
                        <option>Basketball</option>
                        <option>Volleyball</option>
                        <option>T-Shirt</option>
                        <option>Team Package</option>
                        <option>Warmer</option>
                        <option>Riding Sleeve</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="organization" className="block text-sm font-medium mb-1.5">Team or organization</label>
                      <input id="organization" name="organization" type="text" className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm" />
                    </div>
                    <div>
                      <label htmlFor="quantity" className="block text-sm font-medium mb-1.5">Quantity</label>
                      <input id="quantity" name="quantity" type="number" min="1" className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1.5">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                       placeholder="Tell us about your basketball team or sublimation project..."
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full" disabled={status === "sending"}>
                    {status === "sending" ? "Sending..." : "Send Inquiry"}
                  </Button>
                  {status === "success" && (
                    <p role="status" className="text-sm text-green-400 text-center">Your inquiry was sent successfully.</p>
                  )}
                  {status === "error" && (
                    <p role="alert" className="text-sm text-red-400 text-center">{errorMessage}</p>
                  )}
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}

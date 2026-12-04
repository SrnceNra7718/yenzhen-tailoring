"use client";

import Link from "next/link";
import { navLinks, socialLinks, contactInfo } from "@/data/navigation";

function SocialIcon({ name }: { name: string }) {
  if (name === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path fill="currentColor" d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.026 1.792-4.698 4.533-4.698 1.312 0 2.686.236 2.686.236v2.971h-1.513c-1.49 0-1.956.931-1.956 1.887v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
      </svg>
    );
  }

  if (name === "Messenger") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path fill="currentColor" d="M12 0C5.373 0 0 4.927 0 11.003c0 3.462 1.744 6.55 4.471 8.562v3.436l4.091-2.247a13.3 13.3 0 0 0 3.438.452c6.627 0 12-4.927 12-11.203S18.627 0 12 0zm1.192 14.815-3.057-3.26-5.97 3.26 6.566-6.968 3.132 3.262 5.895-3.262-6.566 6.968z" />
      </svg>
    );
  }

  return <span className="text-sm font-bold">{name[0]}</span>;
}

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-gold-500 shadow-lg shadow-brand-500/20 overflow-hidden">
                <img
                  src="/favicon.png"
                  alt="YENZHEN logo"
                  className="h-8 w-8 object-contain"
                />
              </div>
              <span className="font-brush text-xl text-white">YENZHEN</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Premium sublimation basketball uniforms and team packages.
              Designed for performance, built to last.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {contactInfo.email && (
                <li><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></li>
              )}
              {contactInfo.phone && (
                <li><a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a></li>
              )}
              {contactInfo.address && <li>{contactInfo.address}</li>}
              {!contactInfo.email && !contactInfo.phone && !contactInfo.address && (
                <li>Contact details will be available after configuration.</li>
              )}
            </ul>
            <div className="flex items-center gap-3 mt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-border hover:border-brand-500/50 hover:text-brand-400 transition-colors"
                  aria-label={social.name}
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Yenzhen Tailoring. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link
              href="/privacy"
              className="hover:text-foreground transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-foreground transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

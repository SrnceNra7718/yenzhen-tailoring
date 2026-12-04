"use client";

import Link from "next/link";

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

export function ConversionActions() {
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent("Hello Yenzhen Tailoring, I would like to request a quotation for custom sportswear.")}`
    : "";

  return (
    <>
      {whatsappHref && (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-20 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-sm font-bold text-white shadow-lg md:bottom-6"
          aria-label="Inquire about custom sportswear on WhatsApp"
        >
          WA
        </a>
      )}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/50 bg-background/95 p-3 backdrop-blur-xl md:hidden">
        <Link href="/contact" className="btn-primary flex w-full justify-center">
          Get a Free Quotation
        </Link>
      </div>
    </>
  );
}

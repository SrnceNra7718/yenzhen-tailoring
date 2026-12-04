import { NextResponse } from "next/server";

export async function GET() {
  const baseUrl = "https://yenzhen-tailoring.vercel.app";
  const routes = [
    "",
    "products",
    "gallery",
    "about",
    "contact",
    "privacy",
    "terms",
    "custom-basketball-uniforms",
    "custom-volleyball-uniforms",
    "custom-sublimation-shirts",
    "custom-team-uniform-packages",
    "custom-warmers",
    "custom-riding-sleeves",
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((path) => `  <url><loc>${baseUrl}${path ? `/${path}` : ""}</loc><lastmod>${new Date().toISOString()}</lastmod></url>`).join("\n")}
</urlset>`;
  return new NextResponse(body, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "s-maxage=86400",
    },
  });
}

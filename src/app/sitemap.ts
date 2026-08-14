import type { MetadataRoute } from "next";
import { offers, hotels, destinations, banks } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const staticRoutes = ["", "/offers", "/hotels", "/destinations", "/banks", "/my-cards", "/saved"].map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
  }));

  const offerRoutes = offers.map((o) => ({ url: `${base}/offers/${o.slug}`, lastModified: new Date(o.source.verifiedAt) }));
  const hotelRoutes = hotels.map((h) => ({ url: `${base}/hotels/${h.slug}`, lastModified: new Date() }));
  const destinationRoutes = destinations.map((d) => ({ url: `${base}/destinations/${d.slug}`, lastModified: new Date() }));
  const bankRoutes = banks.map((b) => ({ url: `${base}/banks/${b.slug}`, lastModified: new Date() }));

  return [...staticRoutes, ...offerRoutes, ...hotelRoutes, ...destinationRoutes, ...bankRoutes];
}

import { Suspense } from "react";
import type { Metadata } from "next";
import { OffersExplorer } from "./OffersExplorer";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Explore Hotel Offers",
  description: "Filter and compare hotel card offers from every major Sri Lankan bank.",
};

async function getOffersData() {
  const now = new Date();

  const [dbOffers, banks, destinations] = await Promise.all([
    prisma.offer.findMany({
      where: { status: { not: "EXPIRED" }, validUntil: { gte: now } },
      include: {
        hotel: { include: { destination: true } },
        bank: true,
        cards: { include: { card: true } },
      },
      orderBy: { discountPercent: "desc" },
    }),
    prisma.bank.findMany({ orderBy: { name: "asc" } }),
    prisma.destination.findMany({ orderBy: { name: "asc" } }),
  ]);

  const offers = dbOffers.map((o) => {
    const daysLeft = (o.validUntil.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    const status = daysLeft <= 7 ? "EXPIRING_SOON" : "ACTIVE";

    return {
      id: o.id,
      slug: o.slug,
      category: "HOTEL" as const,
      hotelId: o.hotelId,
      bankId: o.bankId,
      cardIds: o.cards.map((c) => c.cardId),
      discountPercent: o.discountPercent,
      offerType: o.offerType as any,
      title: o.title,
      shortDescription: o.shortDescription,
      validFrom: o.validFrom.toISOString(),
      validUntil: o.validUntil.toISOString(),
      minimumSpend: o.minimumSpend,
      maximumDiscount: o.maximumDiscount,
      applicableDays: o.applicableDays as any,
      bookingRequirement: o.bookingRequirement,
      paymentRequirement: o.paymentRequirement,
      terms: (() => { try { return JSON.parse(o.terms); } catch { return []; } })(),
      redemptionSteps: (() => { try { return JSON.parse(o.redemptionSteps); } catch { return []; } })(),
      badges: (() => { try { return JSON.parse(o.badges); } catch { return []; } })(),
      source: { name: o.sourceName || "", url: o.sourceUrl || "", verifiedAt: o.sourceVerifiedAt?.toISOString() || o.createdAt.toISOString() },
      status,
      views: o.views,
      hotel: o.hotel,
      bank: o.bank,
    };
  });

  return { offers, banks, destinations };
}

export default async function OffersPage() {
  const data = await getOffersData();
  
  return (
    <Suspense fallback={<div className="py-24 text-center text-ink-muted">Loading offers…</div>}>
      <OffersExplorer initialOffers={data.offers} banks={data.banks as any} destinations={data.destinations as any} />
    </Suspense>
  );
}

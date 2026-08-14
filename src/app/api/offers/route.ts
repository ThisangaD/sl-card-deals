import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// This is the main public API for fetching all live offers with their related hotel/bank/destination data
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const bankId = searchParams.get("bank");
  const destinationId = searchParams.get("destination");
  const hotelId = searchParams.get("hotel");
  const offerType = searchParams.get("offerType");
  const minDiscount = searchParams.get("minDiscount");
  const sort = searchParams.get("sort") || "best";
  const validity = searchParams.get("validity") || "all";

  const now = new Date();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const where: any = {
    status: { not: "EXPIRED" },
    validUntil: { gte: now },
  };

  if (bankId) where.bankId = bankId;
  if (hotelId) where.hotelId = hotelId;
  if (offerType) where.offerType = offerType;
  if (minDiscount) where.discountPercent = { gte: parseInt(minDiscount) };
  if (validity === "active") where.status = "ACTIVE";
  if (validity === "ending-soon") where.status = "EXPIRING_SOON";
  if (destinationId) {
    where.hotel = { destinationId };
  }

  const dbOffers = await prisma.offer.findMany({
    where,
    include: {
      hotel: { include: { destination: true } },
      bank: true,
      cards: { include: { card: true } },
    },
    orderBy: sort === "discount"
      ? { discountPercent: "desc" }
      : sort === "ending-soon"
      ? { validUntil: "asc" }
      : sort === "newest"
      ? { createdAt: "desc" }
      : sort === "popular"
      ? { views: "desc" }
      : { discountPercent: "desc" },
  });

  // Update status dynamically based on current time
  const offers = dbOffers.map((o) => {
    const daysLeft = (o.validUntil.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    let status = o.status;
    if (o.validUntil < now) status = "EXPIRED";
    else if (daysLeft <= 7) status = "EXPIRING_SOON";
    else status = "ACTIVE";

    return {
      id: o.id,
      slug: o.slug,
      category: "HOTEL",
      hotelId: o.hotelId,
      bankId: o.bankId,
      cardIds: o.cards.map((c) => c.cardId),
      discountPercent: o.discountPercent,
      offerType: o.offerType,
      title: o.title,
      shortDescription: o.shortDescription,
      validFrom: o.validFrom.toISOString(),
      validUntil: o.validUntil.toISOString(),
      minimumSpend: o.minimumSpend,
      maximumDiscount: o.maximumDiscount,
      applicableDays: o.applicableDays,
      bookingRequirement: o.bookingRequirement,
      paymentRequirement: o.paymentRequirement,
      terms: (() => { try { return JSON.parse(o.terms); } catch { return []; } })(),
      redemptionSteps: (() => { try { return JSON.parse(o.redemptionSteps); } catch { return []; } })(),
      badges: (() => { try { return JSON.parse(o.badges); } catch { return []; } })(),
      source: { name: o.sourceName || "", url: o.sourceUrl || "", verifiedAt: o.sourceVerifiedAt?.toISOString() || o.createdAt.toISOString() },
      status,
      views: o.views,
      // Nested data for UI
      hotel: {
        id: o.hotel.id,
        slug: o.hotel.slug,
        name: o.hotel.name,
        destinationId: o.hotel.destinationId,
        category: o.hotel.category,
        rating: o.hotel.rating,
        description: o.hotel.description,
        imageTag: o.hotel.imageTag,
        destination: o.hotel.destination,
      },
      bank: {
        id: o.bank.id,
        slug: o.bank.slug,
        name: o.bank.name,
        shortName: o.bank.shortName,
        color: o.bank.color,
        logoInitials: o.bank.logoInitials,
      },
    };
  }).filter(o => o.status !== "EXPIRED");

  return NextResponse.json({ offers });
}

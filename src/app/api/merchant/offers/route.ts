import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as { id?: string }).id;
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const {
      title, shortDescription, hotelId, bankId, discountPercent,
      offerType, validFrom, validUntil, minimumSpend, maximumDiscount,
      applicableDays, bookingRequirement, paymentRequirement, terms, sourceName, sourceUrl,
    } = body;

    if (!title || !hotelId || !bankId || !discountPercent || !validFrom || !validUntil) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const now = new Date();
    const until = new Date(validUntil);
    const daysLeft = (until.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    let status = "ACTIVE";
    if (until < now) status = "EXPIRED";
    else if (daysLeft <= 7) status = "EXPIRING_SOON";

    const slug = `${bankId}-${discountPercent}-pct-${hotelId}-${Date.now()}`;

    const offer = await prisma.offer.create({
      data: {
        slug,
        userId,
        hotelId,
        bankId,
        discountPercent: parseInt(discountPercent),
        offerType: offerType || "Room",
        title,
        shortDescription: shortDescription || title,
        validFrom: new Date(validFrom),
        validUntil: until,
        minimumSpend: minimumSpend ? parseInt(minimumSpend) : null,
        maximumDiscount: maximumDiscount ? parseInt(maximumDiscount) : null,
        applicableDays: applicableDays || "All Days",
        bookingRequirement: bookingRequirement || "Book directly with the hotel",
        paymentRequirement: paymentRequirement || "Pay with eligible card at check-in",
        terms: JSON.stringify(
          terms ? terms.split("\n").filter(Boolean) : []
        ),
        badges: JSON.stringify([]),
        redemptionSteps: JSON.stringify([
          "Book directly with the hotel.",
          "Mention the bank offer at time of booking.",
          "Pay with your eligible bank card.",
        ]),
        sourceName: sourceName || null,
        sourceUrl: sourceUrl || null,
        status,
      },
    });

    return NextResponse.json({ success: true, offerId: offer.id }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create offer." }, { status: 500 });
  }
}

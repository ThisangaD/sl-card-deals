import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function PUT(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as { id?: string }).id;
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { businessName, website, contactEmail, phoneNumber } = await req.json();
    if (!businessName) return NextResponse.json({ error: "Business name is required." }, { status: 400 });

    const updated = await prisma.businessProfile.upsert({
      where: { userId },
      update: {
        businessName,
        website: website || null,
        contactEmail: contactEmail || null,
        phoneNumber: phoneNumber || null,
      },
      create: {
        userId,
        businessName,
        website: website || null,
        contactEmail: contactEmail || null,
        phoneNumber: phoneNumber || null,
      },
    });

    return NextResponse.json({ success: true, profile: updated });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update profile." }, { status: 500 });
  }
}

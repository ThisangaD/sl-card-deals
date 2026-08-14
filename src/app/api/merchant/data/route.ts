import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Public endpoint to load hotels and banks for the dropdowns on the Add Offer form
export async function GET() {
  const [hotels, banks] = await Promise.all([
    prisma.hotel.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }),
    prisma.bank.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ]);
  return NextResponse.json({ hotels, banks });
}

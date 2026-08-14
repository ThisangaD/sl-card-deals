import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const DAY = 1000 * 60 * 60 * 24;
const from = (days: number) => new Date(Date.now() + days * DAY);

async function main() {
  const hash = await bcrypt.hash("password123", 10);

  console.log("Creating test hotel accounts...");

  const hotelAccounts = [
    { email: "manager@shangrila.lk", name: "Shangri-La Manager", businessName: "Shangri-La Colombo", hotelId: "shangri-la-colombo", website: "https://shangri-la.com/colombo", phone: "+94 11 254 4544" },
    { email: "reservations@amangalla.lk", name: "Amangalla Reservations", businessName: "Amangalla Galle", hotelId: "amangalla-galle", website: "https://aman.com/hotels/amangalla", phone: "+94 91 223 3388" },
    { email: "info@98acres.lk", name: "98 Acres Manager", businessName: "98 Acres Resort & Spa Ella", hotelId: "98-acres-ella", website: "https://www.98acresresort.com", phone: "+94 57 222 8800" },
    { email: "stay@jetwingblue.lk", name: "Jetwing Blue Manager", businessName: "Jetwing Blue Negombo", hotelId: "jetwing-blue-negombo", website: "https://www.jetwinghotels.com/jetwinglighthouse", phone: "+94 31 227 3500" },
    { email: "hello@fortbazaar.lk", name: "Fort Bazaar Team", businessName: "Fort Bazaar Galle", hotelId: "fort-bazaar-galle", website: "https://www.fortbazaar.com", phone: "+94 91 222 0404" },
    { email: "info@cinnamonbentota.lk", name: "Cinnamon Bentota Manager", businessName: "Cinnamon Bentota Beach", hotelId: "cinnamon-bentota", website: "https://www.cinnamonhotels.com", phone: "+94 34 227 5176" },
    { email: "reservations@watergarden.lk", name: "Water Garden Manager", businessName: "The Water Garden Sigiriya", hotelId: "water-garden-sigiriya", website: "https://www.watergardensigiriya.com", phone: "+94 66 228 6000" },
    { email: "info@thevaskandy.lk", name: "Theva Residency", businessName: "Theva Residency Kandy", hotelId: "theva-residency-kandy", website: "https://www.thevaresidency.com", phone: "+94 81 203 0100" },
    { email: "stay@trincomalee.lk", name: "Trinco Blu Manager", businessName: "Trinco Blu by Uga Escapes", hotelId: "trinco-blu", website: "https://ugaescapes.com/trinco-blu", phone: "+94 26 222 6000" },
    { email: "hello@hideawaymirissa.lk", name: "Hideaway Mirissa", businessName: "Hideaway Mirissa", hotelId: "hideaway-mirissa", website: "https://www.hideawaymirissa.com", phone: "+94 77 700 5432" },
  ];

  const bankAccounts = [
    { email: "offers@hnb.lk", name: "HNB Promotions Team", businessName: "Hatton National Bank", bankId: "hnb" },
    { email: "deals@sampath.lk", name: "Sampath Bank Promotions", businessName: "Sampath Bank", bankId: "sampath" },
    { email: "promos@combank.lk", name: "ComBank Card Division", businessName: "Commercial Bank of Ceylon", bankId: "combank" },
    { email: "cards@ndb.lk", name: "NDB Card Promotions", businessName: "National Development Bank", bankId: "ndb" },
    { email: "offers@seylan.lk", name: "Seylan Bank Promotions", businessName: "Seylan Bank", bankId: "seylan" },
  ];

  // Create hotel user accounts
  for (const acc of hotelAccounts) {
    const existing = await prisma.user.findUnique({ where: { email: acc.email } });
    if (!existing) {
      await prisma.user.create({
        data: {
          email: acc.email,
          name: acc.name,
          passwordHash: hash,
          role: "HOTEL",
          businessProfile: {
            create: {
              businessName: acc.businessName,
              website: acc.website,
              contactEmail: acc.email,
              phoneNumber: acc.phone,
              hotelId: acc.hotelId,
            },
          },
        },
      });
      console.log(`  Created hotel account: ${acc.email}`);
    }
  }

  // Create bank user accounts
  for (const acc of bankAccounts) {
    const existing = await prisma.user.findUnique({ where: { email: acc.email } });
    if (!existing) {
      await prisma.user.create({
        data: {
          email: acc.email,
          name: acc.name,
          passwordHash: hash,
          role: "BANK",
          businessProfile: {
            create: {
              businessName: acc.businessName,
              contactEmail: acc.email,
              bankId: acc.bankId,
            },
          },
        },
      });
      console.log(`  Created bank account: ${acc.email}`);
    }
  }

  console.log("Creating rich test offers...");

  const testOffers = [
    {
      slug: `hnb-35-pct-shangri-la-test-${Date.now() + 1}`,
      hotelId: "shangri-la-colombo",
      bankId: "hnb",
      discountPercent: 35,
      offerType: "Room",
      title: "35% off Best Available Rate – HNB Cards",
      shortDescription: "Exclusive 35% off room rates at Shangri-La Colombo for all HNB Visa and Mastercard holders, including complimentary breakfast.",
      validFrom: from(-10),
      validUntil: from(60),
      applicableDays: "All Days",
      bookingRequirement: "Book directly via hotel website or call +94 11 254 4544",
      paymentRequirement: "Pay in full with eligible HNB card at check-in",
      terms: JSON.stringify(["Subject to room availability", "Not combinable with other promotions", "Valid for direct bookings only"]),
      badges: JSON.stringify(["Highest Discount", "Popular"]),
      redemptionSteps: JSON.stringify(["Make a reservation on shangri-la.com", "Select HNB promotion at checkout", "Pay with your HNB Visa or Mastercard"]),
      sourceName: "HNB Official Promotions",
      sourceUrl: "https://www.hnb.net/promotions",
      status: "ACTIVE",
      views: 3400,
    },
    {
      slug: `sampath-30-pct-shangri-la-test-${Date.now() + 2}`,
      hotelId: "shangri-la-colombo",
      bankId: "sampath",
      discountPercent: 30,
      offerType: "Food & Beverage",
      title: "30% off Dining – Sampath Visa Infinite",
      shortDescription: "Enjoy 30% off all food and beverage bills at Shangri-La Colombo's signature restaurants with your Sampath Visa Infinite card.",
      validFrom: from(-5),
      validUntil: from(90),
      applicableDays: "Weekdays",
      bookingRequirement: "No booking required, walk-in eligible",
      paymentRequirement: "Settle bill with Sampath Visa Infinite card",
      terms: JSON.stringify(["Excludes alcoholic beverages", "Valid Monday to Friday only", "Cannot be combined with other promotions"]),
      badges: JSON.stringify(["Popular"]),
      redemptionSteps: JSON.stringify(["Visit any restaurant at Shangri-La", "Present your Sampath Visa Infinite card", "Discount applied automatically"]),
      status: "ACTIVE",
      views: 1200,
    },
    {
      slug: `combank-40-pct-amangalla-test-${Date.now() + 3}`,
      hotelId: "amangalla-galle",
      bankId: "combank",
      discountPercent: 40,
      offerType: "Room",
      title: "40% off Heritage Suites – ComBank Cardholders",
      shortDescription: "The grandest offer in Galle Fort — 40% off all suite categories at Amangalla with any Commercial Bank credit or debit card.",
      validFrom: from(-20),
      validUntil: from(45),
      applicableDays: "All Days",
      bookingRequirement: "Book via reservations@amangalla.lk or call +94 91 223 3388",
      paymentRequirement: "Pay with any ComBank credit or debit card",
      terms: JSON.stringify(["Minimum 2 night stay", "Subject to availability", "Advance booking of 7 days recommended"]),
      badges: JSON.stringify(["Highest Discount", "Exclusive"]),
      redemptionSteps: JSON.stringify(["Email reservations@amangalla.lk mentioning ComBank offer", "Receive confirmation with discount applied", "Present ComBank card at check-in"]),
      sourceName: "Commercial Bank Promotions",
      sourceUrl: "https://www.combank.lk/promotions",
      status: "ACTIVE",
      views: 2800,
    },
    {
      slug: `hnb-32-pct-98acres-test-${Date.now() + 4}`,
      hotelId: "98-acres-ella",
      bankId: "hnb",
      discountPercent: 32,
      offerType: "Full Package",
      title: "32% off Full Board Tea Estate Villas",
      shortDescription: "Immerse yourself in Ella's tea country with 32% off full board stays at 98 Acres Resort, exclusively for HNB cardholders.",
      validFrom: from(-15),
      validUntil: from(30),
      applicableDays: "All Days",
      bookingRequirement: "Book via 98acresresort.com or call +94 57 222 8800",
      paymentRequirement: "Pay in full with HNB card at time of booking",
      terms: JSON.stringify(["Minimum 2 nights", "Full board includes all meals", "Peak season surcharge may apply"]),
      badges: JSON.stringify(["Popular", "Best Value"]),
      redemptionSteps: JSON.stringify(["Visit 98acresresort.com", "Select HNB promotion code at checkout", "Pay with your HNB card"]),
      status: "ACTIVE",
      views: 1900,
    },
    {
      slug: `seylan-25-pct-fort-bazaar-test-${Date.now() + 5}`,
      hotelId: "fort-bazaar-galle",
      bankId: "seylan",
      discountPercent: 25,
      offerType: "Room",
      title: "25% off Dutch Colonial Rooms",
      shortDescription: "Step inside Galle Fort history with 25% off at Fort Bazaar when you pay with your Seylan Mastercard Platinum.",
      validFrom: from(-3),
      validUntil: from(6),
      applicableDays: "All Days",
      bookingRequirement: "Book directly via fortbazaar.com",
      paymentRequirement: "Pay with Seylan Mastercard Platinum",
      terms: JSON.stringify(["Limited rooms at this rate", "Non-refundable booking"]),
      badges: JSON.stringify(["Ending Soon"]),
      redemptionSteps: JSON.stringify(["Book at fortbazaar.com", "Enter Seylan promotion code", "Pay with Seylan Mastercard Platinum"]),
      status: "EXPIRING_SOON",
      views: 950,
    },
    {
      slug: `ndb-20-pct-watergarden-test-${Date.now() + 6}`,
      hotelId: "water-garden-sigiriya",
      bankId: "ndb",
      discountPercent: 20,
      offerType: "Room",
      title: "20% off Private Pool Villas – NDB Cards",
      shortDescription: "Wake up to views of the Sigiriya Rock with 20% off pool villa stays at Water Garden Sigiriya, for all NDB cardholders.",
      validFrom: from(-30),
      validUntil: from(120),
      applicableDays: "All Days",
      bookingRequirement: "Book via watergardensigiriya.com or call +94 66 228 6000",
      paymentRequirement: "Pay with NDB credit or debit card",
      terms: JSON.stringify(["Subject to availability", "Excludes government taxes and service charge"]),
      badges: JSON.stringify(["New"]),
      redemptionSteps: JSON.stringify(["Contact the hotel directly", "Mention NDB promotion", "Pay with NDB card at check-in"]),
      status: "ACTIVE",
      views: 760,
    },
    {
      slug: `sampath-28-pct-cinnamon-bentota-test-${Date.now() + 7}`,
      hotelId: "cinnamon-bentota",
      bankId: "sampath",
      discountPercent: 28,
      offerType: "Room",
      title: "28% off Beach Resort Rooms + Watersports",
      shortDescription: "Enjoy 28% off room rates at Cinnamon Bentota Beach plus a complimentary LKR 3,000 watersports credit with your Sampath card.",
      validFrom: from(-12),
      validUntil: from(75),
      applicableDays: "All Days",
      bookingRequirement: "Book via cinnamonhotels.com",
      paymentRequirement: "Pay with any Sampath card",
      terms: JSON.stringify(["Watersports credit valid at hotel centre only", "Subject to weather conditions", "Advance booking required"]),
      badges: JSON.stringify(["Best Value"]),
      redemptionSteps: JSON.stringify(["Book at cinnamonhotels.com", "Use Sampath promotion code", "Present card at check-in for watersports voucher"]),
      status: "ACTIVE",
      views: 1550,
    },
    {
      slug: `combank-22-pct-jetwing-test-${Date.now() + 8}`,
      hotelId: "jetwing-blue-negombo",
      bankId: "combank",
      discountPercent: 22,
      offerType: "Room",
      title: "22% off Airport Stopover Stays",
      shortDescription: "Beat the jet lag! 22% off rooms at Jetwing Blue for pre and post-flight stopovers, exclusively for ComBank cardholders.",
      validFrom: from(-25),
      validUntil: from(180),
      applicableDays: "All Days",
      bookingRequirement: "Book via jetwinghotels.com or call +94 31 227 3500",
      paymentRequirement: "Pay with any ComBank card",
      terms: JSON.stringify(["Valid for stays under 48 hours", "Airport transfer not included", "Must book at least 24 hours in advance"]),
      badges: JSON.stringify([]),
      redemptionSteps: JSON.stringify(["Book on jetwinghotels.com", "Select ComBank promotion", "Pay with ComBank card"]),
      status: "ACTIVE",
      views: 890,
    },
    {
      slug: `hnb-18-pct-trinco-blu-test-${Date.now() + 9}`,
      hotelId: "trinco-blu",
      bankId: "hnb",
      discountPercent: 18,
      offerType: "Room",
      title: "18% off Bay View Rooms – East Coast Escape",
      shortDescription: "Discover Trincomalee's turquoise bays with 18% off bay-view rooms at Trinco Blu, for all HNB cardholders.",
      validFrom: from(-8),
      validUntil: from(100),
      applicableDays: "All Days",
      bookingRequirement: "Book via ugaescapes.com or call +94 26 222 6000",
      paymentRequirement: "Pay with any HNB credit or debit card",
      terms: JSON.stringify(["Snorkelling gear subject to availability", "Not valid during whale watching peak season"]),
      badges: JSON.stringify([]),
      redemptionSteps: JSON.stringify(["Visit ugaescapes.com", "Choose Trinco Blu", "Apply HNB promotion at checkout"]),
      status: "ACTIVE",
      views: 420,
    },
    {
      slug: `seylan-15-pct-theva-test-${Date.now() + 10}`,
      hotelId: "theva-residency-kandy",
      bankId: "seylan",
      discountPercent: 15,
      offerType: "Room",
      title: "15% off Cliffside Suites – Seylan Cards",
      shortDescription: "Perched above the Mahaweli river valley, Theva Residency offers 15% off all suite categories for Seylan cardholders.",
      validFrom: from(-18),
      validUntil: from(90),
      applicableDays: "Weekends",
      bookingRequirement: "Book via thevaresidency.com",
      paymentRequirement: "Pay with any Seylan card",
      terms: JSON.stringify(["Weekend stays only (Fri-Sun)", "Subject to availability"]),
      badges: JSON.stringify([]),
      redemptionSteps: JSON.stringify(["Book at thevaresidency.com", "Mention Seylan promotion", "Pay with Seylan card at check-in"]),
      status: "ACTIVE",
      views: 330,
    },
  ];

  for (const offer of testOffers) {
    const existing = await prisma.offer.findUnique({ where: { slug: offer.slug } }).catch(() => null);
    if (!existing) {
      await prisma.offer.create({ data: offer });
      console.log(`  Created offer: ${offer.title}`);
    }
  }

  console.log("\n✅ All test data created successfully!");
  console.log("\n📋 Test Accounts (password: password123):");
  console.log("  ADMIN:  admin@example.com");
  console.log("  HOTELS: manager@shangrila.lk, reservations@amangalla.lk, info@98acres.lk, and 7 more...");
  console.log("  BANKS:  offers@hnb.lk, deals@sampath.lk, promos@combank.lk, cards@ndb.lk, offers@seylan.lk");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

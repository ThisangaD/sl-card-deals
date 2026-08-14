import type {
  Bank,
  Card,
  Destination,
  Hotel,
  Offer,
  OfferStatus,
} from "./types";

// ---------------------------------------------------------------------------
// This file is DEMO SEED DATA, clearly fictional, used to demonstrate the
// product. In production this would be replaced by rows coming from
// Postgres via Prisma, populated by the ingestion pipeline described in the
// README. Offer validity windows are generated relative to "now" so the
// Active / Expiring Soon / Expired states update automatically every time
// the app is loaded -- nothing here is a static snapshot.
// ---------------------------------------------------------------------------

const DAY = 1000 * 60 * 60 * 24;
const from = (days: number) => new Date(Date.now() + days * DAY).toISOString();

export const banks: Bank[] = [
  { id: "hnb", slug: "hnb", name: "Hatton National Bank", shortName: "HNB", color: "#0E4B43", logoInitials: "HNB" },
  { id: "sampath", slug: "sampath", name: "Sampath Bank", shortName: "Sampath", color: "#B5502E", logoInitials: "SB" },
  { id: "combank", slug: "commercial-bank", name: "Commercial Bank of Ceylon", shortName: "ComBank", color: "#0C2E29", logoInitials: "CB" },
  { id: "ndb", slug: "ndb", name: "National Development Bank", shortName: "NDB", color: "#146357", logoInitials: "NDB" },
  { id: "seylan", slug: "seylan", name: "Seylan Bank", shortName: "Seylan", color: "#9C4126", logoInitials: "SEY" },
  { id: "dfcc", slug: "dfcc", name: "DFCC Bank", shortName: "DFCC", color: "#1B7A6B", logoInitials: "DFCC" },
  { id: "boc", slug: "boc", name: "Bank of Ceylon", shortName: "BOC", color: "#B9852B", logoInitials: "BOC" },
  { id: "hsbc", slug: "hsbc", name: "HSBC Sri Lanka", shortName: "HSBC", color: "#9C4126", logoInitials: "HSBC" },
];

export const cards: Card[] = [
  { id: "hnb-visa-platinum", bankId: "hnb", name: "HNB Visa Platinum", network: "Visa", tier: "Platinum" },
  { id: "hnb-world-mc", bankId: "hnb", name: "HNB World Mastercard", network: "Mastercard", tier: "World" },
  { id: "sampath-mc-gold", bankId: "sampath", name: "Sampath Mastercard Gold", network: "Mastercard", tier: "Gold" },
  { id: "sampath-visa-infinite", bankId: "sampath", name: "Sampath Visa Infinite", network: "Visa", tier: "Infinite" },
  { id: "combank-visa-platinum", bankId: "combank", name: "ComBank Visa Platinum", network: "Visa", tier: "Platinum" },
  { id: "combank-amex", bankId: "combank", name: "ComBank American Express", network: "American Express", tier: "Gold" },
  { id: "ndb-visa-classic", bankId: "ndb", name: "NDB Visa Classic", network: "Visa", tier: "Classic" },
  { id: "seylan-mc-platinum", bankId: "seylan", name: "Seylan Mastercard Platinum", network: "Mastercard", tier: "Platinum" },
  { id: "dfcc-visa-gold", bankId: "dfcc", name: "DFCC Visa Gold", network: "Visa", tier: "Gold" },
  { id: "boc-visa-classic", bankId: "boc", name: "BOC Visa Classic", network: "Visa", tier: "Classic" },
  { id: "hsbc-visa-infinite", bankId: "hsbc", name: "HSBC Visa Infinite", network: "Visa", tier: "Infinite" },
];

export const destinations: Destination[] = [
  { id: "colombo", slug: "colombo", name: "Colombo", region: "Western", blurb: "City breaks, rooftop dining and business stays.", heroTag: "Capital energy" },
  { id: "galle", slug: "galle", name: "Galle", region: "Southern", blurb: "Fort ramparts, boutique villas and ocean sunsets.", heroTag: "Colonial coast" },
  { id: "kandy", slug: "kandy", name: "Kandy", region: "Central", blurb: "Hill-country lakes and the Temple of the Tooth.", heroTag: "Hill capital" },
  { id: "bentota", slug: "bentota", name: "Bentota", region: "Southern", blurb: "River mouths, watersports and resort strips.", heroTag: "Resort river" },
  { id: "negombo", slug: "negombo", name: "Negombo", region: "Western", blurb: "Airport-close beaches and lagoon seafood.", heroTag: "First & last night" },
  { id: "ella", slug: "ella", name: "Ella", region: "Uva", blurb: "Tea-country ridgelines and the Nine Arches.", heroTag: "Mountain calm" },
  { id: "nuwara-eliya", slug: "nuwara-eliya", name: "Nuwara Eliya", region: "Central", blurb: "Colonial bungalows amid rolling tea estates.", heroTag: "Little England" },
  { id: "trincomalee", slug: "trincomalee", name: "Trincomalee", region: "Eastern", blurb: "Deep natural harbour and whale-watching bays.", heroTag: "East coast blue" },
  { id: "sigiriya", slug: "sigiriya", name: "Sigiriya", region: "Central", blurb: "Rock fortress views and jungle lodges.", heroTag: "Ancient heartland" },
  { id: "mirissa", slug: "mirissa", name: "Mirissa", region: "Southern", blurb: "Surf beaches and stilt-fishermen coves.", heroTag: "South coast surf" },
  { id: "arugam-bay", slug: "arugam-bay", name: "Arugam Bay", region: "Eastern", blurb: "Legendary point breaks and beach shacks.", heroTag: "Surf pilgrimage" },
  { id: "jaffna", slug: "jaffna", name: "Jaffna", region: "Northern", blurb: "Palmyrah palms, temples and island causeways.", heroTag: "Northern heritage" },
];

export const hotels: Hotel[] = [
  { id: "shangri-la-colombo", slug: "shangri-la-colombo", name: "Shangri-La Colombo", destinationId: "colombo", category: "5 Star", rating: 4.8, description: "Harbour-front tower with an infinity pool over the Indian Ocean and Colombo's skyline.", imageTag: "colombo-skyline-pool" },
  { id: "cinnamon-grand-colombo", slug: "cinnamon-grand-colombo", name: "Cinnamon Grand Colombo", destinationId: "colombo", category: "5 Star", rating: 4.6, description: "A landmark city hotel on Galle Road with award-winning restaurants.", imageTag: "colombo-lobby" },
  { id: "kingsbury-colombo", slug: "kingsbury-colombo", name: "The Kingsbury", destinationId: "colombo", category: "5 Star", rating: 4.5, description: "Oceanfront elegance in the heart of the capital's Galle Face precinct.", imageTag: "colombo-oceanfront" },
  { id: "fort-bazaar-galle", slug: "fort-bazaar-galle", name: "Fort Bazaar", destinationId: "galle", category: "Boutique", rating: 4.7, description: "A restored Dutch-era townhouse inside the ramparts of Galle Fort.", imageTag: "galle-fort-courtyard" },
  { id: "amangalla-galle", slug: "amangalla-galle", name: "Amangalla", destinationId: "galle", category: "5 Star", rating: 4.9, description: "The grand dame of Galle Fort, colonial suites and a walled garden pool.", imageTag: "galle-heritage-pool" },
  { id: "jetwing-lighthouse-galle", slug: "jetwing-lighthouse-galle", name: "Jetwing Lighthouse", destinationId: "galle", category: "5 Star", rating: 4.6, description: "A Bawa-designed clifftop hotel above crashing southern surf.", imageTag: "galle-clifftop" },
  { id: "earls-regent-kandy", slug: "earls-regent-kandy", name: "Earl's Regent", destinationId: "kandy", category: "4 Star", rating: 4.3, description: "Hillside views over Kandy lake and the temple valley.", imageTag: "kandy-lake-view" },
  { id: "theva-residency-kandy", slug: "theva-residency-kandy", name: "Theva Residency", destinationId: "kandy", category: "Boutique", rating: 4.7, description: "A cliffside boutique stay overlooking the Mahaweli river valley.", imageTag: "kandy-valley" },
  { id: "cinnamon-bentota", slug: "cinnamon-bentota-beach", name: "Cinnamon Bentota Beach", destinationId: "bentota", category: "Resort", rating: 4.4, description: "A Bawa-era beach resort where the river meets the ocean.", imageTag: "bentota-beach-resort" },
  { id: "avani-bentota", slug: "avani-bentota", name: "Avani Bentota Resort", destinationId: "bentota", category: "Resort", rating: 4.3, description: "Family-friendly resort with watersports on the Bentota river.", imageTag: "bentota-river" },
  { id: "jetwing-blue-negombo", slug: "jetwing-blue-negombo", name: "Jetwing Blue", destinationId: "negombo", category: "4 Star", rating: 4.4, description: "A minutes-from-the-airport beach resort with a long private shore.", imageTag: "negombo-beach" },
  { id: "98-acres-ella", slug: "98-acres-resort-ella", name: "98 Acres Resort & Spa", destinationId: "ella", category: "Resort", rating: 4.8, description: "Tea-estate villas overlooking Ella Gap.", imageTag: "ella-tea-estate" },
  { id: "ella-flower-garden", slug: "ella-flower-garden-resort", name: "Ella Flower Garden Resort", destinationId: "ella", category: "Boutique", rating: 4.5, description: "Jungle-edge cottages a short walk from the Nine Arches Bridge.", imageTag: "ella-nine-arches" },
  { id: "grand-hotel-nuwara-eliya", slug: "grand-hotel-nuwara-eliya", name: "The Grand Hotel", destinationId: "nuwara-eliya", category: "4 Star", rating: 4.2, description: "A Tudor-style colonial landmark among Nuwara Eliya's tea gardens.", imageTag: "nuwara-eliya-tudor" },
  { id: "trinco-blu", slug: "trinco-blu-uga-escapes", name: "Trinco Blu by Uga Escapes", destinationId: "trincomalee", category: "4 Star", rating: 4.4, description: "A bay-front resort near Trincomalee's dive and whale-watch routes.", imageTag: "trinco-bay" },
  { id: "water-garden-sigiriya", slug: "water-garden-sigiriya", name: "The Water Garden Sigiriya", destinationId: "sigiriya", category: "Villa", rating: 4.7, description: "Private-pool villas facing the Sigiriya rock across paddy fields.", imageTag: "sigiriya-rock-view" },
  { id: "hideaway-mirissa", slug: "hideaway-mirissa", name: "Hideaway Mirissa", destinationId: "mirissa", category: "Boutique", rating: 4.5, description: "A quiet jungle-and-beach retreat away from Mirissa's main strip.", imageTag: "mirissa-jungle-beach" },
  { id: "elephant-gathering-arugam", slug: "elephant-gathering-arugam-bay", name: "Elephant Gathering", destinationId: "arugam-bay", category: "Boutique", rating: 4.3, description: "Rustic-chic surf cabanas steps from the Arugam Bay point break.", imageTag: "arugam-bay-surf" },
  { id: "jetwing-jaffna", slug: "jetwing-jaffna", name: "Jetwing Jaffna", destinationId: "jaffna", category: "4 Star", rating: 4.3, description: "A modern city hotel minutes from Jaffna Fort and the market.", imageTag: "jaffna-fort" },
];

function computeStatus(validFrom: string, validUntil: string): OfferStatus {
  const now = Date.now();
  const end = new Date(validUntil).getTime();
  const start = new Date(validFrom).getTime();
  if (now > end) return "EXPIRED";
  if (now < start) return "PENDING_REVIEW";
  if (end - now <= 7 * DAY) return "EXPIRING_SOON";
  return "ACTIVE";
}

interface RawOffer {
  id: string;
  hotelId: string;
  bankId: string;
  cardIds: string[];
  discountPercent: number;
  offerType: Offer["offerType"];
  title: string;
  shortDescription: string;
  validFromDays: number;
  validUntilDays: number;
  minimumSpend: number | null;
  maximumDiscount: number | null;
  applicableDays: Offer["applicableDays"];
  bookingRequirement: string;
  paymentRequirement: string;
  terms: string[];
  verifiedDaysAgo: number;
  badges: Offer["badges"];
  views: number;
}

const raw: RawOffer[] = [
  { id: "o1", hotelId: "shangri-la-colombo", bankId: "hnb", cardIds: ["hnb-visa-platinum", "hnb-world-mc"], discountPercent: 30, offerType: "Room", title: "30% off Best Available Rate", shortDescription: "30% off room rates for HNB cardholders, including breakfast for two.", validFromDays: -60, validUntilDays: 18, minimumSpend: null, maximumDiscount: 45000, applicableDays: "All Days", bookingRequirement: "Book directly via hotel reservations or official website", paymentRequirement: "Full payment on eligible HNB card", terms: ["Subject to room availability", "Not combinable with other promotions", "Blackout dates may apply during peak season"], verifiedDaysAgo: 2, badges: ["Highest Discount", "Popular"], views: 4210 },
  { id: "o2", hotelId: "shangri-la-colombo", bankId: "sampath", cardIds: ["sampath-visa-infinite"], discountPercent: 20, offerType: "Food & Beverage", title: "20% off Dining at all Outlets", shortDescription: "20% off food and beverage bills across the hotel's restaurants.", validFromDays: -30, validUntilDays: 90, minimumSpend: 5000, maximumDiscount: 15000, applicableDays: "Weekdays", bookingRequirement: "None", paymentRequirement: "Settle bill with eligible Sampath card", terms: ["Excludes alcoholic beverages", "Not valid on public holidays"], verifiedDaysAgo: 6, badges: [], views: 980 },
  { id: "o3", hotelId: "cinnamon-grand-colombo", bankId: "combank", cardIds: ["combank-visa-platinum", "combank-amex"], discountPercent: 25, offerType: "Room", title: "25% off Room Rates + Late Checkout", shortDescription: "25% off best flexible rate with a complimentary 2pm checkout.", validFromDays: -10, validUntilDays: 45, minimumSpend: null, maximumDiscount: 30000, applicableDays: "Weekends", bookingRequirement: "Book online using promo code at checkout", paymentRequirement: "Pay with eligible ComBank card at booking", terms: ["Weekend stays only (Fri-Sun)", "Subject to availability"], verifiedDaysAgo: 1, badges: ["Best Value"], views: 2310 },
  { id: "o4", hotelId: "kingsbury-colombo", bankId: "hsbc", cardIds: ["hsbc-visa-infinite"], discountPercent: 15, offerType: "Room", title: "15% off + Complimentary Spa Credit", shortDescription: "15% off room rates plus an LKR 5,000 spa credit per stay.", validFromDays: -5, validUntilDays: 5, minimumSpend: null, maximumDiscount: 20000, applicableDays: "All Days", bookingRequirement: "Book via hotel reservations, mention HSBC promotion", paymentRequirement: "Pay with HSBC Visa Infinite", terms: ["Spa credit valid on treatments over LKR 10,000", "Minimum 2-night stay"], verifiedDaysAgo: 3, badges: ["Ending Soon"], views: 640 },
  { id: "o5", hotelId: "fort-bazaar-galle", bankId: "hnb", cardIds: ["hnb-visa-platinum"], discountPercent: 35, offerType: "Room", title: "35% off Heritage Suites", shortDescription: "35% off all suite categories inside the Galle Fort ramparts.", validFromDays: -20, validUntilDays: 40, minimumSpend: null, maximumDiscount: 40000, applicableDays: "All Days", bookingRequirement: "Direct booking via hotel website", paymentRequirement: "Full payment on HNB Visa Platinum", terms: ["Subject to room availability", "Advance booking of 7 days recommended"], verifiedDaysAgo: 4, badges: ["Highest Discount", "Exclusive"], views: 3150 },
  { id: "o6", hotelId: "amangalla-galle", bankId: "sampath", cardIds: ["sampath-mc-gold", "sampath-visa-infinite"], discountPercent: 18, offerType: "Room", title: "18% off Garden & Deluxe Rooms", shortDescription: "18% off garden and deluxe room categories with breakfast included.", validFromDays: -45, validUntilDays: 120, minimumSpend: null, maximumDiscount: 35000, applicableDays: "All Days", bookingRequirement: "Book via hotel reservations quoting the offer", paymentRequirement: "Pay with eligible Sampath card", terms: ["Peak season surcharge may apply", "Not combinable with other offers"], verifiedDaysAgo: 12, badges: [], views: 1120 },
  { id: "o7", hotelId: "jetwing-lighthouse-galle", bankId: "seylan", cardIds: ["seylan-mc-platinum"], discountPercent: 22, offerType: "Full Package", title: "22% off Bed, Breakfast & Dinner", shortDescription: "22% off the half-board package including a set dinner menu.", validFromDays: -8, validUntilDays: 6, minimumSpend: null, maximumDiscount: 25000, applicableDays: "All Days", bookingRequirement: "Book directly, minimum 2 nights", paymentRequirement: "Pay with eligible Seylan card", terms: ["Minimum 2-night stay required", "Dinner set menu only, à la carte excluded"], verifiedDaysAgo: 5, badges: ["Ending Soon"], views: 870 },
  { id: "o8", hotelId: "earls-regent-kandy", bankId: "ndb", cardIds: ["ndb-visa-classic"], discountPercent: 20, offerType: "Room", title: "20% off Lake View Rooms", shortDescription: "20% off lake-facing rooms, subject to availability.", validFromDays: -15, validUntilDays: 75, minimumSpend: null, maximumDiscount: 18000, applicableDays: "Weekdays", bookingRequirement: "Book via hotel front office or phone", paymentRequirement: "Pay with NDB Visa Classic", terms: ["Weekday stays only", "Room upgrade subject to availability"], verifiedDaysAgo: 9, badges: [], views: 430 },
  { id: "o9", hotelId: "theva-residency-kandy", bankId: "dfcc", cardIds: ["dfcc-visa-gold"], discountPercent: 25, offerType: "Room", title: "25% off Valley View Suites", shortDescription: "25% off all suites with a complimentary river-valley breakfast.", validFromDays: -25, validUntilDays: 100, minimumSpend: null, maximumDiscount: 22000, applicableDays: "All Days", bookingRequirement: "Book directly via hotel website", paymentRequirement: "Pay with DFCC Visa Gold", terms: ["Subject to availability", "Rate excludes government taxes"], verifiedDaysAgo: 14, badges: ["New"], views: 260 },
  { id: "o10", hotelId: "cinnamon-bentota", bankId: "combank", cardIds: ["combank-visa-platinum"], discountPercent: 28, offerType: "Room", title: "28% off Resort Rooms + Watersports Credit", shortDescription: "28% off room rates with an LKR 3,000 watersports credit.", validFromDays: -18, validUntilDays: 55, minimumSpend: null, maximumDiscount: 32000, applicableDays: "All Days", bookingRequirement: "Book online with promo code", paymentRequirement: "Pay with eligible ComBank card", terms: ["Watersports credit valid at hotel's centre only", "Subject to weather conditions"], verifiedDaysAgo: 7, badges: ["Popular"], views: 1890 },
  { id: "o11", hotelId: "avani-bentota", bankId: "boc", cardIds: ["boc-visa-classic"], discountPercent: 15, offerType: "Room", title: "15% off Family Rooms", shortDescription: "15% off family and connecting room categories.", validFromDays: -12, validUntilDays: 60, minimumSpend: null, maximumDiscount: 15000, applicableDays: "Weekends", bookingRequirement: "Book via hotel reservations", paymentRequirement: "Pay with BOC Visa Classic", terms: ["Weekend stays only", "Maximum 2 rooms per booking"], verifiedDaysAgo: 20, badges: [], views: 310 },
  { id: "o12", hotelId: "jetwing-blue-negombo", bankId: "hnb", cardIds: ["hnb-world-mc"], discountPercent: 20, offerType: "Room", title: "20% off Stopover Stays", shortDescription: "20% off rooms booked for pre or post-flight stopovers.", validFromDays: -40, validUntilDays: 150, minimumSpend: null, maximumDiscount: 12000, applicableDays: "All Days", bookingRequirement: "Book directly, mention flight details", paymentRequirement: "Pay with HNB World Mastercard", terms: ["Valid for stays under 24 hours", "Airport transfer not included"], verifiedDaysAgo: 3, badges: [], views: 540 },
  { id: "o13", hotelId: "98-acres-ella", bankId: "sampath", cardIds: ["sampath-visa-infinite"], discountPercent: 30, offerType: "Full Package", title: "30% off Full Board Villa Stay", shortDescription: "30% off full-board tea-estate villas, all meals included.", validFromDays: -22, validUntilDays: 30, minimumSpend: null, maximumDiscount: 50000, applicableDays: "All Days", bookingRequirement: "Book directly via hotel website", paymentRequirement: "Pay with Sampath Visa Infinite", terms: ["Minimum 2-night stay", "Excludes premium à la carte items"], verifiedDaysAgo: 4, badges: ["Highest Discount", "Exclusive"], views: 2670 },
  { id: "o14", hotelId: "ella-flower-garden", bankId: "seylan", cardIds: ["seylan-mc-platinum"], discountPercent: 18, offerType: "Room", title: "18% off Garden Cottages", shortDescription: "18% off garden cottages, five minutes from Nine Arches Bridge.", validFromDays: -14, validUntilDays: 80, minimumSpend: null, maximumDiscount: 10000, applicableDays: "All Days", bookingRequirement: "Book via hotel reservations", paymentRequirement: "Pay with eligible Seylan card", terms: ["Subject to availability", "Rate excludes breakfast"], verifiedDaysAgo: 16, badges: [], views: 190 },
  { id: "o15", hotelId: "grand-hotel-nuwara-eliya", bankId: "ndb", cardIds: ["ndb-visa-classic"], discountPercent: 20, offerType: "Room", title: "20% off Heritage Rooms", shortDescription: "20% off Tudor-wing heritage rooms including afternoon tea.", validFromDays: -6, validUntilDays: 4, minimumSpend: null, maximumDiscount: 18000, applicableDays: "All Days", bookingRequirement: "Book directly, minimum 1 night", paymentRequirement: "Pay with NDB Visa Classic", terms: ["Afternoon tea served 3-5pm only", "Subject to availability"], verifiedDaysAgo: 2, badges: ["Ending Soon"], views: 410 },
  { id: "o16", hotelId: "trinco-blu", bankId: "dfcc", cardIds: ["dfcc-visa-gold"], discountPercent: 22, offerType: "Room", title: "22% off Bay View Rooms", shortDescription: "22% off bay-facing rooms with complimentary snorkelling gear.", validFromDays: -28, validUntilDays: 65, minimumSpend: null, maximumDiscount: 20000, applicableDays: "All Days", bookingRequirement: "Book directly via hotel website", paymentRequirement: "Pay with DFCC Visa Gold", terms: ["Snorkelling gear subject to availability", "Not valid during whale-watching peak week"], verifiedDaysAgo: 11, badges: [], views: 350 },
  { id: "o17", hotelId: "water-garden-sigiriya", bankId: "hsbc", cardIds: ["hsbc-visa-infinite"], discountPercent: 25, offerType: "Room", title: "25% off Private Pool Villas", shortDescription: "25% off private-pool villas facing the Sigiriya rock.", validFromDays: -35, validUntilDays: 200, minimumSpend: null, maximumDiscount: 60000, applicableDays: "All Days", bookingRequirement: "Book directly via hotel website", paymentRequirement: "Pay with HSBC Visa Infinite", terms: ["Subject to availability", "Excludes government taxes and service charge"], verifiedDaysAgo: 8, badges: ["Popular"], views: 1560 },
  { id: "o18", hotelId: "hideaway-mirissa", bankId: "boc", cardIds: ["boc-visa-classic"], discountPercent: 12, offerType: "Room", title: "12% off Jungle-View Rooms", shortDescription: "12% off standard jungle-and-beach view rooms.", validFromDays: -3, validUntilDays: 2, minimumSpend: null, maximumDiscount: 8000, applicableDays: "Weekdays", bookingRequirement: "Book via hotel reservations", paymentRequirement: "Pay with BOC Visa Classic", terms: ["Weekday stays only", "Subject to availability"], verifiedDaysAgo: 25, badges: ["Ending Soon"], views: 120 },
  { id: "o19", hotelId: "elephant-gathering-arugam", bankId: "hnb", cardIds: ["hnb-visa-platinum", "hnb-world-mc"], discountPercent: 20, offerType: "Room", title: "20% off Surf Cabanas", shortDescription: "20% off beachfront cabanas, steps from the main point break.", validFromDays: -16, validUntilDays: 48, minimumSpend: null, maximumDiscount: 12000, applicableDays: "All Days", bookingRequirement: "Book directly via hotel website", paymentRequirement: "Pay with eligible HNB card", terms: ["Subject to availability", "Peak surf season surcharge may apply"], verifiedDaysAgo: 5, badges: [], views: 480 },
  { id: "o20", hotelId: "jetwing-jaffna", bankId: "combank", cardIds: ["combank-visa-platinum", "combank-amex"], discountPercent: 15, offerType: "Room", title: "15% off City Rooms", shortDescription: "15% off standard and deluxe city rooms near Jaffna Fort.", validFromDays: -9, validUntilDays: 70, minimumSpend: null, maximumDiscount: 9000, applicableDays: "All Days", bookingRequirement: "Book directly via hotel website", paymentRequirement: "Pay with eligible ComBank card", terms: ["Subject to availability"], verifiedDaysAgo: 18, badges: [], views: 150 },
  { id: "o21", hotelId: "shangri-la-colombo", bankId: "boc", cardIds: ["boc-visa-classic"], discountPercent: 10, offerType: "Spa", title: "10% off Spa Treatments", shortDescription: "10% off all spa treatments of 60 minutes or longer.", validFromDays: -50, validUntilDays: -5, minimumSpend: null, maximumDiscount: 5000, applicableDays: "All Days", bookingRequirement: "Book spa treatment in advance", paymentRequirement: "Pay with BOC Visa Classic", terms: ["Excludes packages already on promotion"], verifiedDaysAgo: 40, badges: [], views: 90 },
  { id: "o22", hotelId: "fort-bazaar-galle", bankId: "hsbc", cardIds: ["hsbc-visa-infinite"], discountPercent: 40, offerType: "Room", title: "40% off Off-Peak Midweek Stays", shortDescription: "40% off all rooms for Tuesday-Thursday stays, off-peak season.", validFromDays: -2, validUntilDays: 25, minimumSpend: null, maximumDiscount: 55000, applicableDays: "Weekdays", bookingRequirement: "Book directly, Tue-Thu arrival only", paymentRequirement: "Pay with HSBC Visa Infinite", terms: ["Tue-Thu arrivals only", "Blackout: Dec 15 - Jan 15"], verifiedDaysAgo: 1, badges: ["Highest Discount", "New"], views: 1980 },
];

export const offers: Offer[] = raw.map((r) => {
  const validFrom = from(r.validFromDays);
  const validUntil = from(r.validUntilDays);
  return {
    id: r.id,
    slug: `${r.bankId}-${r.discountPercent}-percent-off-${r.hotelId}`,
    category: "HOTEL",
    hotelId: r.hotelId,
    bankId: r.bankId,
    cardIds: r.cardIds,
    discountPercent: r.discountPercent,
    offerType: r.offerType,
    title: r.title,
    shortDescription: r.shortDescription,
    validFrom,
    validUntil,
    minimumSpend: r.minimumSpend,
    maximumDiscount: r.maximumDiscount,
    applicableDays: r.applicableDays,
    bookingRequirement: r.bookingRequirement,
    paymentRequirement: r.paymentRequirement,
    terms: r.terms,
    redemptionSteps: [
      "Make a reservation directly with the hotel, online or by phone.",
      "Mention or apply the bank promotion at the time of booking.",
      `Pay using an eligible ${banks.find((b) => b.id === r.bankId)?.shortName} card.`,
      "Confirm the discount is reflected on your final bill or confirmation.",
    ],
    source: {
      name: `${banks.find((b) => b.id === r.bankId)?.name} — Official Promotions Page`,
      url: `https://www.example-bank-${r.bankId}.lk/promotions/${r.id}`,
      verifiedAt: from(-r.verifiedDaysAgo),
    },
    status: computeStatus(validFrom, validUntil),
    badges: r.badges,
    views: r.views,
  };
});

// ---- Lookup helpers ---------------------------------------------------

export const getBank = (id: string) => banks.find((b) => b.id === id)!;
export const getHotel = (id: string) => hotels.find((h) => h.id === id)!;
export const getDestination = (id: string) => destinations.find((d) => d.id === id)!;
export const getCard = (id: string) => cards.find((c) => c.id === id)!;
export const getCardsForBank = (bankId: string) => cards.filter((c) => c.bankId === bankId);
export const getOffersForHotel = (hotelId: string) => offers.filter((o) => o.hotelId === hotelId);
export const getOffersForBank = (bankId: string) => offers.filter((o) => o.bankId === bankId);
export const getOffersForDestination = (destinationId: string) =>
  offers.filter((o) => getHotel(o.hotelId).destinationId === destinationId);
export const getHotelsForDestination = (destinationId: string) =>
  hotels.filter((h) => h.destinationId === destinationId);
export const visibleOffers = () => offers.filter((o) => o.status !== "EXPIRED" && o.status !== "REJECTED" && o.status !== "DRAFT");

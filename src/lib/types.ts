export type CardNetwork = "Visa" | "Mastercard" | "American Express" | "Other";

export type OfferCategory =
  | "HOTEL"
  | "DINING"
  | "TRAVEL"
  | "SHOPPING"
  | "ENTERTAINMENT"
  | "WELLNESS"
  | "TRANSPORT";

export type OfferStatus =
  | "DRAFT"
  | "PENDING_REVIEW"
  | "ACTIVE"
  | "EXPIRING_SOON"
  | "EXPIRED"
  | "REJECTED";

export type HotelCategory =
  | "5 Star"
  | "4 Star"
  | "3 Star"
  | "Boutique"
  | "Resort"
  | "Villa";

export type OfferType = "Room" | "Food & Beverage" | "Spa" | "Full Package";

export interface Bank {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  color: string;
  logoInitials: string;
}

export interface Card {
  id: string;
  bankId: string;
  name: string;
  network: CardNetwork;
  tier: "Classic" | "Gold" | "Platinum" | "Infinite" | "World";
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  region: string;
  blurb: string;
  heroTag: string;
}

export interface Hotel {
  id: string;
  slug: string;
  name: string;
  destinationId: string;
  category: HotelCategory;
  rating: number;
  description: string;
  imageTag: string;
}

export interface OfferSource {
  name: string;
  url: string;
  verifiedAt: string;
}

export interface Offer {
  id: string;
  slug: string;
  category: OfferCategory;
  hotelId: string;
  bankId: string;
  cardIds: string[];
  discountPercent: number;
  offerType: OfferType;
  title: string;
  shortDescription: string;
  validFrom: string;
  validUntil: string;
  minimumSpend: number | null;
  maximumDiscount: number | null;
  applicableDays: "All Days" | "Weekdays" | "Weekends";
  bookingRequirement: string;
  paymentRequirement: string;
  terms: string[];
  redemptionSteps: string[];
  source: OfferSource;
  status: OfferStatus;
  badges: (
    | "Best Value"
    | "Highest Discount"
    | "Ending Soon"
    | "Popular"
    | "New"
    | "Exclusive"
  )[];
  views: number;
}

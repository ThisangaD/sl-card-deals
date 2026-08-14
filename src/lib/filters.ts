import type { Offer } from "./types";
import { getBank, getCard, getHotel, getDestination, visibleOffers } from "./data";

export interface OfferFilters {
  banks: string[];
  networks: string[];
  minDiscount: number;
  destination: string;
  hotel: string;
  categories: string[];
  offerTypes: string[];
  validity: "all" | "active" | "ending-soon" | "starting-soon";
  weekdayOnly: boolean;
  weekendOnly: boolean;
  noMinSpend: boolean;
  cardIds: string[];
}

export const defaultFilters: OfferFilters = {
  banks: [],
  networks: [],
  minDiscount: 0,
  destination: "",
  hotel: "",
  categories: [],
  offerTypes: [],
  validity: "all",
  weekdayOnly: false,
  weekendOnly: false,
  noMinSpend: false,
  cardIds: [],
};

export type SortKey = "best" | "discount" | "ending-soon" | "newest" | "popular";

export function applyFilters(filters: OfferFilters, sort: SortKey): Offer[] {
  let result = visibleOffers().filter((o) => {
    const hotel = getHotel(o.hotelId);
    const destination = getDestination(hotel.destinationId);

    if (filters.banks.length && !filters.banks.includes(o.bankId)) return false;
    if (filters.networks.length) {
      const hasNetwork = o.cardIds.some((id) => filters.networks.includes(getCard(id).network));
      if (!hasNetwork) return false;
    }
    if (filters.cardIds.length) {
      const matches = o.cardIds.some((id) => filters.cardIds.includes(id));
      if (!matches) return false;
    }
    if (o.discountPercent < filters.minDiscount) return false;
    if (filters.destination && destination.slug !== filters.destination) return false;
    if (filters.hotel && !hotel.name.toLowerCase().includes(filters.hotel.toLowerCase())) return false;
    if (filters.categories.length && !filters.categories.includes(hotel.category)) return false;
    if (filters.offerTypes.length && !filters.offerTypes.includes(o.offerType)) return false;
    if (filters.validity === "active" && o.status !== "ACTIVE") return false;
    if (filters.validity === "ending-soon" && o.status !== "EXPIRING_SOON") return false;
    if (filters.validity === "starting-soon" && o.status !== "PENDING_REVIEW") return false;
    if (filters.weekdayOnly && o.applicableDays === "Weekends") return false;
    if (filters.weekendOnly && o.applicableDays === "Weekdays") return false;
    if (filters.noMinSpend && o.minimumSpend !== null) return false;

    return true;
  });

  switch (sort) {
    case "discount":
      result = result.sort((a, b) => b.discountPercent - a.discountPercent);
      break;
    case "ending-soon":
      result = result.sort((a, b) => new Date(a.validUntil).getTime() - new Date(b.validUntil).getTime());
      break;
    case "newest":
      result = result.sort((a, b) => new Date(b.validFrom).getTime() - new Date(a.validFrom).getTime());
      break;
    case "popular":
      result = result.sort((a, b) => b.views - a.views);
      break;
    case "best":
    default:
      result = result.sort((a, b) => dealScore(b) - dealScore(a));
  }

  return result;
}

// A transparent, simple deal score -- not exposed as a raw number to users,
// only used to rank the "Best Deals" ordering and choose spotlight labels.
export function dealScore(o: Offer) {
  const hotel = getHotel(o.hotelId);
  const daysLeft = Math.max(0, (new Date(o.validUntil).getTime() - Date.now()) / 86400000);
  const urgency = daysLeft < 7 ? 6 : daysLeft < 30 ? 3 : 0;
  return o.discountPercent * 1.4 + hotel.rating * 6 + Math.min(o.views / 200, 10) + urgency;
}

export function offersForCards(cardIds: string[]): Offer[] {
  if (!cardIds.length) return [];
  return visibleOffers().filter((o) => o.cardIds.some((id) => cardIds.includes(id)));
}

export function searchAll(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return { offers: [], hotels: [], banks: [], destinations: [] };
  const offerMatches = visibleOffers().filter((o) => {
    const hotel = getHotel(o.hotelId);
    const bank = getBank(o.bankId);
    return (
      hotel.name.toLowerCase().includes(q) ||
      bank.name.toLowerCase().includes(q) ||
      bank.shortName.toLowerCase().includes(q) ||
      o.title.toLowerCase().includes(q) ||
      `${o.discountPercent}%`.includes(q)
    );
  });
  return { offers: offerMatches };
}

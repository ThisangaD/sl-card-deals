import { PrismaClient } from '@prisma/client';
import { banks, cards, destinations, hotels, offers as demoOffers } from '../src/lib/data';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 1. Seed Banks
  for (const bank of banks) {
    await prisma.bank.upsert({
      where: { slug: bank.slug },
      update: {},
      create: {
        id: bank.id,
        slug: bank.slug,
        name: bank.name,
        shortName: bank.shortName,
        color: bank.color,
        logoInitials: bank.logoInitials,
      },
    });
  }
  console.log('Banks seeded.');

  // 2. Seed Cards
  for (const card of cards) {
    await prisma.card.upsert({
      where: { id: card.id },
      update: {},
      create: {
        id: card.id,
        bankId: card.bankId,
        name: card.name,
        network: card.network,
        tier: card.tier,
      },
    });
  }
  console.log('Cards seeded.');

  // 3. Seed Destinations
  for (const dest of destinations) {
    await prisma.destination.upsert({
      where: { slug: dest.slug },
      update: {},
      create: {
        id: dest.id,
        slug: dest.slug,
        name: dest.name,
        region: dest.region,
        blurb: dest.blurb,
        heroTag: dest.heroTag,
      },
    });
  }
  console.log('Destinations seeded.');

  // 4. Seed Hotels
  for (const hotel of hotels) {
    await prisma.hotel.upsert({
      where: { slug: hotel.slug },
      update: {},
      create: {
        id: hotel.id,
        slug: hotel.slug,
        name: hotel.name,
        destinationId: hotel.destinationId,
        category: hotel.category,
        rating: hotel.rating,
        description: hotel.description,
        imageTag: hotel.imageTag,
      },
    });
  }
  console.log('Hotels seeded.');

  // 5. Seed Offers
  for (const offer of demoOffers) {
    const existing = await prisma.offer.findUnique({
      where: { slug: offer.slug },
    });

    if (!existing) {
      await prisma.offer.create({
        data: {
          id: offer.id,
          slug: offer.slug,
          hotelId: offer.hotelId,
          bankId: offer.bankId,
          discountPercent: offer.discountPercent,
          offerType: offer.offerType,
          title: offer.title,
          shortDescription: offer.shortDescription,
          validFrom: new Date(offer.validFrom),
          validUntil: new Date(offer.validUntil),
          minimumSpend: offer.minimumSpend,
          maximumDiscount: offer.maximumDiscount,
          applicableDays: offer.applicableDays,
          bookingRequirement: offer.bookingRequirement,
          paymentRequirement: offer.paymentRequirement,
          terms: JSON.stringify(offer.terms),
          badges: JSON.stringify(offer.badges),
          redemptionSteps: JSON.stringify(offer.redemptionSteps),
          status: offer.status,
          views: offer.views,
          sourceName: offer.source?.name,
          sourceUrl: offer.source?.url,
          sourceVerifiedAt: offer.source?.verifiedAt ? new Date(offer.source.verifiedAt) : null,
          cards: {
            create: offer.cardIds.map((cardId) => ({
              card: {
                connect: { id: cardId }
              }
            }))
          }
        },
      });
    }
  }
  console.log('Offers seeded.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

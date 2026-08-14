import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('password123', 10);

  // Create Admin
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'System Admin',
      passwordHash,
      role: 'ADMIN',
    },
  });
  console.log('Admin user created (admin@example.com / password123)');

  // Create a Hotel user
  await prisma.user.upsert({
    where: { email: 'hotel@example.com' },
    update: {},
    create: {
      email: 'hotel@example.com',
      name: 'Shangri-La Manager',
      passwordHash,
      role: 'HOTEL',
      businessProfile: {
        create: {
          businessName: 'Shangri-La Colombo',
          website: 'https://shangri-la.com/colombo',
          contactEmail: 'hello@shangri-la.example.com',
          hotelId: 'shangri-la-colombo',
        }
      }
    },
  });
  console.log('Hotel user created (hotel@example.com / password123)');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

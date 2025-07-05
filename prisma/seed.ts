import { PrismaClient } from '@prisma/client';
import { UserStatus } from '../src/utils/constants/status/user-status';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding user_status table...');

  // Create user statuses based on constants
  const userStatuses = Object.values(UserStatus);
  
  for (const status of userStatuses) {
    await prisma.userStatus.upsert({
      where: { description: status },
      update: {},
      create: {
        description: status,
      },
    });
  }

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
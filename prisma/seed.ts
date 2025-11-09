import { PrismaClient } from '@prisma/client'
import { UserStatus } from '../src/utils/constants/status/user-status'
import { auctionStatusSeed, categorySeed, subcategorySeed } from './seeds'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding user_status table...')
<<<<<<< Updated upstream

  // Create user statuses based on constants
  const userStatuses = Object.values(UserStatus)

  for (const status of userStatuses) {
    await prisma.userStatus.upsert({
      where: { description: status },
      update: {},
      create: {
        description: status,
      },
    })
  }
  console.log('Seeding auction_status table...')
  await auctionStatusSeed(prisma)

  console.log('Seeding category table...')
  await categorySeed(prisma)

  console.log('Seeding subcategory table...')
  await subcategorySeed(prisma)
=======
  await userStatusSeed(prisma)
>>>>>>> Stashed changes

  // console.log('Seeding auction_status table...')
  // await auctionStatusSeed(prisma)

  // console.log('Seeding category table...')
  // await categorySeed(prisma)

  // console.log('Seeding subcategory table...')
  // await subcategorySeed(prisma)

  console.log('Seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

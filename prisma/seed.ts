import { PrismaClient } from '@prisma/client'
import { userStatusSeed } from './seeds'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding user_status table...')
  await userStatusSeed(prisma)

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

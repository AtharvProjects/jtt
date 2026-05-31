import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Cleaning DB, no mock data will be seeded.')

  // Clean DB
  await prisma.invoice.deleteMany()
  await prisma.dieselLog.deleteMany()
  await prisma.expense.deleteMany()
  await prisma.maintenanceLog.deleteMany()
  await prisma.driverLedger.deleteMany()
  await prisma.partyLedger.deleteMany()
  await prisma.trip.deleteMany()
  await prisma.vehicle.deleteMany()
  await prisma.party.deleteMany()
  await prisma.driver.deleteMany()

  console.log('DB cleaning completed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

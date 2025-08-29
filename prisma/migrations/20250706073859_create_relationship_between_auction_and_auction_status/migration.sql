/*
  Warnings:

  - Added the required column `status_id` to the `Auction` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Auction" ADD COLUMN     "status_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Auction" ADD CONSTRAINT "Auction_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "auction_status"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

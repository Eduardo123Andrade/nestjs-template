-- DropForeignKey
ALTER TABLE "auctions" DROP CONSTRAINT "auctions_user_id_fkey";

-- AddForeignKey
ALTER TABLE "auctions" ADD CONSTRAINT "auctions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

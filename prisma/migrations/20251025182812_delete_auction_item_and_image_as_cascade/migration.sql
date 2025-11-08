-- DropForeignKey
ALTER TABLE "public"."image" DROP CONSTRAINT "image_item_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."item" DROP CONSTRAINT "item_auction_id_fkey";

-- AddForeignKey
ALTER TABLE "public"."item" ADD CONSTRAINT "item_auction_id_fkey" FOREIGN KEY ("auction_id") REFERENCES "public"."auctions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."image" ADD CONSTRAINT "image_item_id_fkey" FOREIGN KEY ("item_id") REFERENCES "public"."item"("id") ON DELETE CASCADE ON UPDATE CASCADE;

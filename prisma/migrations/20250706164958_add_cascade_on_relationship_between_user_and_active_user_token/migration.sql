-- DropForeignKey
ALTER TABLE "active_user_token" DROP CONSTRAINT "active_user_token_user_id_fkey";

-- AddForeignKey
ALTER TABLE "active_user_token" ADD CONSTRAINT "active_user_token_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

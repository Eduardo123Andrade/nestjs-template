/*
  Warnings:

  - You are about to drop the `recover_password_token` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "recover_password_token" DROP CONSTRAINT "recover_password_token_user_id_fkey";

-- DropTable
DROP TABLE "recover_password_token";

-- CreateTable
CREATE TABLE "update_password_token" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "update_password_token_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "update_password_token" ADD CONSTRAINT "update_password_token_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

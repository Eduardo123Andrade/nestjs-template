/*
  Warnings:

  - Added the required column `expires_at` to the `active_user_token` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "active_user_token" ADD COLUMN     "expires_at" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "updated_at" SET DEFAULT CURRENT_TIMESTAMP;

/*
  Warnings:

  - You are about to drop the column `active` on the `image` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."image" DROP COLUMN "active",
ADD COLUMN     "is_active" BOOLEAN NOT NULL DEFAULT true;

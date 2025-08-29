/*
  Warnings:

  - Made the column `release_date` on table `auctions` required. This step will fail if there are existing NULL values in that column.
  - Made the column `finish_date` on table `auctions` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "auctions" ALTER COLUMN "release_date" SET NOT NULL,
ALTER COLUMN "finish_date" SET NOT NULL;

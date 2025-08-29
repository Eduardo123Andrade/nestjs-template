/*
  Warnings:

  - You are about to alter the column `initial_value` on the `item` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Integer`.

*/
-- AlterTable
ALTER TABLE "item" ALTER COLUMN "initial_value" SET DATA TYPE INTEGER;

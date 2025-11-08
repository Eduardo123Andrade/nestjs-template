/*
  Warnings:

  - Added the required column `user_status_id` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "User" ADD COLUMN     "user_status_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_user_status_id_fkey" FOREIGN KEY ("user_status_id") REFERENCES "UserStatus"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

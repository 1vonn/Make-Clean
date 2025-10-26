/*
  Warnings:

  - Changed the type of `service_id` on the `Rating` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Rating" DROP COLUMN "service_id",
ADD COLUMN     "service_id" INTEGER NOT NULL;

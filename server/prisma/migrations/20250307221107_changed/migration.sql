/*
  Warnings:

  - You are about to drop the column `serviceId` on the `Rating` table. All the data in the column will be lost.
  - Added the required column `service_id` to the `Rating` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Rating_serviceId_key";

-- AlterTable
ALTER TABLE "Rating" DROP COLUMN "serviceId",
ADD COLUMN     "service_id" TEXT NOT NULL;

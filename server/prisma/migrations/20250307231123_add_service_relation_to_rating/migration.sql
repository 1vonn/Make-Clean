/*
  Warnings:

  - The primary key for the `Rating` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `provider` on the `Rating` table. All the data in the column will be lost.
  - You are about to drop the column `service` on the `Rating` table. All the data in the column will be lost.
  - You are about to drop the column `service_id` on the `Rating` table. All the data in the column will be lost.
  - The `id` column on the `Rating` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Added the required column `serviceId` to the `Rating` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Rating" DROP CONSTRAINT "Rating_pkey",
DROP COLUMN "provider",
DROP COLUMN "service",
DROP COLUMN "service_id",
ADD COLUMN     "serviceId" INTEGER NOT NULL,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Rating_pkey" PRIMARY KEY ("id");

-- AddForeignKey
ALTER TABLE "Rating" ADD CONSTRAINT "Rating_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

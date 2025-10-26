/*
  Warnings:

  - The `availability` column on the `ServiceProvider` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "ServiceProvider" DROP COLUMN "availability",
ADD COLUMN     "availability" TEXT[],
ALTER COLUMN "profilePic" DROP NOT NULL,
ALTER COLUMN "serviceImage" DROP NOT NULL;

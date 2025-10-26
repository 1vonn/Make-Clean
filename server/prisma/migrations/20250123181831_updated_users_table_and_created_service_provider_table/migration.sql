/*
  Warnings:

  - You are about to drop the column `phoneNumber` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `username` on the `User` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[phone_Number]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "User_username_key";

-- AlterTable
ALTER TABLE "User" DROP COLUMN "phoneNumber",
DROP COLUMN "username",
ADD COLUMN     "phone_Number" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "user_name" TEXT NOT NULL DEFAULT '';

-- CreateTable
CREATE TABLE "ServiceProvider" (
    "id" SERIAL NOT NULL,
    "fullName" TEXT NOT NULL,
    "serviceType" TEXT NOT NULL,
    "pricePerService" DOUBLE PRECISION NOT NULL,
    "availability" TEXT NOT NULL,
    "experience" TEXT NOT NULL,
    "phoneNumber" TEXT NOT NULL DEFAULT 'default_phone_number',
    "emailAddress" TEXT NOT NULL DEFAULT 'default@example.com',
    "location" TEXT NOT NULL,
    "profilePic" TEXT NOT NULL,
    "serviceImage" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ServiceProvider_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_phone_Number_key" ON "User"("phone_Number");

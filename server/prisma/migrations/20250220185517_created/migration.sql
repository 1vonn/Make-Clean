-- CreateEnum
CREATE TYPE "ServiceType" AS ENUM ('HOUSE_CLEANING', 'DISH_WASHING');

-- CreateEnum
CREATE TYPE "Location" AS ENUM ('THIKA', 'MURANGA', 'NAIROBI');

-- CreateEnum
CREATE TYPE "ProviderStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "AvailabilityDay" AS ENUM ('MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY');

-- CreateTable
CREATE TABLE "Provider" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "phoneNumber" TEXT NOT NULL,
    "serviceType" "ServiceType" NOT NULL,
    "location" "Location" NOT NULL,
    "profilePic" TEXT NOT NULL,
    "servicePic" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "availability" "AvailabilityDay"[],
    "experience" TEXT NOT NULL,
    "status" "ProviderStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Provider_pkey" PRIMARY KEY ("id")
);

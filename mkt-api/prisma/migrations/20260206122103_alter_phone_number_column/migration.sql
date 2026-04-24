/*
  Warnings:

  - Made the column `phone_no` on table `contacts` required. This step will fail if there are existing NULL values in that column.
  - Made the column `phone_no` on table `volunteers` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "contacts" ALTER COLUMN "phone_no" SET NOT NULL;

-- AlterTable
ALTER TABLE "volunteers" ALTER COLUMN "phone_no" SET NOT NULL;

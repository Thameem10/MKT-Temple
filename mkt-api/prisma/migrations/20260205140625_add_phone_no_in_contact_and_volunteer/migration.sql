/*
  Warnings:

  - A unique constraint covering the columns `[phone_no]` on the table `contacts` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[phone_no]` on the table `volunteers` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `phone_no` to the `contacts` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone_no` to the `volunteers` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "contacts" ADD COLUMN     "phone_no" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "volunteers" ADD COLUMN     "phone_no" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "contacts_phone_no_key" ON "contacts"("phone_no");

-- CreateIndex
CREATE UNIQUE INDEX "volunteers_phone_no_key" ON "volunteers"("phone_no");

/*
  Warnings:

  - A unique constraint covering the columns `[slug]` on the table `services` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "services" ADD COLUMN     "slug" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "services_slug_key" ON "services"("slug");

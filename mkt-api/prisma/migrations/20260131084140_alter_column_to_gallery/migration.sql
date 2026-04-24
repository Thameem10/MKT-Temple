/*
  Warnings:

  - A unique constraint covering the columns `[slug]` on the table `galleries` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "galleries" ADD COLUMN     "slug" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "galleries_slug_key" ON "galleries"("slug");

/*
  Warnings:

  - A unique constraint covering the columns `[key]` on the table `settings` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "settings_value_key";

-- CreateIndex
CREATE UNIQUE INDEX "settings_key_key" ON "settings"("key");

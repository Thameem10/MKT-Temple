-- CreateEnum
CREATE TYPE "GalleryStatus" AS ENUM ('active', 'inactive', 'published');

-- CreateTable
CREATE TABLE "gallery_categories" (
    "category_id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "slug" TEXT,
    "date" DATE NOT NULL,
    "status" "GalleryStatus" NOT NULL DEFAULT 'published',
    "thumbnail_image" TEXT,
    "created_by" INTEGER NOT NULL,
    "updated_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "gallery_categories_pkey" PRIMARY KEY ("category_id")
);

-- CreateTable
CREATE TABLE "galleries" (
    "gallery_id" SERIAL NOT NULL,
    "category_id" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "status" "GalleryStatus" NOT NULL DEFAULT 'published',
    "image" TEXT,
    "created_by" INTEGER NOT NULL,
    "updated_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "galleries_pkey" PRIMARY KEY ("gallery_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "gallery_categories_slug_key" ON "gallery_categories"("slug");

-- AddForeignKey
ALTER TABLE "galleries" ADD CONSTRAINT "galleries_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "gallery_categories"("category_id") ON DELETE CASCADE ON UPDATE CASCADE;

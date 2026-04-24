-- CreateTable
CREATE TABLE "festivals" (
    "festival_id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "name_in_tamil" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "time" DATE NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'active',
    "description" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "activities" TEXT[],
    "slug" TEXT,
    "created_by" INTEGER NOT NULL,
    "updated_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "festivals_pkey" PRIMARY KEY ("festival_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "festivals_slug_key" ON "festivals"("slug");

-- CreateTable
CREATE TABLE "temple_resources" (
    "resource_id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "name_in_tamil" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'active',
    "created_by" INTEGER NOT NULL,
    "updated_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "temple_resources_pkey" PRIMARY KEY ("resource_id")
);

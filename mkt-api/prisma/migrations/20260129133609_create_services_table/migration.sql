-- CreateTable
CREATE TABLE "services" (
    "service_id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "name_in_tamil" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "duration" TEXT NOT NULL,
    "type" TEXT,
    "icon" TEXT,
    "requirements" TEXT[],
    "benefits" TEXT[],
    "status" "Status" NOT NULL DEFAULT 'active',
    "created_by" INTEGER NOT NULL,
    "updated_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "services_pkey" PRIMARY KEY ("service_id")
);

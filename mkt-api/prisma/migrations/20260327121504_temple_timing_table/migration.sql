-- CreateTable
CREATE TABLE "temple_timings" (
    "timing_id" SERIAL NOT NULL,
    "icon" TEXT,
    "time" TEXT NOT NULL,
    "ritual" TEXT NOT NULL,
    "ritual_in_tamil" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'active',
    "created_by" INTEGER NOT NULL,
    "updated_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "temple_timings_pkey" PRIMARY KEY ("timing_id")
);

-- CreateTable
CREATE TABLE "focus_plans" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "taskId" TEXT,
    "startAt" TIMESTAMP(3) NOT NULL,
    "durationSec" INTEGER NOT NULL,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "focus_plans_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "focus_plans_userId_startAt_idx" ON "focus_plans"("userId", "startAt");

-- AddForeignKey
ALTER TABLE "focus_plans" ADD CONSTRAINT "focus_plans_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "focus_plans" ADD CONSTRAINT "focus_plans_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "tasks"("id") ON DELETE SET NULL ON UPDATE CASCADE;

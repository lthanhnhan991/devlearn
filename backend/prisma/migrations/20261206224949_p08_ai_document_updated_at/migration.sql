-- AlterTable
ALTER TABLE "ai_documents" ADD COLUMN     "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE INDEX "ai_documents_status_updated_at_idx" ON "ai_documents"("status", "updated_at");

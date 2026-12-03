ALTER TABLE "tenders" ADD COLUMN "published_at" timestamp with time zone;--> statement-breakpoint
UPDATE "tenders" SET "published_at" = "created_at" WHERE "status" <> 'draft';
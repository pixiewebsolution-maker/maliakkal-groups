ALTER TYPE "public"."product_category" ADD VALUE 'foods_raw';--> statement-breakpoint
ALTER TYPE "public"."product_category" ADD VALUE 'land';--> statement-breakpoint
ALTER TYPE "public"."product_category" ADD VALUE 'vehicles';--> statement-breakpoint
ALTER TYPE "public"."product_category" ADD VALUE 'machinery';--> statement-breakpoint
ALTER TYPE "public"."product_category" ADD VALUE 'other';--> statement-breakpoint
ALTER TABLE "profiles" ADD COLUMN "panchayat" text;
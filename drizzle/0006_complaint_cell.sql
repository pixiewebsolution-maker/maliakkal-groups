CREATE TYPE "public"."complaint_status" AS ENUM('received', 'in_progress', 'resolved');--> statement-breakpoint
CREATE TYPE "public"."complaint_topic" AS ENUM('order', 'payment', 'tender', 'registration', 'donation', 'product', 'other');--> statement-breakpoint
CREATE TABLE "complaints" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"complaint_no" text NOT NULL,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"email" text,
	"topic" "complaint_topic" NOT NULL,
	"reference_no" text,
	"message" text NOT NULL,
	"status" "complaint_status" DEFAULT 'received' NOT NULL,
	"reply" text,
	"admin_note" text,
	"reviewed_at" timestamp with time zone,
	"reviewed_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "complaints_complaint_no_unique" UNIQUE("complaint_no")
);
--> statement-breakpoint
ALTER TABLE "complaints" ADD CONSTRAINT "complaints_reviewed_by_users_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "complaints_status_idx" ON "complaints" USING btree ("status","created_at");
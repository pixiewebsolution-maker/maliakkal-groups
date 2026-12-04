CREATE TYPE "public"."advisor_category" AS ENUM('legal', 'finance', 'business', 'agriculture', 'export_import', 'scientific_research', 'other');--> statement-breakpoint
CREATE TYPE "public"."bpl_proof" AS ENUM('ration_card_aay', 'ration_card_phh', 'bpl_certificate', 'income_certificate', 'other');--> statement-breakpoint
CREATE TYPE "public"."request_status" AS ENUM('submitted', 'under_review', 'approved', 'rejected');--> statement-breakpoint
ALTER TYPE "public"."document_kind" ADD VALUE 'bpl_proof';--> statement-breakpoint
ALTER TYPE "public"."document_kind" ADD VALUE 'id_proof';--> statement-breakpoint
CREATE TABLE "advisor_registrations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"registration_no" text NOT NULL,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"email" text,
	"category" "advisor_category" NOT NULL,
	"category_other" text,
	"qualification" text NOT NULL,
	"terms_accepted" boolean DEFAULT false NOT NULL,
	"status" "request_status" DEFAULT 'submitted' NOT NULL,
	"admin_note" text,
	"reviewed_at" timestamp with time zone,
	"reviewed_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "advisor_registrations_registration_no_unique" UNIQUE("registration_no")
);
--> statement-breakpoint
CREATE TABLE "bpl_registrations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"registration_no" text NOT NULL,
	"head_name" text NOT NULL,
	"phone" text NOT NULL,
	"email" text,
	"address" text NOT NULL,
	"district" text NOT NULL,
	"state" text NOT NULL,
	"pincode" text NOT NULL,
	"family_members" integer NOT NULL,
	"proof_type" "bpl_proof" NOT NULL,
	"proof_number" text,
	"church_name" text,
	"notes" text,
	"declaration_accepted" boolean DEFAULT false NOT NULL,
	"status" "request_status" DEFAULT 'submitted' NOT NULL,
	"admin_note" text,
	"reviewed_at" timestamp with time zone,
	"reviewed_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "bpl_registrations_registration_no_unique" UNIQUE("registration_no")
);
--> statement-breakpoint
ALTER TABLE "documents" ADD COLUMN "advisor_id" uuid;--> statement-breakpoint
ALTER TABLE "documents" ADD COLUMN "bpl_id" uuid;--> statement-breakpoint
ALTER TABLE "advisor_registrations" ADD CONSTRAINT "advisor_registrations_reviewed_by_users_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bpl_registrations" ADD CONSTRAINT "bpl_registrations_reviewed_by_users_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "advisor_registrations_status_idx" ON "advisor_registrations" USING btree ("status","created_at");--> statement-breakpoint
CREATE INDEX "advisor_registrations_phone_idx" ON "advisor_registrations" USING btree ("phone");--> statement-breakpoint
CREATE INDEX "bpl_registrations_status_idx" ON "bpl_registrations" USING btree ("status","created_at");--> statement-breakpoint
CREATE INDEX "bpl_registrations_phone_idx" ON "bpl_registrations" USING btree ("phone");--> statement-breakpoint
ALTER TABLE "documents" ADD CONSTRAINT "documents_advisor_id_advisor_registrations_id_fk" FOREIGN KEY ("advisor_id") REFERENCES "public"."advisor_registrations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "documents" ADD CONSTRAINT "documents_bpl_id_bpl_registrations_id_fk" FOREIGN KEY ("bpl_id") REFERENCES "public"."bpl_registrations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "documents_advisor_idx" ON "documents" USING btree ("advisor_id");--> statement-breakpoint
CREATE INDEX "documents_bpl_idx" ON "documents" USING btree ("bpl_id");
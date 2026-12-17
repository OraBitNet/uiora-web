CREATE TYPE "public"."registry_status" AS ENUM('stable', 'beta', 'experimental');--> statement-breakpoint
ALTER TABLE "item" ADD COLUMN "status" "registry_status" DEFAULT 'beta' NOT NULL;--> statement-breakpoint
ALTER TABLE "item" ADD COLUMN "contract" jsonb;
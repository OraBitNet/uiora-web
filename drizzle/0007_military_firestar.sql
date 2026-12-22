ALTER TABLE "item" ALTER COLUMN "kind" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "item" ALTER COLUMN "kind" SET DEFAULT 'component'::text;--> statement-breakpoint
UPDATE "item" SET "kind" = 'component' WHERE "kind" = 'special';--> statement-breakpoint
DROP TYPE "public"."kind";--> statement-breakpoint
CREATE TYPE "public"."kind" AS ENUM('component', 'ai', 'block', 'screen');--> statement-breakpoint
ALTER TABLE "item" ALTER COLUMN "kind" SET DEFAULT 'component'::"public"."kind";--> statement-breakpoint
ALTER TABLE "item" ALTER COLUMN "kind" SET DATA TYPE "public"."kind" USING "kind"::"public"."kind";

ALTER TABLE "black_list" RENAME COLUMN "domain" TO "type";--> statement-breakpoint
ALTER TABLE "black_list" DROP CONSTRAINT "black_list_domain_unique";--> statement-breakpoint
DROP INDEX "black_list_domain_idx";--> statement-breakpoint
DROP INDEX "suppression_user_id_idx";--> statement-breakpoint
ALTER TABLE "black_list" ADD COLUMN "value" varchar NOT NULL;--> statement-breakpoint
ALTER TABLE "suppression" ADD COLUMN "type" "notificationType" NOT NULL;--> statement-breakpoint
CREATE INDEX "black_list_value_idx" ON "black_list" USING btree ("value","type");--> statement-breakpoint
CREATE INDEX "suppression_user_id_idx" ON "suppression" USING btree ("user_id","type");--> statement-breakpoint
ALTER TABLE "black_list" ADD CONSTRAINT "black_list_value_unique" UNIQUE("value");
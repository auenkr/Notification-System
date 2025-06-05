CREATE TABLE "suppression" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "suppression_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user_id" integer NOT NULL,
	"created_at" timestamp NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "black_list" DROP CONSTRAINT "black_list_user_id_users_id_fk";
--> statement-breakpoint
DROP INDEX "black_list_user_id_idx";--> statement-breakpoint
ALTER TABLE "black_list" ADD COLUMN "domain" varchar NOT NULL;--> statement-breakpoint
ALTER TABLE "suppression" ADD CONSTRAINT "suppression_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "suppression_id_idx" ON "suppression" USING btree ("id");--> statement-breakpoint
CREATE INDEX "suppression_user_id_idx" ON "suppression" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "black_list_domain_idx" ON "black_list" USING btree ("domain");--> statement-breakpoint
ALTER TABLE "black_list" DROP COLUMN "user_id";--> statement-breakpoint
ALTER TABLE "black_list" ADD CONSTRAINT "black_list_domain_unique" UNIQUE("domain");
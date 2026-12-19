CREATE TABLE "farewell" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"line_id" text NOT NULL,
	"year" integer NOT NULL,
	"period" text NOT NULL,
	"place_id" text NOT NULL,
	"editor_id" text NOT NULL,
	"reason_id" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "farewell_user_id_unique" UNIQUE("user_id")
);
--> statement-breakpoint
ALTER TABLE "farewell" ADD CONSTRAINT "farewell_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "farewell_created_at_idx" ON "farewell" USING btree ("created_at");
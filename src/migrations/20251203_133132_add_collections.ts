import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_services_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_locations_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_state_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_city_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_pillar_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_leads_status" AS ENUM('new', 'contacted', 'qualified', 'converted', 'closed');
  CREATE TYPE "public"."enum_settings_social_links_platform" AS ENUM('facebook', 'twitter', 'instagram', 'linkedin', 'youtube');
  CREATE TABLE "services_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"benefit" varchar NOT NULL
  );
  
  CREATE TABLE "services_eligibility" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"requirement" varchar NOT NULL
  );
  
  CREATE TABLE "services_required_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"document" varchar NOT NULL
  );
  
  CREATE TABLE "services_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"short_description" varchar,
  	"long_description" jsonb,
  	"loan_amount_min" numeric,
  	"loan_amount_max" numeric,
  	"term_min" numeric,
  	"term_max" numeric,
  	"apr_min" numeric,
  	"apr_max" numeric,
  	"hero_image_id" integer,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"status" "enum_services_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "locations_landmarks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL
  );
  
  CREATE TABLE "locations_major_highways" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL
  );
  
  CREATE TABLE "locations_neighboring_cities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL
  );
  
  CREATE TABLE "locations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"city" varchar NOT NULL,
  	"state" varchar NOT NULL,
  	"state_code" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"county" varchar,
  	"area_code" varchar,
  	"population" numeric,
  	"local_facts" jsonb,
  	"latitude" numeric,
  	"longitude" numeric,
  	"status" "enum_locations_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "state_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"state" varchar NOT NULL,
  	"state_code" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"hero_title" varchar,
  	"hero_description" varchar,
  	"compliance_info" jsonb,
  	"max_loan_amount" numeric,
  	"max_a_p_r" numeric,
  	"licensing_requirements" jsonb,
  	"consumer_rights" jsonb,
  	"regulatory_body" varchar,
  	"regulatory_contact" varchar,
  	"disclaimers" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"status" "enum_state_pages_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "city_pages_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "city_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"location_id" integer NOT NULL,
  	"state_page_id" integer,
  	"hero_headline" varchar,
  	"hero_subheadline" varchar,
  	"main_content" jsonb,
  	"local_proof_content" jsonb,
  	"compliance_content" jsonb,
  	"phone_number" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"status" "enum_city_pages_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "city_pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer
  );
  
  CREATE TABLE "pillar_pages_how_it_works" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"step" numeric NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar
  );
  
  CREATE TABLE "pillar_pages_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar
  );
  
  CREATE TABLE "pillar_pages_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "pillar_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"service_id" integer NOT NULL,
  	"hero_title" varchar,
  	"hero_description" varchar,
  	"content" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"status" "enum_pillar_pages_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "pillar_pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer
  );
  
  CREATE TABLE "leads" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"city" varchar,
  	"state" varchar,
  	"loan_amount" numeric,
  	"vehicle_year" numeric,
  	"vehicle_make" varchar,
  	"vehicle_model" varchar,
  	"source" varchar,
  	"status" "enum_leads_status" DEFAULT 'new',
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "settings_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_settings_social_links_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "settings_trust_badges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"image_id" integer,
  	"image_url" varchar
  );
  
  CREATE TABLE "settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar DEFAULT 'Title Loans',
  	"site_description" varchar,
  	"logo_id" integer,
  	"primary_phone" varchar,
  	"primary_email" varchar,
  	"business_hours" varchar,
  	"address_street" varchar,
  	"address_city" varchar,
  	"address_state" varchar,
  	"address_zip" varchar,
  	"default_meta_title" varchar,
  	"default_meta_description" varchar,
  	"footer_disclaimer" jsonb,
  	"google_analytics_id" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "media" ADD COLUMN "caption" varchar;
  ALTER TABLE "media" ADD COLUMN "credit" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_filename" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_card_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_card_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_card_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_card_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_card_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_card_filename" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_hero_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_hero_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_hero_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_hero_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_hero_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_hero_filename" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "services_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "locations_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "state_pages_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "city_pages_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "pillar_pages_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "leads_id" integer;
  ALTER TABLE "services_benefits" ADD CONSTRAINT "services_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_eligibility" ADD CONSTRAINT "services_eligibility_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_required_documents" ADD CONSTRAINT "services_required_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_faqs" ADD CONSTRAINT "services_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_landmarks" ADD CONSTRAINT "locations_landmarks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_major_highways" ADD CONSTRAINT "locations_major_highways_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_neighboring_cities" ADD CONSTRAINT "locations_neighboring_cities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_pages_faqs" ADD CONSTRAINT "city_pages_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_pages" ADD CONSTRAINT "city_pages_location_id_locations_id_fk" FOREIGN KEY ("location_id") REFERENCES "public"."locations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_pages" ADD CONSTRAINT "city_pages_state_page_id_state_pages_id_fk" FOREIGN KEY ("state_page_id") REFERENCES "public"."state_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_pages_rels" ADD CONSTRAINT "city_pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."city_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_pages_rels" ADD CONSTRAINT "city_pages_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pillar_pages_how_it_works" ADD CONSTRAINT "pillar_pages_how_it_works_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pillar_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pillar_pages_benefits" ADD CONSTRAINT "pillar_pages_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pillar_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pillar_pages_faqs" ADD CONSTRAINT "pillar_pages_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pillar_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pillar_pages" ADD CONSTRAINT "pillar_pages_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pillar_pages_rels" ADD CONSTRAINT "pillar_pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pillar_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pillar_pages_rels" ADD CONSTRAINT "pillar_pages_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_social_links" ADD CONSTRAINT "settings_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_trust_badges" ADD CONSTRAINT "settings_trust_badges_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings_trust_badges" ADD CONSTRAINT "settings_trust_badges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "services_benefits_order_idx" ON "services_benefits" USING btree ("_order");
  CREATE INDEX "services_benefits_parent_id_idx" ON "services_benefits" USING btree ("_parent_id");
  CREATE INDEX "services_eligibility_order_idx" ON "services_eligibility" USING btree ("_order");
  CREATE INDEX "services_eligibility_parent_id_idx" ON "services_eligibility" USING btree ("_parent_id");
  CREATE INDEX "services_required_documents_order_idx" ON "services_required_documents" USING btree ("_order");
  CREATE INDEX "services_required_documents_parent_id_idx" ON "services_required_documents" USING btree ("_parent_id");
  CREATE INDEX "services_faqs_order_idx" ON "services_faqs" USING btree ("_order");
  CREATE INDEX "services_faqs_parent_id_idx" ON "services_faqs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_slug_idx" ON "services" USING btree ("slug");
  CREATE INDEX "services_hero_image_idx" ON "services" USING btree ("hero_image_id");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "locations_landmarks_order_idx" ON "locations_landmarks" USING btree ("_order");
  CREATE INDEX "locations_landmarks_parent_id_idx" ON "locations_landmarks" USING btree ("_parent_id");
  CREATE INDEX "locations_major_highways_order_idx" ON "locations_major_highways" USING btree ("_order");
  CREATE INDEX "locations_major_highways_parent_id_idx" ON "locations_major_highways" USING btree ("_parent_id");
  CREATE INDEX "locations_neighboring_cities_order_idx" ON "locations_neighboring_cities" USING btree ("_order");
  CREATE INDEX "locations_neighboring_cities_parent_id_idx" ON "locations_neighboring_cities" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "locations_slug_idx" ON "locations" USING btree ("slug");
  CREATE INDEX "locations_updated_at_idx" ON "locations" USING btree ("updated_at");
  CREATE INDEX "locations_created_at_idx" ON "locations" USING btree ("created_at");
  CREATE UNIQUE INDEX "state_pages_slug_idx" ON "state_pages" USING btree ("slug");
  CREATE INDEX "state_pages_updated_at_idx" ON "state_pages" USING btree ("updated_at");
  CREATE INDEX "state_pages_created_at_idx" ON "state_pages" USING btree ("created_at");
  CREATE INDEX "city_pages_faqs_order_idx" ON "city_pages_faqs" USING btree ("_order");
  CREATE INDEX "city_pages_faqs_parent_id_idx" ON "city_pages_faqs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "city_pages_slug_idx" ON "city_pages" USING btree ("slug");
  CREATE INDEX "city_pages_location_idx" ON "city_pages" USING btree ("location_id");
  CREATE INDEX "city_pages_state_page_idx" ON "city_pages" USING btree ("state_page_id");
  CREATE INDEX "city_pages_updated_at_idx" ON "city_pages" USING btree ("updated_at");
  CREATE INDEX "city_pages_created_at_idx" ON "city_pages" USING btree ("created_at");
  CREATE INDEX "city_pages_rels_order_idx" ON "city_pages_rels" USING btree ("order");
  CREATE INDEX "city_pages_rels_parent_idx" ON "city_pages_rels" USING btree ("parent_id");
  CREATE INDEX "city_pages_rels_path_idx" ON "city_pages_rels" USING btree ("path");
  CREATE INDEX "city_pages_rels_services_id_idx" ON "city_pages_rels" USING btree ("services_id");
  CREATE INDEX "pillar_pages_how_it_works_order_idx" ON "pillar_pages_how_it_works" USING btree ("_order");
  CREATE INDEX "pillar_pages_how_it_works_parent_id_idx" ON "pillar_pages_how_it_works" USING btree ("_parent_id");
  CREATE INDEX "pillar_pages_benefits_order_idx" ON "pillar_pages_benefits" USING btree ("_order");
  CREATE INDEX "pillar_pages_benefits_parent_id_idx" ON "pillar_pages_benefits" USING btree ("_parent_id");
  CREATE INDEX "pillar_pages_faqs_order_idx" ON "pillar_pages_faqs" USING btree ("_order");
  CREATE INDEX "pillar_pages_faqs_parent_id_idx" ON "pillar_pages_faqs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pillar_pages_slug_idx" ON "pillar_pages" USING btree ("slug");
  CREATE INDEX "pillar_pages_service_idx" ON "pillar_pages" USING btree ("service_id");
  CREATE INDEX "pillar_pages_updated_at_idx" ON "pillar_pages" USING btree ("updated_at");
  CREATE INDEX "pillar_pages_created_at_idx" ON "pillar_pages" USING btree ("created_at");
  CREATE INDEX "pillar_pages_rels_order_idx" ON "pillar_pages_rels" USING btree ("order");
  CREATE INDEX "pillar_pages_rels_parent_idx" ON "pillar_pages_rels" USING btree ("parent_id");
  CREATE INDEX "pillar_pages_rels_path_idx" ON "pillar_pages_rels" USING btree ("path");
  CREATE INDEX "pillar_pages_rels_services_id_idx" ON "pillar_pages_rels" USING btree ("services_id");
  CREATE INDEX "leads_updated_at_idx" ON "leads" USING btree ("updated_at");
  CREATE INDEX "leads_created_at_idx" ON "leads" USING btree ("created_at");
  CREATE INDEX "settings_social_links_order_idx" ON "settings_social_links" USING btree ("_order");
  CREATE INDEX "settings_social_links_parent_id_idx" ON "settings_social_links" USING btree ("_parent_id");
  CREATE INDEX "settings_trust_badges_order_idx" ON "settings_trust_badges" USING btree ("_order");
  CREATE INDEX "settings_trust_badges_parent_id_idx" ON "settings_trust_badges" USING btree ("_parent_id");
  CREATE INDEX "settings_trust_badges_image_idx" ON "settings_trust_badges" USING btree ("image_id");
  CREATE INDEX "settings_logo_idx" ON "settings" USING btree ("logo_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_state_pages_fk" FOREIGN KEY ("state_pages_id") REFERENCES "public"."state_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_city_pages_fk" FOREIGN KEY ("city_pages_id") REFERENCES "public"."city_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pillar_pages_fk" FOREIGN KEY ("pillar_pages_id") REFERENCES "public"."pillar_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_leads_fk" FOREIGN KEY ("leads_id") REFERENCES "public"."leads"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "media" USING btree ("sizes_hero_filename");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_locations_id_idx" ON "payload_locked_documents_rels" USING btree ("locations_id");
  CREATE INDEX "payload_locked_documents_rels_state_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("state_pages_id");
  CREATE INDEX "payload_locked_documents_rels_city_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("city_pages_id");
  CREATE INDEX "payload_locked_documents_rels_pillar_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pillar_pages_id");
  CREATE INDEX "payload_locked_documents_rels_leads_id_idx" ON "payload_locked_documents_rels" USING btree ("leads_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_eligibility" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_required_documents" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_landmarks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_major_highways" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_neighboring_cities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "state_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "city_pages_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "city_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "city_pages_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pillar_pages_how_it_works" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pillar_pages_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pillar_pages_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pillar_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pillar_pages_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "leads" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings_social_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings_trust_badges" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "services_benefits" CASCADE;
  DROP TABLE "services_eligibility" CASCADE;
  DROP TABLE "services_required_documents" CASCADE;
  DROP TABLE "services_faqs" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "locations_landmarks" CASCADE;
  DROP TABLE "locations_major_highways" CASCADE;
  DROP TABLE "locations_neighboring_cities" CASCADE;
  DROP TABLE "locations" CASCADE;
  DROP TABLE "state_pages" CASCADE;
  DROP TABLE "city_pages_faqs" CASCADE;
  DROP TABLE "city_pages" CASCADE;
  DROP TABLE "city_pages_rels" CASCADE;
  DROP TABLE "pillar_pages_how_it_works" CASCADE;
  DROP TABLE "pillar_pages_benefits" CASCADE;
  DROP TABLE "pillar_pages_faqs" CASCADE;
  DROP TABLE "pillar_pages" CASCADE;
  DROP TABLE "pillar_pages_rels" CASCADE;
  DROP TABLE "leads" CASCADE;
  DROP TABLE "settings_social_links" CASCADE;
  DROP TABLE "settings_trust_badges" CASCADE;
  DROP TABLE "settings" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_services_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_locations_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_state_pages_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_city_pages_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_pillar_pages_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_leads_fk";
  
  DROP INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx";
  DROP INDEX "media_sizes_card_sizes_card_filename_idx";
  DROP INDEX "media_sizes_hero_sizes_hero_filename_idx";
  DROP INDEX "payload_locked_documents_rels_services_id_idx";
  DROP INDEX "payload_locked_documents_rels_locations_id_idx";
  DROP INDEX "payload_locked_documents_rels_state_pages_id_idx";
  DROP INDEX "payload_locked_documents_rels_city_pages_id_idx";
  DROP INDEX "payload_locked_documents_rels_pillar_pages_id_idx";
  DROP INDEX "payload_locked_documents_rels_leads_id_idx";
  ALTER TABLE "media" DROP COLUMN "caption";
  ALTER TABLE "media" DROP COLUMN "credit";
  ALTER TABLE "media" DROP COLUMN "sizes_thumbnail_url";
  ALTER TABLE "media" DROP COLUMN "sizes_thumbnail_width";
  ALTER TABLE "media" DROP COLUMN "sizes_thumbnail_height";
  ALTER TABLE "media" DROP COLUMN "sizes_thumbnail_mime_type";
  ALTER TABLE "media" DROP COLUMN "sizes_thumbnail_filesize";
  ALTER TABLE "media" DROP COLUMN "sizes_thumbnail_filename";
  ALTER TABLE "media" DROP COLUMN "sizes_card_url";
  ALTER TABLE "media" DROP COLUMN "sizes_card_width";
  ALTER TABLE "media" DROP COLUMN "sizes_card_height";
  ALTER TABLE "media" DROP COLUMN "sizes_card_mime_type";
  ALTER TABLE "media" DROP COLUMN "sizes_card_filesize";
  ALTER TABLE "media" DROP COLUMN "sizes_card_filename";
  ALTER TABLE "media" DROP COLUMN "sizes_hero_url";
  ALTER TABLE "media" DROP COLUMN "sizes_hero_width";
  ALTER TABLE "media" DROP COLUMN "sizes_hero_height";
  ALTER TABLE "media" DROP COLUMN "sizes_hero_mime_type";
  ALTER TABLE "media" DROP COLUMN "sizes_hero_filesize";
  ALTER TABLE "media" DROP COLUMN "sizes_hero_filename";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "services_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "locations_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "state_pages_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "city_pages_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "pillar_pages_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "leads_id";
  DROP TYPE "public"."enum_services_status";
  DROP TYPE "public"."enum_locations_status";
  DROP TYPE "public"."enum_state_pages_status";
  DROP TYPE "public"."enum_city_pages_status";
  DROP TYPE "public"."enum_pillar_pages_status";
  DROP TYPE "public"."enum_leads_status";
  DROP TYPE "public"."enum_settings_social_links_platform";`)
}

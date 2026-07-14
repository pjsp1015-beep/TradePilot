CREATE TABLE "customers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"customer_name" varchar(200) NOT NULL,
	"company_name" varchar(200),
	"email" varchar(200),
	"phone" varchar(20),
	"gst_number" varchar(30),
	"address" text,
	"city" varchar(100),
	"state" varchar(100),
	"country" varchar(100),
	"pincode" varchar(20),
	"status" varchar(20) DEFAULT 'Active',
	"created_at" timestamp DEFAULT now() NOT NULL
);

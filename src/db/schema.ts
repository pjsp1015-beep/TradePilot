import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

/*
|--------------------------------------------------------------------------
| Users
|--------------------------------------------------------------------------
*/

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),

  name: text("name").notNull(),

  email: text("email").notNull().unique(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/*
|--------------------------------------------------------------------------
| Customers
|--------------------------------------------------------------------------
*/

export const customers = pgTable("customers", {
  id: uuid("id").defaultRandom().primaryKey(),

  customerName: varchar("customer_name", { length: 200 }).notNull(),

  companyName: varchar("company_name", { length: 200 }),

  email: varchar("email", { length: 200 }),

  phone: varchar("phone", { length: 20 }),

  gstNumber: varchar("gst_number", { length: 30 }),

  address: text("address"),

  city: varchar("city", { length: 100 }),

  state: varchar("state", { length: 100 }),

  country: varchar("country", { length: 100 }),

  pincode: varchar("pincode", { length: 20 }),

  status: varchar("status", { length: 20 }).default("Active"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});
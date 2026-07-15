import { db } from "@/db";
import { customers } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function getCustomers() {
  return await db
    .select()
    .from(customers)
    .orderBy(desc(customers.createdAt));
}

export async function getCustomerById(id: string) {
  const result = await db
    .select()
    .from(customers)
    .where(eq(customers.id, id));

  return result[0] ?? null;
}

export async function createCustomer(
  data: typeof customers.$inferInsert
) {
  const result = await db
    .insert(customers)
    .values(data)
    .returning();

  return result[0];
}

export async function updateCustomer(
  id: string,
  data: Partial<typeof customers.$inferInsert>
) {
  const result = await db
    .update(customers)
    .set(data)
    .where(eq(customers.id, id))
    .returning();

  return result[0];
}

export async function deleteCustomer(id: string) {
  const result = await db
    .delete(customers)
    .where(eq(customers.id, id))
    .returning();

  return result[0];
}
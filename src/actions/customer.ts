"use server";

import { revalidatePath } from "next/cache";
import {
  createCustomer,
  deleteCustomer,
  getCustomerById,
  getCustomers,
  updateCustomer,
} from "@/services/customer.service";

export async function getCustomersAction() {
  return await getCustomers();
}

export async function getCustomerByIdAction(id: string) {
  return await getCustomerById(id);
}

export async function createCustomerAction(
  data: Parameters<typeof createCustomer>[0]
) {
  const customer = await createCustomer(data);

  revalidatePath("/dashboard/customers");

  return customer;
}

export async function updateCustomerAction(
  id: string,
  data: Parameters<typeof updateCustomer>[1]
) {
  const customer = await updateCustomer(id, data);

  revalidatePath("/dashboard/customers");

  return customer;
}

export async function deleteCustomerAction(id: string) {
  const customer = await deleteCustomer(id);

  revalidatePath("/dashboard/customers");

  return customer;
}
import { getCustomersAction } from "@/actions/customer";
import CustomerTable from "@/components/customers/CustomerTable";
import { Button } from "@/components/ui/button";

export default async function CustomersPage() {
  const customers = await getCustomersAction();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Customers
          </h1>

          <p className="text-muted-foreground mt-1">
            Manage all your customers from one place.
          </p>
        </div>

        <Button>
          + Add Customer
        </Button>
      </div>

      <CustomerTable customers={customers} />
    </div>
  );
}
"use client";

import { DataTable } from "@/components/ui/data-table";
import {
  customerColumns,
  CustomerRow,
} from "./CustomerColumns";

interface CustomerTableProps {
  customers: CustomerRow[];
}

export default function CustomerTable({
  customers,
}: CustomerTableProps) {
  return (
    <div className="space-y-4">
      <DataTable
        columns={customerColumns}
        data={customers}
      />
    </div>
  );
}
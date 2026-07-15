"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface CustomerRow {
  id: string;
  customerName: string;
  companyName: string | null;
  phone: string | null;
  status: string | null;
}

export const customerColumns: ColumnDef<CustomerRow>[] = [
  {
    accessorKey: "customerName",
    header: "Customer",
  },
  {
    accessorKey: "companyName",
    header: "Company",
    cell: ({ row }) => row.original.companyName || "-",
  },
  {
    accessorKey: "phone",
    header: "Phone",
    cell: ({ row }) => row.original.phone || "-",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge
        variant={
          row.original.status === "Active"
            ? "default"
            : "secondary"
        }
      >
        {row.original.status ?? "Inactive"}
      </Badge>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: () => (
      <div className="flex gap-2">
        <Button variant="outline" size="sm">
          Edit
        </Button>

        <Button variant="destructive" size="sm">
          Delete
        </Button>
      </div>
    ),
  },
];
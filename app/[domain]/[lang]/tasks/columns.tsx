"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import Link from "next/link";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Payment = {
  Product: string;
  Total: string;
  Active: "ACTIVE" | "INACTIVE";
  INV_ITEM_ID: string;
  DESCR254_MIXED: string;
};

export const columns: ColumnDef<Payment>[] = [
  {
    accessorKey: "DESCR254_MIXED",
    header: ({ column }) => {
      return (
        <div className="text-left">
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="text-left"
          >
            Product
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      );
    },
    cell: ({ row }) => {
      const DESCR254_MIXED: string = row.getValue("DESCR254_MIXED");

      return <div className="text-left font-medium">{DESCR254_MIXED}</div>;
    },
  },
  {
    accessorKey: "INV_ITEM_ID",
    header: (column) => <div className="text-left">Inventory Item ID </div>,
    cell: ({ row }) => {
      const INV_ITEM_ID: string = row.getValue("INV_ITEM_ID");

      return <div className="text-left font-medium">{INV_ITEM_ID}dedede</div>;
    },
  },

  {
    accessorKey: "VENDOR_ID",
    header: (column) => <div className="text-left">VENDOR ID </div>,
    cell: ({ row }) => {
      const INV_ITEM_ID: string = row.getValue("VENDOR_ID");

      return <div className="text-left font-medium">{INV_ITEM_ID}</div>;
    },
  },
  {
    accessorKey: "UNIT_OF_MEASURE",
    header: (column) => <div className="text-left">Unit</div>,
    cell: ({ row }) => {
      const Unit: string = row.getValue("UNIT_OF_MEASURE");

      return <div className="text-left font-medium">{Unit}</div>;
    },
  },
  {
    accessorKey: "Active",
    header: (column) => <div className="text-left">Status</div>,
    cell: ({ row }) => {
      const Active: string = row.getValue("Active");

      return <div className="text-left font-medium">{Active}</div>;
    },
  },
  {
    accessorKey: "tags",
    header: (column) => <div className="text-left">Tags</div>,
    cell: ({ row }: any) => {
      const Tags = row.getValue("tags");

      return row.original?.tags.map((tag: any) => (
        <Badge
          key={tag + Math.random()}
          className={`mb-1 flex w-fit ${tag.background_color}`}
        >
          {tag.name}
        </Badge>
      ));
    },
    filterFn: (row: any, id: any, values: any) => {
      // return true if one element of the array values exists in the array row.getValue(id)
      let productTags = row.getValue(id).map((e: any) => e.name);
      for (let index = 0; index < productTags.length; index++) {
        if (values.includes(productTags[index])) {
          return true;
        }
      }
      return false;
      //     console.log(row)
      //     console.log(row.getValue(id))
      //     console.log(values)
      //   return values.includes(row.getValue(id));
    },
  },
  {
    header: (column) => <div className="text-left">Actions</div>,
    id: "actions",
    cell: ({ row }) => {
      const payment = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            {/* <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(payment.INV_ITEM_ID)}
            >
              Copy payment ID
            </DropdownMenuItem> */}
            <DropdownMenuSeparator />

            <DropdownMenuItem>
              <Link href={`/dashboard/products/${row.original.INV_ITEM_ID}`}>
                History and forecast
              </Link>
            </DropdownMenuItem>
            {/* <DropdownMenuItem>View payment details</DropdownMenuItem> */}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

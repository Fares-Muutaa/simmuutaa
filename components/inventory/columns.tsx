"use client";
import { ColumnDef } from "@tanstack/react-table";
import * as React from "react";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Order = {
  order_id: number;
  order_date: string;
  total_amount: string;
};

export const columns: ColumnDef<Order>[] = [
  {
    accessorKey: "product_id",
    header: () => <div className="text-left">Product Id</div>,
    cell: ({ row }) => {
      const product_id: string = row.getValue("product_id");

      return <div className="text-left font-medium">{product_id}</div>;
    },
  },
  {
    accessorKey: "Description",
    header: () => <div className="text-left">Description </div>,
    cell: ({ row }) => {
      const Description: string = row.getValue("Description");

      return <div className="text-left font-medium">{Description}</div>;
    },
  },
  {
    accessorKey: "unit_price",
    header: () => <div className="text-left">Unit price </div>,
    cell: ({ row }) => {
      const unit_price: string = row.getValue("unit_price");

      return <div className="text-left font-medium">{unit_price}</div>;
    },
  },
  {
    accessorKey: "quantity",
    header: () => <div className="text-left">Quantity </div>,
    cell: ({ row }) => {
      const quantity: string = row.getValue("quantity");

      return <div className="text-left font-medium">{quantity}</div>;
    },
  },
  {
    accessorKey: "Vendor_Id",
    header: () => <div className="text-left">Vendor Id </div>,
    cell: ({ row }) => {
      const Vendor_Id: string = row.getValue("Vendor_Id");

      return <div className="text-left font-medium">{Vendor_Id}</div>;
    },
  },
  {
    accessorKey: "total_amount",
    header: () => <div className="text-left">Total amount </div>,
    cell: ({ row }) => {
      const total_amount: number = row.getValue("total_amount");

      return <div className="text-left font-medium">{total_amount}</div>;
    },
  },
];

export const columnsODCQuickView: ColumnDef<any>[] = [
  {
    accessorKey: "product_code",
    header: () => <div className="text-left">Product Code</div>,
    cell: ({ row }) => {
      const product_code: string = row?.original.product_code;
      const site: string = row?.original.site;

      return (
        <div className="text-left font-medium">
          <p className="">{product_code}</p>
          <p className="text-xs font-bold text-gray-400">{site}</p>
        </div>
      );
    },
  },
  {
    accessorKey: "item_desc",
    header: () => <div className="text-left">Description</div>,
    cell: ({ row }: any) => {
      const item_desc: any = row.original.item_desc;

      return <div className="text-left font-medium">{item_desc}</div>;
    },
  },
  {
    accessorKey: "site",
    header: () => <div className="text-left">Site</div>,
    cell: ({ row }) => {
      const site = !isNaN(parseInt(row.original.site))
        ? parseInt(row.original.site)
        : row.original.site;
      return (
        <div className="flex">
          <div className=" w-14 flex-none text-left font-medium">{site}</div>
        </div>
      );
    },
  },
];

"use client";

import { ColumnDef } from "@tanstack/react-table";

export const columnsInventoryConsumption: ColumnDef<any>[] = [
  {
    accessorKey: "productCode",
    header: (_) => <div className="text-left">Product Code</div>,
    cell: ({ row }) => {
      const productCode: string = row.original.productCode;

      return <div className="text-left font-medium">{productCode}</div>;
    },
  },
  {
    accessorKey: "Date",
    header: (_) => <div className="text-left">Date</div>,
    cell: ({ row }: any) => {
      const date: string = row.original.Date;

      return <div className="text-left font-medium">{date}</div>;
    },
  },
  {
    accessorKey: "Consumption",
    header: (_) => <div className="text-left">Consumption</div>,
    cell: ({ row }: any) => {
      const Consumption: any = row.original.Consumption;

      return <div className="text-left font-medium">{Consumption}</div>;
    },
  },
  {
    accessorKey: "site",
    header: (_) => <div className="text-left">Site</div>,
    cell: ({ row }: any) => {
      const Site: any = row.original.site;

      return <div className="text-left font-medium">{Site}</div>;
    },
  },
];

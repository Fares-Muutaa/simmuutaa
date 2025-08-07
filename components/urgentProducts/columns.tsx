"use client";

import { ColumnDef } from "@tanstack/react-table";

export const columnsUrgentProducts: ColumnDef<any>[] = [
  {
    accessorKey: "productCode",
    header: (_) => <div className="text-left">Product id</div>,
    cell: ({ row }) => {
      const productCode: string = row.original.product_code;

      return <div className="text-left font-medium">{productCode}</div>;
    },
  },
  {
    accessorKey: "qoh",
    header: (_) => <div className="text-left">qoh</div>,
    cell: ({ row }: any) => {
      const qoh: any = row.original.qoh;

      return <div className="text-left font-medium">{qoh}</div>;
    },
  },
  {
    accessorKey: "suggested_par_level",
    header: (_) => <div className="text-left">Suggested par level</div>,
    cell: ({ row }: any) => {
      const suggested_par_level: string = row.original.suggested_par_level;

      return <div className="text-left font-medium">{suggested_par_level}</div>;
    },
  },
  {
    accessorKey: "par_level",
    header: (_) => <div className="text-left">Par level</div>,
    cell: ({ row }: any) => {
      const par_level: string = row.original.par_level;

      return <div className="text-left font-medium">{par_level}</div>;
    },
  },
  {
    accessorKey: "safety_stock",
    header: (_) => <div className="text-left">SS</div>,
    cell: ({ row }: any) => {
      const SS: string = row.original["safety_stock"];

      return <div className="text-left font-medium">{SS}</div>;
    },
  },
  {
    accessorKey: "Consumption",
    header: (_) => <div className="text-left">Consumption</div>,
    cell: ({ row }: any) => {
      const Consumption: string = row.original["Consumption"];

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

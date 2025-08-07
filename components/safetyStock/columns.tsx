"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ArrowBigDown, ArrowBigUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import React from "react";
import { getSortIcon } from "@/utils/api";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

export const ReducedSafetyStockColumns: ColumnDef<any>[] = [
  {
    accessorKey: "created",
    header: (_) => <div className="text-left">Date</div>,
    cell: ({ row }) => {
      const created: string = row?.original.created;

      return <div className="text-left font-medium">{created}</div>;
    },
  },
  {
    accessorKey: "par_level",
    header: (_) => <div className="text-left">par level</div>,
    cell: ({ row }) => {
      const par_level: any = !isNaN(parseInt(row.original.par_level))
        ? parseInt(row.original.par_level)
        : row.original.par_level;

      return <div className="text-left font-medium">{par_level}</div>;
    },
  },
  {
    accessorKey: "suggested_par_level",
    header: (_) => <div className="text-left">suggested par level</div>,
    cell: ({ row }) => {
      const suggested_par_level = !isNaN(
        parseInt(row.original.suggested_par_level),
      )
        ? parseInt(row.original.suggested_par_level)
        : row.original.suggested_par_level;

      return <div className="text-left font-medium">{suggested_par_level}</div>;
    },
  },
  {
    accessorKey: "site",
    header: (_) => <div className="text-left">Site</div>,
    cell: ({ row }) => {
      const site: string = row.original.site;

      return <div className="text-left font-medium">{site}</div>;
    },
  },
];

export const columnsSafetyStock: ColumnDef<any>[] = [
  {
    accessorKey: "product_code",
    header: (_) => <div className="text-left">Product Id</div>,
    cell: ({ row }) => {
      const product_code: string = row?.original.product_code;

      return <div className="text-left font-medium">{product_code}</div>;
    },
  },
  {
    accessorKey: "Descript",
    header: (_) => <div className="text-left">Description </div>,
    cell: ({ row }) => {
      const Descript: string =
        row.getValue("Descript") !== null
          ? row.getValue("Descript")
          : row.getValue("item_desc");

      return <div className="text-left font-medium">{Descript}</div>;
    },
  },
  {
    accessorKey: "Current",
    header: (_) => <div className="text-left">Current </div>,
    cell: ({ row }) => {
      const Current: any = !isNaN(parseInt(row.original.par_level))
        ? parseInt(row.original.par_level)
        : row.original.par_level;

      return <div className="text-left font-medium">{Current}</div>;
    },
  },
  {
    accessorKey: "Suggested",
    header: (_) => <div className="text-left">Suggested </div>,
    cell: ({ row }) => {
      const Suggested = !isNaN(parseInt(row.original.suggested_par_level))
        ? parseInt(row.original.suggested_par_level)
        : row.original.suggested_par_level;
      const Current = !isNaN(parseInt(row.original.par_level))
        ? parseInt(row.original.par_level)
        : row.original.par_level;

      return (
        <div className="flex">
          <div className=" w-14 flex-none text-left font-medium">
            {Suggested}
          </div>
          <div>
            {Current > Suggested ? (
              <ArrowBigDown fill="green" color="green"></ArrowBigDown>
            ) : (
              ""
            )}
            {Current < Suggested ? (
              <ArrowBigUp fill="red" color="red"></ArrowBigUp>
            ) : (
              ""
            )}
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "DELTA_par_cost_current",
    header: ({ column }: any) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="text-left"
        >
          <span className="block w-[80px] truncate">
            Delta (Latest Price observed)
          </span>
          {getSortIcon(column.getIsSorted())}
        </Button>
      );
    },
    cell: ({ row }) => {
      const DELTA_par_cost_current: any = !isNaN(
        parseInt(row.original.DELTA_par_cost_current),
      )
        ? parseInt(row.original.DELTA_par_cost_current)
        : row.original.DELTA_par_cost_current;

      return (
        <div className="text-left font-medium">{DELTA_par_cost_current}</div>
      );
    },
  },
  {
    accessorKey: "DELTA_par_cost_min",
    header: ({ column }: any) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="text-left"
        >
          <span className="block w-[200px] truncate">
            DELTA par cost min (Lowest Inventory Price)
          </span>
          {getSortIcon(column.getIsSorted())}
        </Button>
      );
    },
    cell: ({ row }) => {
      const DELTA_par_cost_min: any = !isNaN(
        parseInt(row.original.DELTA_par_cost_min),
      )
        ? parseInt(row.original.DELTA_par_cost_min)
        : row.original.DELTA_par_cost_min;

      return <div className="text-left font-medium">{DELTA_par_cost_min}</div>;
    },
  },
  {
    accessorKey: "DELTA_par_cost_max",
    header: ({ column }: any) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="text-left"
        >
          <span className="block w-[200px] truncate">
            DELTA par cost max (Highest Inventory Price)
          </span>
          {getSortIcon(column.getIsSorted())}
        </Button>
      );
    },
    cell: ({ row }) => {
      const DELTA_par_cost_max: any = !isNaN(
        parseInt(row.original.DELTA_par_cost_max),
      )
        ? parseInt(row.original.DELTA_par_cost_max)
        : row.original.DELTA_par_cost_max;

      return <div className="text-left font-medium">{DELTA_par_cost_max}</div>;
    },
  },
  {
    accessorKey: "DELTA_par_vchr_cost_min",
    header: ({ column }: any) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="text-left"
        >
          <span className="block w-[200px] truncate">
            DELTA par vchr cost min (Lowest Voucher Spend Price)
          </span>
          {getSortIcon(column.getIsSorted())}
        </Button>
      );
    },
    cell: ({ row }) => {
      const DELTA_par_vchr_cost_min: any = !isNaN(
        parseInt(row.original.DELTA_par_vchr_cost_min),
      )
        ? parseInt(row.original.DELTA_par_vchr_cost_min)
        : row.original.DELTA_par_vchr_cost_min;

      return (
        <div className="text-left font-medium">{DELTA_par_vchr_cost_min}</div>
      );
    },
  },
  {
    accessorKey: "DELTA_par_vchr_cost_max",
    header: ({ column }: any) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="text-left"
        >
          <span className="block w-[200px] truncate">
            DELTA par vchr cost max (Highest Voucher Spend Price)
          </span>
          {getSortIcon(column.getIsSorted())}
        </Button>
      );
    },
    cell: ({ row }) => {
      const DELTA_par_vchr_cost_max: any = !isNaN(
        parseInt(row.original.DELTA_par_vchr_cost_max),
      )
        ? parseInt(row.original.DELTA_par_vchr_cost_max)
        : row.original.DELTA_par_vchr_cost_max;

      return (
        <div className="text-left font-medium">{DELTA_par_vchr_cost_max}</div>
      );
    },
  },
  {
    accessorKey: "site",
    header: (_) => <div className="text-left">Site</div>,
    cell: ({ row }) => {
      const site: string = row.original.site;

      return <div className="text-left font-medium">{site}</div>;
    },
  },
];

export const columnsInventoryOnHand: ColumnDef<any>[] = [
  {
    accessorKey: "product_code",
    header: (_) => <div className="text-left">Product Id</div>,
    cell: ({ row }) => {
      const product_code: string = row.original.product_code;

      return <div className="text-left font-medium">{product_code}</div>;
    },
  },
  {
    accessorKey: "item_desc",
    header: (_) => <div className="text-left">Description </div>,
    cell: ({ row }) => {
      const Descript: string = row.getValue("item_desc");

      return <div className="text-left font-medium">{Descript}</div>;
    },
  },

  {
    accessorKey: "store_inventory",
    header: (_) => <div className="text-left">Store Inventory </div>,
    cell: ({ row }) => {
      const store_inventory: string = row.original.store_inventory;

      return <div className="text-left font-medium">{store_inventory}</div>;
    },
  },
  {
    accessorKey: "dc_inventory",
    header: (_) => <div className="text-left">DC Inventory </div>,
    cell: ({ row }) => {
      const dc_inventory: any = !isNaN(parseInt(row.original.dc_inventory))
        ? parseInt(row.original.dc_inventory)
        : row.original.dc_inventory;

      return <div className="text-left font-medium">{dc_inventory}</div>;
    },
  },
  {
    accessorKey: "Current_total_inventory",
    header: (_) => <div className="text-left">Current total inventory</div>,
    cell: ({ row }) => {
      const Current_total_inventory: string =
        row.original.Current_total_inventory;

      return (
        <div className="text-left font-medium">{Current_total_inventory}</div>
      );
    },
  },
];

"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

export type subhealth = {
  id: number;
  code: string;
  name: string;
  unit: string;
};
export const columnssubHealth: ColumnDef<subhealth>[] = [
  {
    accessorKey: "code",
    header: "Code",
    cell: ({ row }) => (
      <div className="flex space-x-2">
        <div>{row.getValue("code")}</div>
        <div>
          {row.getValue("code") === "5393310" ? (
            <Badge className={`mb-2 mr-2 w-fit bg-green-800 `}>Selected</Badge>
          ) : (
            ""
          )}
        </div>
      </div>
    ),
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => <div className="capitalize">{row.getValue("name")}</div>,
  },

  {
    accessorKey: "unit",
    header: "Unit",
    cell: ({ row }) => <div className="capitalize">{row.getValue("unit")}</div>,
  },
];

"use client";

import { ColumnDef } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import { format } from "date-fns";
import React from "react";
import { Badge } from "@/components/ui/badge";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

export const columns = (dictionary) => [
  {
    accessor: "workflowName",
    header: (column) => (
      <div className="text-left">{dictionary["WorkflowName"]} </div>
    ),
    cell: ({ row }) => {
      // console.log('row',row.original.type=="train")
      const workflowName: string = row.getValue("workflowName");

      return <div className="text-left font-medium">{workflowName}</div>;
    },
  },
  {
    accessor: "date",
    header: (column) => (
      <div className="text-left font-medium">{dictionary["CreationDate"]}</div>
    ),
    cell: ({ row }) => {
      const DateValue: string = row.getValue("date");
      try {
        const formattedDate = format(new Date(DateValue), "dd/MM/yyyy");
        return <div className="text-left font-medium">{formattedDate}</div>;
      } catch (error) {
        console.error("Error formatting date: ", error);
        return <div className="text-left font-medium">Invalid date</div>;
      }
    },
  },

  // {
  //   accessor: "module",
  //   header: (column) => (
  //     <div className="text-left">{dictionary["Modules"]} </div>
  //   ),
  //   cell: ({ row }) => {
  //     const moduleType: string = row.getValue("module"); // Renamed variable here
  //
  //     return <div className="text-left font-medium">{moduleType}</div>; // And here
  //   },
  // },
  {
    accessor: "description",
    header: (column) => (
      <div className="text-left">{dictionary["WorkflowDescription"]} </div>
    ),
    cell: ({ row }) => {
      const description: string = row.getValue("description");

      return <div className="text-left font-medium">{description}</div>;
    },
  },
  {
    accessor: "trigger",
    header: (column) => (
      <div className="text-left">{dictionary["WorkflowTrigger"]} </div>
    ),
    cell: ({ row }) => {
      const trigger: string = row.getValue("module");

      return (
        <div className="text-left font-medium">{dictionary[trigger]} </div>
      );
    },
  },
  {
    accessor: "status",
    header: (column) => <div className="text-left">{dictionary["Status"]}</div>,
    cell: ({ row }) => {
      const status: string = row.getValue("status");
      console.log(status);

      return <Badge variant="outline">{dictionary[status]}</Badge>;
    },
  },

  //   {
  //     accessorKey: "UNIT_OF_MEASURE",
  //     header: (column) => <div className="text-left">Unit</div>,
  //     cell: ({ row }) => {
  //       const Unit = row.getValue("UNIT_OF_MEASURE");

  //       return <div className="text-left font-medium">{Unit}</div>;
  //     },
  //   },
  //   {
  //     accessorKey: "Active",
  //     header: (column) => <div className="text-left">Status</div>,
  //     cell: ({ row }) => {
  //       const Active = row.getValue("Active");

  //       return <div className="text-left font-medium">{Active}</div>;
  //     },
  //   },
];

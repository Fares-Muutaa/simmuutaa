"use client";

import { ColumnDef } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import { format } from "date-fns";
import React from "react";

export const columns: ColumnDef<any>[] = [
  {
    accessor: "functionName",
    header: (column) => <div className="text-left">Function Name </div>,
    cell: ({ row }) => {
      // console.log('row',row.original.type=="train")
      const FunctionName: string = row.getValue("functionName");

      return <div className="text-left font-medium">{FunctionName}</div>;
    },
  },
  {
    accessor: "date",
    header: (column) => <div className="text-left font-medium">Date </div>,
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

  {
    accessor: "executionTime",
    header: (column) => <div className="text-left">Execution Time </div>,
    cell: ({ row }) => {
      const execution_time: string = row.getValue("executionTime");

      return (
        <div className="text-left font-medium">{execution_time} seconds</div>
      );
    },
  },
  {
    accessor: "numberRecords",

    header: (column) => <div className="text-left">Number Of Records </div>,
    cell: ({ row }) => {
      const number_records = parseInt(row.getValue("numberRecords"));

      return <div className="text-left font-medium">{number_records}</div>;
    },
  },
  {
    accessor: "status",
    header: (column) => <div className="text-left">Status </div>,
    cell: ({ row }) => {
      const status: string = row.getValue("status");

      return <div className="text-left font-medium">{status}</div>;
    },
  },
  {
    accessor: "errorMessage",
    header: (column) => <div className="text-left">Error Message </div>,
    cell: ({ row }) => {
      const Error_Message: string = row.getValue("errorMessage");

      return <div className="text-left font-medium">{Error_Message}</div>;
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

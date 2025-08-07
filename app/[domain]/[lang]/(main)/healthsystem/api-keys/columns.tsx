"use client";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type ApiKey = {
  id: number;
  key: string;
  subdomain: string;
  uuid: string;
  created: string; // You can use a Date type if you prefer
  expired: string;
  name: string; // You can use a Date type if you prefer
};
type ColumnDictonary = {
  Name: string;
  Key: string;
  Created: string;
  Expired: string;
};
export const columnsApiKey: ColumnDef<ApiKey>[] = [
  // {
  //     accessorKey: "order_id",
  //     header: (column) => <div className="text-left">order_id </div>,
  //     cell: ({row}) => {
  //         const order_id: string = row.getValue("order_id");
  //
  //         return <div className="text-left font-medium">{order_id}</div>;
  //     },
  // },
  // {
  //     accessorKey: "order_date",
  //     header: (column) => <div className="text-left">order_date </div>,
  //     cell: ({row}) => {
  //         const order_date: string = row.getValue("order_date");
  //
  //         return <div className="text-left font-medium">{order_date}</div>;
  //     },
  // },
  {
    accessorKey: "name",
    header: (column) => <div className="text-left">name</div>,
    cell: ({ row }) => {
      const name: string = row.getValue("name");

      return <div className="text-left font-medium">{name}</div>;
    },
  },
  {
    accessorKey: "key",
    header: (column) => <div className="text-left">key </div>,
    cell: ({ row }) => {
      const key: string = row.getValue("key");

      return <div className="text-left font-medium">{key}</div>;
    },
  },

  {
    accessorKey: "created",
    header: (column) => <div className="text-left">created </div>,
    cell: ({ row }) => {
      const created: number = row.getValue("created");
      const date = format(new Date(created), "MMMM dd, yyyy");
      return <div className="text-left font-medium">{date}</div>;
    },
  },
  {
    accessorKey: "expired",
    header: (column) => <div className="text-left">Expired </div>,
    cell: ({ row }) => {
      const expired: number = row.getValue("expired");
      const date = format(new Date(expired), "MMMM dd, yyyy");

      return <div className="text-left font-medium">{date}</div>;
    },
  },
];

export const columnsApi = (
  dictonaryColumn: ColumnDictonary,
  locale: string,
) => {
  console.log("locale", locale);

  const columnsApi: ColumnDef<ApiKey>[] = [
    // {
    //     accessorKey: "order_id",
    //     header: (column) => <div className="text-left">order_id </div>,
    //     cell: ({row}) => {
    //         const order_id: string = row.getValue("order_id");
    //
    //         return <div className="text-left font-medium">{order_id}</div>;
    //     },
    // },
    // {
    //     accessorKey: "order_date",
    //     header: (column) => <div className="text-left">order_date </div>,
    //     cell: ({row}) => {
    //         const order_date: string = row.getValue("order_date");
    //
    //         return <div className="text-left font-medium">{order_date}</div>;
    //     },
    // },
    {
      accessorKey: "name",
      header: (column) => (
        <div className="text-left">{dictonaryColumn.Name}</div>
      ),
      cell: ({ row }) => {
        const name: string = row.getValue("name");

        return <div className="text-left font-medium">{name}</div>;
      },
    },
    {
      accessorKey: "key",
      header: (column) => (
        <div className="text-left">{dictonaryColumn.Key} </div>
      ),
      cell: ({ row }) => {
        const key: string = row.getValue("key");

        return <div className="text-left font-medium">{key}</div>;
      },
    },

    {
      accessorKey: "created",
      header: (column) => (
        <div className="text-left">{dictonaryColumn.Created} </div>
      ),
      cell: ({ row }) => {
        const created: number = row.getValue("created");
        const date = format(new Date(created), "MMMM dd, yyyy");
        return <div className="text-left font-medium">{date}</div>;
      },
    },
    {
      accessorKey: "expired",
      header: (column) => (
        <div className="text-left">{dictonaryColumn.Expired} </div>
      ),
      cell: ({ row }) => {
        const expired: number = row.getValue("expired");
        const date = format(new Date(expired), "MMMM dd, yyyy");

        return <div className="text-left font-medium">{date}</div>;
      },
    },
  ];

  return columnsApi;
};

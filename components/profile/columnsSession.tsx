"use client";

import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Session = {
  id: string;
  active: boolean;
  expires_at: string;
  authenticated_at: string;
};

export const columnsSession: ColumnDef<Session>[] = [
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
    accessorKey: "id",
    header: (column) => <div className="text-left">id</div>,
    cell: ({ row }) => {
      const id: string = row.getValue("id");

      return <div className="text-left font-medium">{id}</div>;
    },
  },
  {
    accessorKey: "active",
    header: (column) => <div className="text-left">active </div>,
    cell: ({ row }) => {
      const active: boolean = row.getValue("active");
      const activeAsString1: string = active.toString();

      return <div className="text-left font-medium">{activeAsString1}</div>;
    },
  },
  {
    accessorKey: "expires_at",
    header: (column) => <div className="text-left">expires_at </div>,
    cell: ({ row }) => {
      const expires_at: string = row.getValue("expires_at");

      const date = format(new Date(expires_at), "MMMM dd, yyyy");

      return <div className="text-left font-medium">{date}</div>;
    },
  },
  {
    accessorKey: "authenticated_at",
    header: (column) => <div className="text-left">authenticated_at </div>,
    cell: ({ row }) => {
      const authenticated_at: string = row.getValue("authenticated_at");

      const date = format(new Date(authenticated_at), "MMMM dd, yyyy");

      return <div className="text-left font-medium">{date}</div>;
    },
  },

  // {
  //     accessorKey: "UNIT_OF_MEASURE",
  //     header: (column) => <div className="text-left">Unit</div>,
  //     cell: ({row}) => {
  //         const Unit: string = row.getValue("UNIT_OF_MEASURE");

  //         return <div className="text-left font-medium">{Unit}</div>;
  //     },
  // },
  // {
  //     accessorKey: "Active",
  //     header: (column) => <div className="text-left">Status</div>,
  //     cell: ({row}) => {
  //         const Active: string = row.getValue("Active");

  //         return <div className="text-left font-medium">{Active}</div>;
  //     },
  // },

  // {
  //     header: (column) => <div className="text-left">Actions</div>,
  //     id: "actions",
  //     cell: ({row}) => {
  //         const payment = row.original;
  //
  //         return (
  //             <DropdownMenu>
  //                 <DropdownMenuTrigger asChild>
  //                     <Button variant="ghost" className="h-8 w-8 p-0">
  //                         <span className="sr-only">Open menu</span>
  //                         <MoreHorizontal className="h-4 w-4"/>
  //                     </Button>
  //                 </DropdownMenuTrigger>
  //                 <DropdownMenuContent align="end">
  //                     <DropdownMenuLabel>Actions</DropdownMenuLabel>
  //                     {/* <DropdownMenuItem
  //           onClick={() => navigator.clipboard.writeText(payment.INV_ITEM_ID)}
  //         >
  //           Copy payment ID
  //         </DropdownMenuItem> */}
  //                     <DropdownMenuSeparator/>
  //
  //                     <DropdownMenuItem>
  //                         {/* <Link href={`/dashboard/products/${row.original.INV_ITEM_ID}`}>
  //                             History and forecast
  //                         </Link> */}
  //                     </DropdownMenuItem>
  //                     {/* <DropdownMenuItem>View payment details</DropdownMenuItem> */}
  //                 </DropdownMenuContent>
  //             </DropdownMenu>
  //         );
  //     },
  // },
];

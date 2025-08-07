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
export type Replenishment = {
  projected_on_hand: string;
  net_requirements: string;
  ending_inventory: string;
  missing_quantity_to_ss: string;
  planned_receipts: string;
  required_quantity: string;
  suggested_order_quantity: string;
  required_order_quantity: string;
  planned_forecast: string;
  mse: string;
  actual_mean_square_difference: string;
};
export const ColumnsReplenishment = (ReplenishmentDictonary: Replenishment) => {
  const columns: ColumnDef<Replenishment>[] = [
    {
      accessorKey: "projected_on_hand",
      header: (column) => (
        <div className="text-left">
          {ReplenishmentDictonary.projected_on_hand}
        </div>
      ),
      cell: ({ row }) => {
        const projected_on_hand: string = row.getValue("projected_on_hand");

        return <div className="text-left font-medium">{projected_on_hand}</div>;
      },
    },
    {
      accessorKey: "net_requirements",
      header: (column) => (
        <div className="text-left">
          {ReplenishmentDictonary.net_requirements}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const net_requirements: string = row.getValue("net_requirements");

        return <div className="text-left font-medium">{net_requirements}</div>;
      },
    },

    {
      accessorKey: "ending_inventory",
      header: (column) => (
        <div className="text-left">
          {ReplenishmentDictonary.ending_inventory}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const ending_inventory: string = row.getValue("ending_inventory");

        return <div className="text-left font-medium">{ending_inventory}</div>;
      },
    },
    {
      accessorKey: "missing_quantity_to_ss",
      header: (column) => (
        <div className="text-left">
          {ReplenishmentDictonary.missing_quantity_to_ss}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const missing_quantity_to_ss: string = row.getValue(
          "missing_quantity_to_ss",
        );

        return (
          <div className="text-left font-medium">{missing_quantity_to_ss}</div>
        );
      },
    },
    {
      accessorKey: "planned_receipts",
      header: (column) => (
        <div className="text-left">
          {ReplenishmentDictonary.planned_receipts}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const planned_receipts: string = row.getValue("planned_receipts");

        return <div className="text-left font-medium">{planned_receipts}</div>;
      },
    },
    {
      accessorKey: "required_quantity",
      header: (column) => (
        <div className="text-left">
          {ReplenishmentDictonary.required_quantity}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const required_quantity: string = row.getValue("required_quantity");

        return <div className="text-left font-medium">{required_quantity}</div>;
      },
    },
    {
      accessorKey: "suggested_order_quantity",
      header: (column) => (
        <div className="text-left">
          {ReplenishmentDictonary.suggested_order_quantity}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const suggested_order_quantity: string = row.getValue(
          "suggested_order_quantity",
        );

        return (
          <div className="text-left font-medium">
            {suggested_order_quantity}
          </div>
        );
      },
    },
    {
      accessorKey: "required_order_quantity",
      header: (column) => (
        <div className="text-left">
          {ReplenishmentDictonary.required_order_quantity}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const required_order_quantity: string = row.getValue(
          "required_order_quantity",
        );

        return (
          <div className="text-left font-medium">{required_order_quantity}</div>
        );
      },
    },
    {
      accessorKey: "planned_forecast",
      header: (column) => (
        <div className="text-left">
          {ReplenishmentDictonary.planned_forecast}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const planned_forecast: string = row.getValue("planned_forecast");

        return <div className="text-left font-medium">{planned_forecast}</div>;
      },
    },
    {
      accessorKey: "mse",
      header: (column) => (
        <div className="text-left">{ReplenishmentDictonary.mse} </div>
      ),
      cell: ({ row }) => {
        const mse: string = row.getValue("mse");

        return <div className="text-left font-medium">{mse}</div>;
      },
    },
    {
      accessorKey: "actual_mean_square_difference",
      header: (column) => (
        <div className="text-left">
          {ReplenishmentDictonary.actual_mean_square_difference}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const actual_mean_square_difference: string = row.getValue(
          "actual_mean_square_difference",
        );

        return (
          <div className="text-left font-medium">
            {actual_mean_square_difference}
          </div>
        );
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
                {/* <Link href={`/dashboard/products/${row.original.INV_ITEM_ID}`}>
                                    History and forecast
                                </Link> */}
              </DropdownMenuItem>
              {/* <DropdownMenuItem>View payment details</DropdownMenuItem> */}
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
  return columns;
};
// export const columns: ColumnDef<Inventory>[] = [
//     {
//         accessorKey: "order_id",
//         header: (column) => <div className="text-left">order_id </div>,
//         cell: ({row}) => {
//             const order_id: string = row.getValue("order_id");

//             return <div className="text-left font-medium">{order_id}</div>;
//         },
//     },
//     {
//         accessorKey: "order_date",
//         header: (column) => <div className="text-left">order_date </div>,
//         cell: ({row}) => {
//             const order_date: string = row.getValue("order_date");

//             return <div className="text-left font-medium">{order_date}</div>;
//         },
//     },

//     {
//         accessorKey: "product_id",
//         header: (column) => <div className="text-left">product_id </div>,
//         cell: ({row}) => {
//             const product_id: string = row.getValue("product_id");

//             return <div className="text-left font-medium">{product_id}</div>;
//         },
//     },
//     {
//         accessorKey: "Description",
//         header: (column) => <div className="text-left">Description </div>,
//         cell: ({row}) => {
//             const Description: string = row.getValue("Description");

//             return <div className="text-left font-medium">{Description}</div>;
//         },
//     },
//     {
//         accessorKey: "unit_price",
//         header: (column) => <div className="text-left">unit_price </div>,
//         cell: ({row}) => {
//             const unit_price: string = row.getValue("unit_price");

//             return <div className="text-left font-medium">{unit_price}</div>;
//         },
//     },
//     {
//         accessorKey: "quantity",
//         header: (column) => <div className="text-left">quantity </div>,
//         cell: ({row}) => {
//             const quantity: string = row.getValue("quantity");

//             return <div className="text-left font-medium">{quantity}</div>;
//         },
//     },
//     {
//         accessorKey: "Vendor_Id",
//         header: (column) => <div className="text-left">Vendor_Id </div>,
//         cell: ({row}) => {
//             const Vendor_Id: string = row.getValue("Vendor_Id");

//             return <div className="text-left font-medium">{Vendor_Id}</div>;
//         },
//     },
//     {
//         accessorKey: "total_amount",
//         header: (column) => <div className="text-left">total_amount </div>,
//         cell: ({row}) => {
//             const total_amount: number = row.getValue("total_amount");

//             return <div className="text-left font-medium">{total_amount}</div>;
//         },
//     },
//     // {
//     //     accessorKey: "UNIT_OF_MEASURE",
//     //     header: (column) => <div className="text-left">Unit</div>,
//     //     cell: ({row}) => {
//     //         const Unit: string = row.getValue("UNIT_OF_MEASURE");

//     //         return <div className="text-left font-medium">{Unit}</div>;
//     //     },
//     // },
//     // {
//     //     accessorKey: "Active",
//     //     header: (column) => <div className="text-left">Status</div>,
//     //     cell: ({row}) => {
//     //         const Active: string = row.getValue("Active");

//     //         return <div className="text-left font-medium">{Active}</div>;
//     //     },
//     // },

//     {
//         header: (column) => <div className="text-left">Actions</div>,
//         id: "actions",
//         cell: ({row}) => {
//             const payment = row.original;

//             return (
//                 <DropdownMenu>
//                     <DropdownMenuTrigger asChild>
//                         <Button variant="ghost" className="h-8 w-8 p-0">
//                             <span className="sr-only">Open menu</span>
//                             <MoreHorizontal className="h-4 w-4"/>
//                         </Button>
//                     </DropdownMenuTrigger>
//                     <DropdownMenuContent align="end">
//                         <DropdownMenuLabel>Actions</DropdownMenuLabel>
//                         {/* <DropdownMenuItem
//               onClick={() => navigator.clipboard.writeText(payment.INV_ITEM_ID)}
//             >
//               Copy payment ID
//             </DropdownMenuItem> */}
//                         <DropdownMenuSeparator/>

//                         <DropdownMenuItem>
//                             {/* <Link href={`/dashboard/products/${row.original.INV_ITEM_ID}`}>
//                                 History and forecast
//                             </Link> */}
//                         </DropdownMenuItem>
//                         {/* <DropdownMenuItem>View payment details</DropdownMenuItem> */}
//                     </DropdownMenuContent>
//                 </DropdownMenu>
//             );
//         },
//     },
// ];

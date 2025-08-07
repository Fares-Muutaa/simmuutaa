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
export type Inventory = {
  product_code: string;
  average_lead_time: string;
  average_consumption: string;
  current_total_inventory: string;
  dc_inventory: string;
  store_inventory: string;
  t_minus_7: string;
  t_plus_7: string;
  t_minus_30: string;
  t_plus_30: string;
  actual_demand: string;
  quantity_to_order_next_30_days: string;
  quantity_to_receive_next_30_days: string;
  dioh: string;
  user_defined_safety_stock: string;
  user_sent_safety_stock: string;
  par_level: string;
  suggested_par_level: string;
};
export const ColumnsIventory = (InventoryDictonary: Inventory) => {
  const columns: ColumnDef<Inventory>[] = [
    {
      accessorKey: "average_lead_time",
      header: (column) => (
        <div className="text-left">{InventoryDictonary.average_lead_time}</div>
      ),
      cell: ({ row }) => {
        const average_lead_time: string = row.getValue("average_lead_time");

        return <div className="text-left font-medium">{average_lead_time}</div>;
      },
    },
    {
      accessorKey: "average_consumption",
      header: (column) => (
        <div className="text-left">
          {InventoryDictonary.average_consumption}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const average_consumption: string = row.getValue("average_consumption");

        return (
          <div className="text-left font-medium">{average_consumption}</div>
        );
      },
    },

    {
      accessorKey: "current_total_inventory",
      header: (column) => (
        <div className="text-left">
          {InventoryDictonary.current_total_inventory}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const current_total_inventory: string = row.getValue(
          "current_total_inventory",
        );

        return (
          <div className="text-left font-medium">{current_total_inventory}</div>
        );
      },
    },
    {
      accessorKey: "dc_inventory",
      header: (column) => (
        <div className="text-left">{InventoryDictonary.dc_inventory} </div>
      ),
      cell: ({ row }) => {
        const dc_inventory: string = row.getValue("dc_inventory");

        return <div className="text-left font-medium">{dc_inventory}</div>;
      },
    },
    {
      accessorKey: "store_inventory",
      header: (column) => (
        <div className="text-left">{InventoryDictonary.store_inventory} </div>
      ),
      cell: ({ row }) => {
        const store_inventory: string = row.getValue("store_inventory");

        return <div className="text-left font-medium">{store_inventory}</div>;
      },
    },
    {
      accessorKey: "t_minus_7",
      header: (column) => (
        <div className="text-left">{InventoryDictonary.t_minus_7} </div>
      ),
      cell: ({ row }) => {
        const t_minus_7: string = row.getValue("t_minus_7");

        return <div className="text-left font-medium">{t_minus_7}</div>;
      },
    },
    {
      accessorKey: "t_plus_7",
      header: (column) => (
        <div className="text-left">{InventoryDictonary.t_plus_7} </div>
      ),
      cell: ({ row }) => {
        const t_plus_7: string = row.getValue("t_plus_7");

        return <div className="text-left font-medium">{t_plus_7}</div>;
      },
    },
    {
      accessorKey: "t_minus_30",
      header: (column) => (
        <div className="text-left">{InventoryDictonary.t_minus_30} </div>
      ),
      cell: ({ row }) => {
        const t_minus_30: string = row.getValue("t_minus_30");

        return <div className="text-left font-medium">{t_minus_30}</div>;
      },
    },
    {
      accessorKey: "t_plus_30",
      header: (column) => (
        <div className="text-left">{InventoryDictonary.t_plus_30} </div>
      ),
      cell: ({ row }) => {
        const t_plus_30: string = row.getValue("t_minus_30");

        return <div className="text-left font-medium">{t_plus_30}</div>;
      },
    },
    {
      accessorKey: "actual_demand",
      header: (column) => (
        <div className="text-left">{InventoryDictonary.actual_demand} </div>
      ),
      cell: ({ row }) => {
        const actual_demand: string = row.getValue("actual_demand");

        return <div className="text-left font-medium">{actual_demand}</div>;
      },
    },
    {
      accessorKey: "quantity_to_order_next_30_days",
      header: (column) => (
        <div className="text-left">
          {InventoryDictonary.quantity_to_order_next_30_days}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const quantity_to_order_next_30_days: string = row.getValue(
          "quantity_to_order_next_30_days",
        );

        return (
          <div className="text-left font-medium">
            {quantity_to_order_next_30_days}
          </div>
        );
      },
    },
    {
      accessorKey: "quantity_to_receive_next_30_days",
      header: (quantity_to_order_next_30_days) => (
        <div className="text-left">
          {InventoryDictonary.quantity_to_receive_next_30_days}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const quantity_to_receive_next_30_days: string = row.getValue(
          "quantity_to_receive_next_30_days",
        );

        return (
          <div className="text-left font-medium">
            {quantity_to_receive_next_30_days}
          </div>
        );
      },
    },
    {
      accessorKey: "dioh",
      header: (quantity_to_order_next_30_days) => (
        <div className="text-left">{InventoryDictonary.dioh} </div>
      ),
      cell: ({ row }) => {
        const dioh: string = row.getValue("dioh");

        return <div className="text-left font-medium">{dioh}</div>;
      },
    },
    {
      accessorKey: "user_defined_safety_stock",
      header: (quantity_to_order_next_30_days) => (
        <div className="text-left">
          {InventoryDictonary.user_defined_safety_stock}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const user_defined_safety_stock: string = row.getValue(
          "user_defined_safety_stock",
        );

        return (
          <div className="text-left font-medium">
            {user_defined_safety_stock}
          </div>
        );
      },
    },
    {
      accessorKey: "user_sent_safety_stock",
      header: (quantity_to_order_next_30_days) => (
        <div className="text-left">
          {InventoryDictonary.user_sent_safety_stock}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const user_sent_safety_stock: string = row.getValue(
          "user_sent_safety_stock",
        );

        return (
          <div className="text-left font-medium">{user_sent_safety_stock}</div>
        );
      },
    },
    {
      accessorKey: "par_level",
      header: (column) => (
        <div className="text-left">{InventoryDictonary.par_level} </div>
      ),
      cell: ({ row }) => {
        const par_level: string = row.getValue("par_level");

        return <div className="text-left font-medium">{par_level}</div>;
      },
    },
    {
      accessorKey: "suggested_par_level",
      header: (column) => (
        <div className="text-left">
          {InventoryDictonary.suggested_par_level}{" "}
        </div>
      ),
      cell: ({ row }) => {
        const suggested_par_level: string = row.getValue("suggested_par_level");

        return (
          <div className="text-left font-medium">{suggested_par_level}</div>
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

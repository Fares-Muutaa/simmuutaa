"use client";

import { ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Preference = {
  PhysicianProtocolId: number;
  Price: string;
  Localisation: string;
  ProductDescAppro: string;
  ProductDescBloc: string;
  Productfamily: string;
  Section: string;
  StorageUnit: string;
  Unit: string;
  ProductCode: string;
};
export type Surgery = {
  id: number;
  name: string;
};
export type SurgerySchedule = {
  AppointmentOrigin: string;
  date: Date;
  AppointmentType: string;
  PatientAge: number;
  PatientSexe: string;
  Procedure: string;
  ReasonRequest: string;
  Surgeon: string;
  AppointmentId: number;
};

export type Physician = {
  id: number;
  name: string;
};
export type PhysicianProtocol = {
  id: number;
  name: string;
  surgeryId: number;
  physicianId: number;
  Description: string;
};
export const columns: ColumnDef<Preference>[] = [
  {
    accessorKey: "PhysicianProtocolId",
    header: (column) => <div className="text-left">PhysicianProtocolId </div>,
    cell: ({ row }) => {
      const PhysicianProtocolId: string = row.getValue("PhysicianProtocolId");

      return (
        <div className="text-left  font-medium">{PhysicianProtocolId}</div>
      );
    },
  },

  {
    accessorKey: "Price",
    header: (column) => <div className="text-left">Price</div>,
    cell: ({ row }) => {
      const Price: number = row.getValue("Price");

      return <div className="text-left font-medium">{Price}</div>;
    },
  },
  {
    accessorKey: "Localisation",
    header: (column) => <div className="text-left">Localisation </div>,
    cell: ({ row }) => {
      const Localisation: string = row.getValue("Localisation");

      return <div className="text-left font-medium">{Localisation}</div>;
    },
  },
  {
    accessorKey: "ProductDescAppro",
    header: (column) => <div className="text-left">ProductDescAppro </div>,
    cell: ({ row }) => {
      const ProductDescAppro: string = row.getValue("ProductDescAppro");

      return (
        <div className="w-[200px] text-left  font-medium">
          {ProductDescAppro}
        </div>
      );
    },
  },
  {
    accessorKey: "ProductDescBloc",
    header: (column) => <div className="text-left">ProductDescBloc </div>,
    cell: ({ row }) => {
      const ProductDescBloc: string = row.getValue("ProductDescBloc");

      return (
        <div className="w-[200px] text-left font-medium">{ProductDescBloc}</div>
      );
    },
  },
  {
    accessorKey: "Productfamily",
    header: (column) => <div className="text-left"> Productfamily </div>,
    cell: ({ row }) => {
      const Productfamily: string = row.getValue("Productfamily");

      return <div className="text-left font-medium">{Productfamily}</div>;
    },
  },
  {
    accessorKey: "Section",
    header: (column) => <div className="text-left">Section </div>,
    cell: ({ row }) => {
      const Section: number = row.getValue("Section");

      return <div className="text-left font-medium">{Section}</div>;
    },
  },
  {
    accessorKey: "StorageUnit",
    header: (column) => <div className="text-left">StorageUnit </div>,
    cell: ({ row }) => {
      const StorageUnit: number = row.getValue("StorageUnit");

      return <div className="text-left font-medium">{StorageUnit}</div>;
    },
  },
  {
    accessorKey: "Unit",
    header: (column) => <div className="text-left">Unit </div>,
    cell: ({ row }) => {
      const Unit: number = row.getValue("Unit");

      return <div className="text-left font-medium">{Unit}</div>;
    },
  },
  {
    accessorKey: "ProductCode",
    header: (column) => <div className="text-left">ProductCode</div>,
    cell: ({ row }) => {
      const ProductCode: string = row.getValue("ProductCode");

      return <div className="text-left font-medium">{ProductCode}</div>;
    },
  },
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
export const columnsSurgery: ColumnDef<Surgery>[] = [
  {
    accessorKey: "id",
    header: (column) => <div className="text-left">id </div>,
    cell: ({ row }) => {
      const id: string = row.getValue("id");

      return <div className="text-left font-medium">{id}</div>;
    },
  },

  {
    accessorKey: "name",
    header: (column) => <div className="text-left">name</div>,
    cell: ({ row }) => {
      const name: number = row.getValue("name");

      return <div className="text-left font-medium">{name}</div>;
    },
  },
];
export const columnsSurgerySchedule: ColumnDef<SurgerySchedule>[] = [
  {
    accessorKey: "AppointmentId",
    header: (column) => <div className="text-left">Appointment Id </div>,
    cell: ({ row }) => {
      const AppointmentId: string = row.getValue("AppointmentId");

      return <div className="text-left font-medium">{AppointmentId}</div>;
    },
  },

  {
    accessorKey: "date",
    header: (column) => <div className="text-left">Appointment Date</div>,
    cell: ({ row }) => {
      const date: number = row.getValue("date");

      return <div className="text-left font-medium">{date}</div>;
    },
  },
  {
    accessorKey: "PatientAge",
    header: (column) => <div className="text-left">Patient Age </div>,
    cell: ({ row }) => {
      const PatientAge: string = row.getValue("PatientAge");

      return <div className="text-left font-medium">{PatientAge}</div>;
    },
  },
  {
    accessorKey: "PatientSexe",
    header: (column) => <div className="text-left">Patient Sexe </div>,
    cell: ({ row }) => {
      const PatientSexe: string = row.getValue("PatientSexe");

      return <div className="text-left font-medium">{PatientSexe}</div>;
    },
  },
  {
    accessorKey: "ReasonRequest",
    header: (column) => <div className="text-left">Reason Request </div>,
    cell: ({ row }) => {
      const ReasonRequest: string = row.getValue("ReasonRequest");

      return <div className="text-left font-medium">{ReasonRequest}</div>;
    },
  },
  {
    accessorKey: "AppointmentOrigin",
    header: (column) => <div className="text-left"> Appointment Origin </div>,
    cell: ({ row }) => {
      const AppointmentOrigin: string = row.getValue("AppointmentOrigin");

      return <div className="text-left font-medium">{AppointmentOrigin}</div>;
    },
  },
  {
    accessorKey: "Surgery",
    header: (column) => <div className="text-left">Surgery </div>,
    cell: ({ row }) => {
      const Surgery: number = row.getValue("Surgery");

      return <div className="text-left font-medium">{Surgery}</div>;
    },
  },
  {
    accessorKey: "AppointmentType",
    header: (column) => <div className="text-left">Appointment Type </div>,
    cell: ({ row }) => {
      const AppointmentType: number = row.getValue("AppointmentType");

      return <div className="text-left font-medium">{AppointmentType}</div>;
    },
  },
  {
    accessorKey: "Surgeon",
    header: (column) => <div className="text-left">Surgeon </div>,
    cell: ({ row }) => {
      const Surgeon: number = row.getValue("Surgeon");

      return <div className="text-left font-medium">{Surgeon}</div>;
    },
  },
];
export const columnsPhysician: ColumnDef<Physician>[] = [
  {
    accessorKey: "id",
    header: (column) => <div className="text-left">id </div>,
    cell: ({ row }) => {
      const id: string = row.getValue("id");

      return <div className="text-left font-medium">{id}</div>;
    },
  },

  {
    accessorKey: "name",
    header: (column) => <div className="text-left">name</div>,
    cell: ({ row }) => {
      const name: number = row.getValue("name");

      return <div className="text-left font-medium">{name}</div>;
    },
  },
];
export const columnsPhysicianProtocol: ColumnDef<PhysicianProtocol>[] = [
  {
    accessorKey: "id",
    header: (column) => <div className="text-left"> Id </div>,
    cell: ({ row }) => {
      const id: string = row.getValue("id");

      return <div className="text-left font-medium">{id}</div>;
    },
  },

  {
    accessorKey: "name",
    header: (column) => <div className="text-left">name</div>,
    cell: ({ row }) => {
      const name: number = row.getValue("name");

      return <div className="text-left font-medium">{name}</div>;
    },
  },
  {
    accessorKey: "surgeryId",
    header: (column) => <div className="text-left"> surgery Id </div>,
    cell: ({ row }) => {
      const surgeryId: string = row.getValue("surgeryId");

      return <div className="text-left font-medium">{surgeryId}</div>;
    },
  },
  {
    accessorKey: "physicianId",
    header: (column) => <div className="text-left">physician Id </div>,
    cell: ({ row }) => {
      const physicianId: string = row.getValue("physicianId");

      return <div className="text-left font-medium">{physicianId}</div>;
    },
  },
  {
    accessorKey: "Description",
    header: (column) => <div className="text-left">Description </div>,
    cell: ({ row }) => {
      const Description: string = row.getValue("Description");

      return <div className="text-left font-medium">{Description}</div>;
    },
  },
];

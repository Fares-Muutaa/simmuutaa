"use client";
import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { UserOperations } from "./UserOperations";

interface UserItemProps {
  dictionary: {
    Edit: string;
    Deactivate: string;
    Delete: string;
    ConFirmDelete: string;
    ActionUndone: string;
    Cancel: string;
    ConFirmDeactivate: string;
    EditTitle: string;
    SomethingWentWrong: string;
  };
  handleDelete: any;
  handleEditSubmit: any;
  sessionId: string;
  userId: string;
}

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
type Session = {
  id: string;
  active: boolean;
  expires_at: string;
  authenticated_at: string;
  // ... other session properties
};

type User = {
  oryID: string;
  email: string;
  state: string;
  firstName: string;
  lastName: string;
  role: string;
  sessions: Session;
};
export const columnsUser: ColumnDef<User>[] = [
  {
    accessorKey: "email",
    header: () => <div className="text-left">email</div>,
    cell: ({ row }) => {
      const email: string = row.getValue("email");

      return <div className="text-left font-medium">{email}</div>;
    },
  },
  {
    accessorKey: "firstName",
    header: () => <div className="text-left">firstName </div>,
    cell: ({ row }) => {
      const firstName: string = row.getValue("firstName");

      return <div className="text-left font-medium">{firstName}</div>;
    },
  },
  {
    accessorKey: "lastName",
    header: () => <div className="text-left">last Name </div>,
    cell: ({ row }) => {
      const lastName: string = row.getValue("lastName");

      return <div className="text-left font-medium">{lastName}</div>;
    },
  },
  {
    accessorKey: "role",
    header: () => <div className="text-left">Tags </div>,
    cell: ({ row }) => {
      const role: string = row.getValue("role");
      const IsAdmin =
        role === "admin" ? (
          <Badge className={`ml-4 w-fit bg-green-500`}> {role} </Badge>
        ) : (
          ""
        );
      const state: string = row.original.state;
      const IsActive =
        state === "inactive" ? (
          <Badge className={`ml-4 w-fit bg-red-600`}> disabled </Badge>
        ) : (
          ""
        );

      return (
        <div className="text-left font-medium">
          {IsAdmin} {IsActive}
        </div>
      );
    },
  },
  {
    accessorKey: "session",
    header: () => <div className="text-left">session </div>,
    cell: ({ row }) => {
      const Session: string = row.original.sessions.authenticated_at;

      const lastsession = Session
        ? format(new Date(Session), "MMMM dd, yyyy HH:mm")
        : "";
      return <div className="text-left font-medium">{lastsession}</div>;
    },
  },
];
export const UserColumns = ({
  dictionary,
  handleDelete,
  handleEditSubmit,
  sessionId,
  userId,
}: UserItemProps) => {
  const columns: ColumnDef<User>[] = [
    {
      accessorKey: "email",
      header: () => <div className="text-left">Email</div>,
      cell: ({ row }) => {
        const email: string = row.getValue("email");

        return <div className="text-left font-medium">{email}</div>;
      },
    },
    {
      accessorKey: "firstName",
      header: () => <div className="text-left"> Name </div>,
      cell: ({ row }) => {
        const firstName: string = row.getValue("firstName");
        const lastname: string = row.original.lastName;

        return (
          <div className="text-left font-medium">
            {firstName} {lastname}
          </div>
        );
      },
    },

    {
      accessorKey: "role",
      header: () => <div className="text-left">Tags </div>,
      cell: ({ row }) => {
        const role: string = row.getValue("role");
        const IsAdmin =
          role === "admin" ? (
            <Badge className={`ml-4 w-fit bg-green-500`}> {role} </Badge>
          ) : (
            ""
          );
        const state: string = row.original.state;
        const IsActive =
          state === "inactive" ? (
            <Badge className={`ml-4 w-fit bg-red-600`}> disabled </Badge>
          ) : (
            ""
          );
        return (
          <div className="text-left font-medium">
            {IsAdmin} {IsActive}
          </div>
        );
      },
    },
    {
      accessorKey: "session",
      header: () => <div className="text-left">Last session </div>,
      cell: ({ row }) => {
        const Session: string = row.original.sessions.authenticated_at;

        const lastsession = Session
          ? format(new Date(Session), "MMMM dd, yyyy HH:mm")
          : "";
        return <div className="text-left font-medium">{lastsession}</div>;
      },
    },
    {
      accessorKey: "Actions",
      header: () => <div className="text-left">Actions </div>,
      cell: ({ row }) => {
        return (
          <UserOperations
            userId={userId}
            sessionId={sessionId}
            handleEdit={handleEditSubmit}
            onDelete={handleDelete}
            dictionary={dictionary}
            User={row.original}
          />
        );
      },
    },
  ];
  return columns;
};

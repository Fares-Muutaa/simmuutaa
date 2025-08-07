"use client";

import { useEffect, useState } from "react";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import DialogUser from "@/components/ui/users/addUser";

import { DataTableUser, SkeletonTable } from "@/components/ui/users/DataTable";
import { UserColumns } from "@/components/ui/users/ColumnUser";
import { Button, Input } from "ui";
import Loader from "@/components/ui/loader";
import { SearchIcon, X } from "lucide-react";
import { useDebouncedCallback } from "use-debounce";
import { Configuration, FrontendApi } from "@ory/client";
import { edgeConfig } from "@ory/integrations/next";

const ory = new FrontendApi(new Configuration(edgeConfig));

import axios from "axios";
import { set } from "date-fns";
async function getUsercount(sessionId: string, userId: string) {
  try {
    const res = await axios.get(
      process.env.NEXT_PUBLIC_API_URL + `/users/count`,
      {
        headers: {
          "Content-Type": "application/json",
          identity: sessionId,
          userid: userId,
        },
      },
    );

    // Assuming you want to do something with the response data
    return res.data;
  } catch (error) {
    // Error handling
    if (axios.isAxiosError(error) && error.response) {
      // Check if the error is a 401 Unauthorized
      if (error.response.status === 401) {
        // Handle 401 Unauthorized error
        console.error("Unauthorized access. Please login again.");
        // Optionally, you can redirect the user to a login page or display a message
        // For example: window.location.href = '/login';
        // Or set some state to display a message in your UI
        throw new Error("Unauthorized access");
      } else {
        // Handle other errors
        throw new Error("Failed to fetch user data");
      }
    } else {
      // Handle non-Axios errors
      console.error("An unexpected error occurred", error);
    }
    throw error; // Re-throw the error if needed
  }
}
async function getUserDataPaginate(
  page: number,
  sessionId: string,
  userId: string,
  searchName?: string,
) {
  try {
    const res = await axios.get(
      process.env.NEXT_PUBLIC_API_URL +
        `/users/identities?page=${page - 1}&perPage=8&searchName=${searchName}`,
      {
        headers: {
          "Content-Type": "application/json",
          identity: sessionId,
          userid: userId,
        },
      },
    );

    // Assuming you want to do something with the response data
    return res.data;
  } catch (error) {
    // Error handling
    if (axios.isAxiosError(error) && error.response) {
      // Check if the error is a 401 Unauthorized
      if (error.response.status === 401) {
        // Handle 401 Unauthorized error
        console.error("Unauthorized access. Please login again.");
        // Optionally, you can redirect the user to a login page or display a message
        // For example: window.location.href = '/login';
        // Or set some state to display a message in your UI
        throw new Error("Unauthorized access");
      } else {
        // Handle other errors
        throw new Error("Failed to fetch user data");
      }
    } else {
      // Handle non-Axios errors
      console.error("An unexpected error occurred", error);
    }
    throw error; // Re-throw the error if needed
  }
}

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
  dictonaryAddUser: {
    AddUser: string;
    email: string;
    firstName: string;
    lastName: string;
    password: string;
    confirmPassword: string;
    Roles: string;
    Savechanges: string;
  };
  dictonaryTable: {
    Page: string;
    Forecast: string;
    Rowsperpage: string;
    of: string;
    View: string;
    Togglecolumns: string;
  };
}

export type UserOry = {
  oryID: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role?: "user" | "admin";
};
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

export function PostUserPaginate({
  dictionary,
  dictonaryAddUser,
  dictonaryTable,
}: Readonly<UserItemProps>) {
  const [user, setUser] = useState<User[]>([]);
  const [userId, setUserId] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [count, setCount] = useState<number>(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const searchParams: any = useSearchParams();
  const { replace } = useRouter();
  const pathname = usePathname();

  const page = searchParams?.get("page") ?? "1";
  const searchValue = searchParams?.get("searchName") ?? "";
  const handleSearch = useDebouncedCallback((term) => {
    console.log(`Searching... ${term}`);

    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set("searchName", term);
    } else {
      params.delete("searchName");
    }
    replace(`${pathname}?${params.toString()}`);
  }, 400);
  console.log("searchValue", searchValue);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const { data: sessionData } = await ory.toSession();
        const sessionId = sessionData?.id;
        const userId = sessionData?.identity.id;
        const AllUser = await getUserDataPaginate(
          parseInt(page),
          sessionId,
          userId,
          searchValue,
        );
        const count = await getUsercount(sessionId, userId);
        setCount(count);
        if (AllUser) {
          setUserId(userId);
          setSessionId(sessionId);
          setUser(AllUser);
        }
      } catch (error: any) {
        console.error("Error fetching data:", error.message);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [page, searchValue]);
  const handleDelete = (deletedUserId: string) => {
    // Update the state to remove the deleted user
    setUser((prevUsers) =>
      prevUsers?.filter((user) => user.oryID !== deletedUserId),
    );
  };
  const handleSubmit = async (newUserData: User) => {
    try {
      // Make an API request to add the new user
      // Example: await addUser(newUserData);

      // If successful, update the user state
      setUser((prevUsers) => [...(prevUsers ?? []), newUserData]);
    } catch (error: any) {
      console.error("Error adding user:", error.message);
      // Handle the error as needed
    }
    // Your existing handleSubmit logic...
  };
  const handleEditSubmit = async (newUserData: User) => {
    try {
      // Make an API request to add the new user
      // Example: await addUser(newUserData);

      // If successful, update the user state
      console.log("newUserData", newUserData);

      setUser((prevUsers) => {
        if (!prevUsers) return [newUserData];

        // Find the index of the user to be updated
        const index = prevUsers.findIndex(
          (user) => user.oryID === newUserData.oryID,
        );

        // If the user is found, update its properties
        if (index !== -1) {
          const updatedUsers = [...prevUsers];
          updatedUsers[index] = newUserData;
          return updatedUsers;
        } else {
          // If user not found, add it to the state
          return [...prevUsers, newUserData];
        }
      });
    } catch (error: any) {
      console.error("Error Editing user:", error.message);
      // Handle the error as needed
    }
    // Your existing handleSubmit logic...
  };
  const colums = UserColumns({
    dictionary,
    handleDelete,
    handleEditSubmit,
    sessionId,
    userId,
  });

  if (loading)
    return (
      <div className="w-[1300px]">
        <div>
          <div className="flex justify-between">
            <div>
              <div className="mr-2 flex items-center">
                <label
                  htmlFor="search"
                  className="relative ml-3 block text-gray-400 focus-within:text-gray-600"
                >
                  {loading ? (
                    <Loader
                      size={4}
                      className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2"
                      color={undefined}
                    />
                  ) : !searchValue ? (
                    <SearchIcon className="pointer-events-none absolute right-2 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-600" />
                  ) : searchValue.length ? (
                    <Button
                      size="sm"
                      variant="outline"
                      style={{ zIndex: 7 }}
                      className="absolute right-1 top-1/2 ml-auto h-7 w-7 -translate-y-1/2 cursor-pointer  border-none p-0 text-gray-600 hover:text-gray-800"
                    >
                      <X className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 text-gray-600" />
                    </Button>
                  ) : null}
                  <Input
                    placeholder="Search..."
                    defaultValue={searchValue ?? ""}
                    className="h-8 w-[150px] border-solid border-indigo-400/60 pr-8 lg:w-[200px]"
                    onChange={(e) => {
                      handleSearch(e.target.value);
                    }}
                  />
                </label>
              </div>
            </div>

            <div className=""></div>
            <div className="mb-4">
              <DialogUser
                userId={userId}
                sessionId={sessionId}
                dictionary={dictonaryAddUser}
                onAddUserSubmit={async (value: any) => {
                  console.log(value);
                }}
              />
            </div>
          </div>
          <SkeletonTable columns={colums} />

          {/* {user?.length ? (
      <div className="divide-y divide-border rounded-md border">
        {user.map((o) => (
          <PostUser
            dictionary={dictionary}
            key={o.oryID}
            user={o}
            onDelete={handleDelete}

          />
        ))}
      </div>
    )  */}
        </div>
      </div>
    );
  if (error) {
    return <p>Error : {error}</p>;
  }
  console.log("useruser", user);

  return (
    <div className="w-[1300px]">
      <div>
        <div className="flex justify-between">
          <div>
            <div className="mr-2 flex items-center">
              <label
                htmlFor="search"
                className="relative ml-3 block text-gray-400 focus-within:text-gray-600"
              >
                {loading ? (
                  <Loader
                    size={4}
                    className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2"
                    color={undefined}
                  />
                ) : !searchValue ? (
                  <SearchIcon className="pointer-events-none absolute right-2 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-600" />
                ) : searchValue.length ? (
                  <Button
                    size="sm"
                    variant="outline"
                    style={{ zIndex: 7 }}
                    className="absolute right-1 top-1/2 ml-auto h-7 w-7 -translate-y-1/2 cursor-pointer  border-none p-0 text-gray-600 hover:text-gray-800"
                  >
                    <X className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 text-gray-600" />
                  </Button>
                ) : null}
                <Input
                  placeholder="Search..."
                  defaultValue={searchValue ?? ""}
                  onChange={(e) => {
                    handleSearch(e.target.value);
                  }}
                  style={{ zIndex: 1 }}
                  className="h-8 w-[150px] border-solid border-indigo-400/60 pr-8 lg:w-[200px]"
                />
              </label>
            </div>
          </div>

          <div className=""></div>
          <div className="mb-4">
            <DialogUser
              userId={userId}
              sessionId={sessionId}
              onAddUserSubmit={handleSubmit}
              dictionary={dictonaryAddUser}
            />
          </div>
        </div>
        <DataTableUser
          dictonary={dictonaryTable}
          columns={colums}
          data={user}
          count={count}
        />
      </div>
    </div>
  );
}

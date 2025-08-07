"use client";

import { Label } from "@/components/ui/label";
import { getCurrentUser } from "@/lib/session";
import { SettingsFlow } from "@ory/client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import * as React from "react";
import { Switch } from "ui";
import { columnsSession } from "./columnsSession";
import { DataTableSession } from "./DataTable";

export async function getSessionById(id: string) {
  try {
    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL + `/users/sessions/${id}`,
      {
        next: { revalidate: 0 },
      },
    );
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.

    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch group data");
    }

    return res.json();
  } catch (e: any) {
    console.log("getOrdersData", e.message);
  }
  return [];
}

interface SessionType {
  dictonary: {
    Page: string;
    Forecast: string;
    Rowsperpage: string;
    of: string;
    View: string;
    Togglecolumns: string;
  };
}

export type Session = {
  id: string;
  active: string;
  expires_at: string;
  authenticated_at: string;
};

export function Sessions({ dictonary }: SessionType) {
  const [flow, setFlow] = useState<SettingsFlow | null | undefined>(null);
  const router = useRouter();

  const searchParams = useSearchParams();
  const [ActiveSession, setActiveSession] = useState(false);

  const [user, setUser] = useState();
  const [session, setSession] = useState<any>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const currentUser = await getCurrentUser();
        if (currentUser) {
          const productsData = await getSessionById(currentUser.id);
          setSession(productsData);
        } else {
          router.push("/login");
        }
      } catch (error: any) {
        console.error("Error fetching data:", error.message);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  // if(data){
  //     const array = data.filter((user) => user.active);
  //     console.log(array);
  // }

  if (loading) return <p>Loading session data...</p>;
  if (error) {
    return <p>Error fetching sessions data</p>;
  }
  const data = ActiveSession
    ? session?.user.filter((session: any) => session.active)
    : session?.user;

  return (
    <div className=" w-[1100px] ">
      <div className="flex justify-start">
        <Switch
          checked={ActiveSession}
          // className='rounded-md border-2 border-gray-400'
          onCheckedChange={() => setActiveSession(!ActiveSession)}
        />
        <Label className="ml-3 mt-1">Active session </Label>
      </div>

      <DataTableSession
        columns={columnsSession}
        data={data}
        dictonary={dictonary}
      />
    </div>
  );
}

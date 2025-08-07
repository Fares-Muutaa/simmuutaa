"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Flow } from "@/pkg";
import { handleFlowError, handleGetFlowError } from "@/pkg/errors";
import ory from "@/pkg/sdk";
import { SettingsFlow, UpdateSettingsFlowBody } from "@ory/client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import * as React from "react";

export function Recovery({
  translation,
}: {
  translation: { [key: string]: string };
}) {
  const [flow, setFlow] = useState<SettingsFlow | null | any>(null);
  const router = useRouter();

  const searchParams = useSearchParams();

  const returnTo = String(searchParams?.get("return_to") || "");
  const flowId = String(searchParams?.get("flow") || "");
  const refresh = Boolean(searchParams?.get("refresh"));
  const aal = String(searchParams?.get("aal") || "");

  useEffect(() => {
    // If the router is not ready yet, or we already have a flow, do nothing.
    if (!router || flow) {
      return;
    }

    // If ?flow=.. was in the URL, we fetch it
    if (flowId) {
      ory
        .getSettingsFlow({ id: String(flowId) })
        .then(({ data }) => {
          // if (data && data.identity && data.identity.traits.role) {
          //   delete data.identity.traits.role;
          // }
          setFlow(data);
        })
        // .catch((e: any) => {
        //   console.log(e);
        // });
        .catch(handleGetFlowError(router, "settings", setFlow));
      return;
    }

    // Otherwise we initialize it
    ory
      .createBrowserSettingsFlow({
        // refresh: true,
        // aal: aal ? String(aal) : undefined,
        returnTo: returnTo ? String(returnTo) : undefined,
      })
      .then(({ data }) => {
        // if (data && data.identity && data.identity.traits) {
        //   delete data.identity.traits.role;
        // }
        setFlow(data);
      })
      .catch(handleFlowError(router, "settings", setFlow));
  }, [flowId, router, aal, refresh, returnTo, flow]);

  const onSubmit = (values: UpdateSettingsFlowBody) =>
    ory
      .updateSettingsFlow({
        flow: String(flow?.id),
        updateSettingsFlowBody: values,
      })
      .then(({ data }) => {
        // The settings have been saved and the flow was updated. Let's show it to the user!
        setFlow(data);
      })
      .catch((e) => {
        console.log(e);
      })
      .catch(handleFlowError(router, "settings", setFlow));

  return (
    <div className="flex w-[1100px] justify-center ">
      <Card className="w-full justify-center">
        <CardHeader className="ml-[175px] flex justify-center">
          <CardTitle>{translation.changePassword}</CardTitle>
          <CardDescription>{translation.changePasswordText}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className=" ml-[175px] w-[700px] ">
            <Label className="sr-only" htmlFor="password">
              {translation.Password}
            </Label>
            {/* <Messages messages={flow?.ui.messages} /> */}
            <Flow onSubmit={onSubmit} only="password" flow={flow} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

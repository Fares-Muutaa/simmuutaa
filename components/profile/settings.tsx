"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Flow, Methods } from "@/pkg";
import { handleFlowError, handleGetFlowError } from "@/pkg/errors";
import ory from "@/pkg/sdk";
import {
  Configuration,
  IdentityApi,
  SettingsFlow,
  UpdateSettingsFlowBody,
} from "@ory/client";
import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { useEffect, useState } from "react";

interface Props {
  flow?: SettingsFlow;
  only?: Methods;
}

const identity = new IdentityApi(
  new Configuration({
    basePath: `https://${process.env.ORY_PROJECT_SLUG}.projects.oryapis.com`,
    accessToken: `${process.env.ORY_ACCESS_TOKEN}`,
  }),
);

export default function SettingsPage({
  translation,
}: {
  translation: { [key: string]: string };
}) {
  const [flow, setFlow] = useState<SettingsFlow | null | any>(null);
  const router = useRouter();

  const searchParams = useSearchParams();

  const returnTo = String(searchParams?.get("return_to") || "");
  const flowId = String(searchParams?.get("flow") || "");
  // const refresh = Boolean(searchParams?.get("refresh"));
  // const aal = String(searchParams?.get("aal") || "");

  useEffect(() => {
    // If the router is not ready yet, or we already have a flow, do nothing.
    if (!router || flow) {
      return;
    }
    // If ? was in the URL, we fetch it
    if (flowId) {
      ory
        .getSettingsFlow({ id: String(flowId) })
        .then(({ data }) => {
          if (data && data.identity && data.identity.traits.role) {
            delete data.identity.traits.role;
          }
          setFlow(data);
        })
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
        //     delete data.identity.traits.role;
        // }
        setFlow(data);
      })
      .catch(handleFlowError(router, "settings", setFlow));
  }, [flowId, router, returnTo, flow]);

  const onSubmit = (values: UpdateSettingsFlowBody) =>
    ory
      .updateSettingsFlow({
        flow: String(flow?.id),
        updateSettingsFlowBody: values,
      })
      .then(({ data }) => {
        // The settings have been saved and the flow was updated. Let's show it to the user!
        setFlow(data);
      });

  return (
    <div>
      <Card className="w-[1200px]">
        <CardHeader>
          <CardTitle className="flex justify-center">
            {translation.ProfileSettings}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className=" ml-[250px]  w-[700px] ">
            <Label className="sr-only" htmlFor="name">
              {translation.Name}
            </Label>
            <Flow onSubmit={onSubmit} only="profile" flow={flow} />
          </div>
        </CardContent>
      </Card>
      <Card className="mt-16 w-[1200px]">
        <CardHeader>
          <CardTitle className="flex justify-center">
            {translation.changePassword}
          </CardTitle>
          <CardDescription className="flex justify-center">
            {translation.changePasswordText}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="ml-[250px]  w-[700px]">
            <Label className="sr-only" htmlFor="password">
              {translation.Password}
            </Label>
            {/* <Messages messages={flow?.ui.messages} /> */}
            <Flow
              hideGlobalMessages
              onSubmit={onSubmit}
              only="password"
              flow={flow}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

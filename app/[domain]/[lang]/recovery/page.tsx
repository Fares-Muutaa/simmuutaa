"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Flow } from "@/pkg";
import { handleFlowError } from "@/pkg/errors";
import ory from "@/pkg/sdk";
import { UpdateRecoveryFlowBody } from "@ory/client";
import { AxiosError } from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { getCurrentUser } from "@/lib/session";

export default function SettingsPage() {
  const [flow, setFlow] = useState<any>();
  const [user, SetUser] = React.useState<any>(null);
  // Get ?flow=... from the URL
  const router = useRouter();

  const searchParams = useSearchParams();

  const returnTo = String(searchParams?.get("return_to") ?? "");
  const flowId = String(searchParams?.get("flow") ?? "");

  useEffect(() => {
    // If the router is not ready yet, or we already have a flow, do nothing.
    if (!router || flow) {
      return;
    }

    // If ?flow=.. was in the URL, we fetch it
    if (flowId) {
      ory
        .getRecoveryFlow({ id: String(flowId) })
        .then(({ data }) => {
          setFlow(data);
        })
        .catch(handleFlowError(router, "recovery", setFlow));
      return;
    }

    // Otherwise we initialize it
    ory
      .createBrowserRecoveryFlow({
        returnTo: String(returnTo || ""),
      })
      .then(({ data }) => {
        setFlow(data);
      })
      .catch(handleFlowError(router, "recovery", setFlow));

    getCurrentUser().then((data) => {
      SetUser(data);
    });
  }, [flowId, router, returnTo, flow, user]);

  const onSubmit = (values: UpdateRecoveryFlowBody) =>
    ory
      .updateRecoveryFlow({
        flow: String(flow?.id),
        updateRecoveryFlowBody: values,
      })
      .then(({ data }) => {
        // Form submission was successful, show the message to the user!
        setFlow(data);
      })
      .catch(handleFlowError(router, "recovery", setFlow))
      .catch((err: AxiosError) => {
        console.log(err.response);
        switch (err.response?.status) {
          case 400:
            // Status code 400 implies the form validation had an error
            setFlow(err.response?.data);
            return;
          case 301:
            setFlow(err.response?.data);
            return;
          case 200:
            return;
        }

        throw err;
      });

  return (
    <div className="mt-36 flex justify-center">
      <Card className="w-[700px] ">
        <CardHeader>
          <CardTitle className=" ml-60">
            <Image
              src="/demandamp_logo.webp"
              width={190}
              height={35}
              alt={"logo image"}
            />
          </CardTitle>
        </CardHeader>
        <CardContent className=" flex flex-col justify-center">
          <CardTitle className=" mb-10 ml-60 justify-center">
            Account Recovery{" "}
          </CardTitle>
          <CardDescription className="ml-40 text-xl	 ">
            Set Or Recover Your DemandAmp+ Account{" "}
          </CardDescription>

          <div className="ml-24 mt-8 w-[500px] ">
            <Flow onSubmit={onSubmit} flow={flow} />
          </div>
          {/* <RecoveryForm/> */}
        </CardContent>
      </Card>
    </div>
  );
}

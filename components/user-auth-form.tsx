"use client";

import { cn } from "@/lib/utils";
import { handleFlowError, handleGetFlowError } from "@/pkg/errors";
import ory from "@/pkg/sdk";
import { Flow } from "@/pkg/ui";
import { LoginFlow, UpdateLoginFlowBody } from "@ory/client";
import { AxiosError } from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { useEffect, useState } from "react";

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {
  dictionary: any;
}

export function UserAuthForm({
  className,
  dictionary,
  ...props
}: UserAuthFormProps) {
  const [flow, setFlow] = useState<LoginFlow | null | undefined>(null);
  const router = useRouter();

  const searchParams = useSearchParams();

  const returnTo = String(searchParams?.get("return_to") ?? "");
  const flowId = String(searchParams?.get("flow") ?? "");
  const refresh = Boolean(searchParams?.get("refresh"));
  const aal = String(searchParams?.get("aal") ?? "");

  useEffect(() => {
    // If the router is not ready yet, or we already have a flow, do nothing.
    if (!router || flow) {
      return;
    }

    // If ?flow=.. was in the URL, we fetch it
    if (flowId) {
      ory
        .getLoginFlow({ id: String(flowId) })
        .then(({ data }) => {
          setFlow(data);
        })
        // .catch((e: any) => {
        //   console.log(e);
        // });
        .catch(handleGetFlowError(router, "login", setFlow));
      return;
    }

    // Otherwise we initialize it
    ory
      .createBrowserLoginFlow({
        refresh: true,
        aal: aal ? String(aal) : undefined,
        returnTo: returnTo ? String(returnTo) : undefined,
      })
      .then(({ data }) => {
        setFlow(data);
      })
      .catch(handleFlowError(router, "login", setFlow));
  }, [flowId, router, aal, refresh, returnTo, flow]);

  const onSubmit = async (values: UpdateLoginFlowBody): Promise<void> => {
    router
      // On submission, add the flow ID to the URL but do not navigate. This prevents the user loosing
      // his data when she/he reloads the page.
      .push(`/login?flow=${flow?.id}&refresh=true`, undefined, {
        shallow: true,
      });
    await ory
      .updateLoginFlow({
        flow: String(flow?.id),
        updateLoginFlowBody: values,
      })
      // We logged in successfully! Let's bring the user home.
      .then(() => {
        console.log("login success");
        if (flow?.return_to) {
          window.location.href = flow?.return_to;
          return;
        }
        router.push("/dashboard");
      })
      .then(() => {
        // window.location.reload()
        router.refresh();
      })
      // .catch(handleFlowError(router, "login", setFlow))
      .catch(handleFlowError(router, "login", setFlow))
      .catch((err: AxiosError) => {
        // If the previous handler did not catch the error it's most likely a form validation error
        if (err.response?.status === 400) {
          // Yup, it is!
          setFlow(err.response?.data as any);
          return;
        }
        return Promise.reject(err);
      });
  };

  return (
    <div className={cn("grid gap-6", className)} {...props}>
      {!flow ? (
        <div>
          <p className="text-muted-foreground text-center text-sm">
            {dictionary.Auth.LoginMessage2}
          </p>
        </div>
      ) : (
        <Flow onSubmit={onSubmit} flow={flow!} />
      )}
    </div>
  );
}

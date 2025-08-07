"use client";

import { DashboardShell } from "@/components/shell";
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

export async function refreshSession(sessionId: string): Promise<any> {
  return await identity.extendSession({
    id: sessionId,
  });
}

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
          if (data && data.identity && data.identity.traits.role) {
            delete data.identity.traits.role;
          }
          console.log(data);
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
        if (data && data.identity && data.identity.traits) {
          delete data.identity.traits.role;
        }
        console.log(data);
        setFlow(data);
      })
      .catch(handleFlowError(router, "settings", setFlow));
  }, [flowId, router, aal, returnTo, flow]);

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
    <DashboardShell>
      {/* <DashboardHeader heading="Settings" text="Manage settings." /> */}
      <Card>
        <CardHeader>
          <CardTitle>{translation.ProfileSettings}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-1">
            <Label className="sr-only" htmlFor="name">
              {translation.Name}
            </Label>
            <Flow onSubmit={onSubmit} only="profile" flow={flow} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{translation.changePassword}</CardTitle>
          <CardDescription>{translation.changePasswordText}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-1">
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

      {/* <Card>
        <CardHeader only="lookup_secret" flow={flow}>
          <CardTitle>Manage 2FA Backup Recovery Codes</CardTitle>
          <CardDescription>
            Recovery codes can be used in panic situations where you have lost
            access to your 2FA device.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Messages messages={flow?.ui.messages} />

          <Flow
            hideGlobalMessages
            onSubmit={onSubmit}
            only="lookup_secret"
            flow={flow}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader only="totp" flow={flow}>
          <CardTitle>Manage 2FA TOTP Authenticator App</CardTitle>
          <CardDescription>
            Add a TOTP Authenticator App to your account to improve your account
            security. Popular Authenticator Apps are{" "}
            <a href="https://www.lastpass.com" rel="noreferrer" target="_blank">
              LastPass
            </a>
            and Google Authenticator (
            <a
              href="https://apps.apple.com/us/app/google-authenticator/id388497605"
              target="_blank"
              rel="noreferrer"
            >
              iOS
            </a>
            ,{" "}
            <a
              href="https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2&hl=en&gl=US"
              target="_blank"
              rel="noreferrer"
            >
              Android
            </a>
            ).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Messages messages={flow?.ui.messages} />

          <Flow
            hideGlobalMessages
            onSubmit={onSubmit}
            only="totp"
            flow={flow}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Manage Hardware Tokens and Biometrics</CardTitle>
          <Messages messages={flow?.ui.messages} />
          <CardDescription>
            Use Hardware Tokens (e.g. YubiKey) or Biometrics (e.g. FaceID,
            TouchID) to enhance your account security.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Flow
            hideGlobalMessages
            onSubmit={onSubmit}
            only="webauthn"
            flow={flow}
          />
        </CardContent>
      </Card> */}
    </DashboardShell>
  );
}

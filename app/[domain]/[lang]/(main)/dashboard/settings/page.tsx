import { DashboardHeader } from "@/components/header";
import DashboardSettings from "@/components/settings/settings";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Methods } from "@/pkg";
import { SettingsFlow } from "@ory/client";
import * as React from "react";

// export const metadata = {
//   title: "DemandAMP+",
// };
interface Props {
  flow?: SettingsFlow;
  only?: Methods;
}

// function SettingsCard({
//   flow,
//   only,
//   children,
// }: Props & { children: ReactNode }) {
//   if (!flow) {
//     return null;
//   }

//   const nodes = only
//     ? flow.ui.nodes.filter(({ group }) => group === only)
//     : flow.ui.nodes;

//   if (nodes.length === 0) {
//     return null;
//   }

//   return <ActionCard wide>{children}</ActionCard>;
// }

export const metadata = {
  title: "DemandAMP+ | Settings",
};

export default async function SettingsPage({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const dictionary: any = await getDictionary(lang);

  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary.Settings.settings
  }`;

  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary.Settings.settings}
        text={dictionary.Settings.text}
      />
      <DashboardSettings
        translation={dictionary.Settings as { [key: string]: string }}
      />

      {/*<Card>*/}
      {/*    <CardHeader only="lookup_secret" flow={flow}>*/}
      {/*        <CardTitle>Manage 2FA Backup Recovery Codes</CardTitle>*/}
      {/*        <CardDescription>*/}
      {/*            Recovery codes can be used in panic situations where you have lost*/}
      {/*            access to your 2FA device.*/}
      {/*        </CardDescription>*/}
      {/*    </CardHeader>*/}
      {/*    <CardContent>*/}
      {/*        <Messages messages={flow?.ui.messages}/>*/}

      {/*        <Flow*/}
      {/*            hideGlobalMessages*/}
      {/*            onSubmit={onSubmit}*/}
      {/*            only="lookup_secret"*/}
      {/*            flow={flow}*/}
      {/*        />*/}
      {/*    </CardContent>*/}
      {/*</Card>*/}

      {/*<Card>*/}
      {/*    <CardHeader only="totp" flow={flow}>*/}
      {/*        <CardTitle>Manage 2FA TOTP Authenticator App</CardTitle>*/}
      {/*        <CardDescription>*/}
      {/*            Add a TOTP Authenticator App to your account to improve your*/}
      {/*            account security. Popular Authenticator Apps are{" "}*/}
      {/*            <a*/}
      {/*                href="https://www.lastpass.com"*/}
      {/*                rel="noreferrer"*/}
      {/*                target="_blank"*/}
      {/*            >*/}
      {/*                LastPass*/}
      {/*            </a>*/}
      {/*            and Google Authenticator (*/}
      {/*            <a*/}
      {/*                href="https://apps.apple.com/us/app/google-authenticator/id388497605"*/}
      {/*                target="_blank"*/}
      {/*                rel="noreferrer"*/}
      {/*            >*/}
      {/*                iOS*/}
      {/*            </a>*/}
      {/*            ,{" "}*/}
      {/*            <a*/}
      {/*                href="https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2&hl=en&gl=US"*/}
      {/*                target="_blank"*/}
      {/*                rel="noreferrer"*/}
      {/*            >*/}
      {/*                Android*/}
      {/*            </a>*/}
      {/*            ).*/}
      {/*        </CardDescription>*/}
      {/*    </CardHeader>*/}
      {/*    <CardContent>*/}
      {/*        <Messages messages={flow?.ui.messages}/>*/}

      {/*        <Flow*/}
      {/*            hideGlobalMessages*/}
      {/*            onSubmit={onSubmit}*/}
      {/*            only="totp"*/}
      {/*            flow={flow}*/}
      {/*        />*/}
      {/*    </CardContent>*/}
      {/*</Card>*/}

      {/*<Card>*/}
      {/*    <CardHeader>*/}
      {/*        <CardTitle>Manage Hardware Tokens and Biometrics</CardTitle>*/}
      {/*        <Messages messages={flow?.ui.messages}/>*/}
      {/*        <CardDescription>*/}
      {/*            Use Hardware Tokens (e.g. YubiKey) or Biometrics (e.g. FaceID,*/}
      {/*            TouchID) to enhance your account security.*/}
      {/*        </CardDescription>*/}
      {/*    </CardHeader>*/}
      {/*    <CardContent>*/}
      {/*        <Flow*/}
      {/*            hideGlobalMessages*/}
      {/*            onSubmit={onSubmit}*/}
      {/*            only="webauthn"*/}
      {/*            flow={flow}*/}
      {/*        />*/}
      {/*    </CardContent>*/}
      {/*</Card>*/}
    </DashboardShell>
  );
}

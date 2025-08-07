import ChatAi from "@/app/[domain]/[lang]/(main)/chat/chat";
import { DashboardShell } from "@/components/shell";

export const metadata = {
  title: "DemandAMP+ | chatAI",
};

export default async function chatPage({
  params: { domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  metadata.title = `DemandAMP+ | ${domain
    .split(".")[0]
    ?.toUpperCase()} - chatAI`;

  return (
    <DashboardShell>
      <ChatAi />
    </DashboardShell>
  );
}

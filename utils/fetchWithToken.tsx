//utils/fetchWithToken.js
import { Configuration, FrontendApi } from "@ory/client";
import { edgeConfig } from "@ory/integrations/next";
const ory = new FrontendApi(new Configuration(edgeConfig));
interface FetchWithTokenOptions extends RequestInit {
  subdomain?: string;
}
export default async function fetchWithToken(
  url: any,
  options: FetchWithTokenOptions = {},
) {
  // Retrieve the access token from wherever it is stored (e.g., localStorage, cookies)
  // Add the Authorization header to the request
  const { data: sessionData } = await ory.toSession();
  const sessionId = sessionData?.id || "";
  const userId = sessionData?.identity?.id || "";

  const headers = {
    ...options.headers, // Spread existing headers to ensure we don't override them
    "x-tenant-id": options.subdomain ?? "",
    identity: sessionId,
    userid: userId,
  };
  // Proceed with the fetch request
  const response = await fetch(url, { ...options, headers });
  return response;
}

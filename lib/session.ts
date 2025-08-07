"use client";

import { Configuration, FrontendApi } from "@ory/client";
import { edgeConfig } from "@ory/integrations/next";

const ory = new FrontendApi(new Configuration(edgeConfig));
export async function GETSession(cookie: string) {
  try {
    const res = await fetch(process.env.ORY_SDK_URL + "/sessions/whoami", {
      method: "GET",
      headers: {
        Cookie: cookie,
      },
      next: { revalidate: 0 },
    });
    const data = await res.json();
    return data;
  } catch (e: any) {
    console.log("sessions error : ", e?.message);
    return {
      email: "contact@muutaa.com",
      name: "MUUTAA INC.",
      image: `https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=MUUTAA`,
      logoutUrl: "",
    };
  }
}
export async function getCurrentUserSession() {
  try {
    const { data: sessionData } = await ory.toSession();
    let userId: any =
      typeof window !== "undefined" ? localStorage.getItem("userId") : null;
    if (!userId) {
      userId = sessionData.identity.id;
      localStorage.setItem("userId", userId);
    }
    // console.log(sessionData)

    const { first, last } = sessionData.identity.traits.name || "";
    const { email } = sessionData.identity.traits || "";
    const name = first ? `${first} ${last[0]}.` : "Rabie J.";

    let user = {
      id: sessionData.identity.id,
      session: sessionData.id,
    };

    return user;
  } catch (err: any) {
    console.log("ory err :", err.message);
    return null;
  }
}

export async function getCurrentUser() {
  try {
    const { data: sessionData } = await ory.toSession();
    let userId: any =
      typeof window !== "undefined" ? localStorage.getItem("userId") : null;
    if (!userId) {
      userId = sessionData.identity.id;
      localStorage.setItem("userId", userId);
    }
    // console.log(sessionData)

    const { first, last } = sessionData.identity.traits.name || "";
    const { email } = sessionData.identity.traits || "";
    const name = first ? `${first} ${last[0]}.` : "Rabie J.";

    let user = {
      id: sessionData.identity.id,
      email: email || "",
      name: name || "",
      image: `https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=${name}`,
      logoutUrl: "",
    };
    const { data: logoutData } = await ory.createBrowserLogoutFlow();
    user.logoutUrl = logoutData?.logout_url;
    return user;
  } catch (err: any) {
    console.log("ory err :", err.message);
    return null;
  }
}
export async function getCurrentUserRoles() {
  try {
    const { data: sessionData } = await ory.toSession();

    const { first, last } = sessionData.identity.traits.name || "";
    const { email } = sessionData.identity.traits || "";
    const roles = sessionData.identity.traits?.role
      ? sessionData.identity.traits?.role
      : "user";
    const name = first ? `${first} ${last[0]}.` : "Rabie J.";

    let user = {
      email: email || "",
      name: name || "",
      image: `https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=${name}`,
      logoutUrl: "",
      roles: roles || "user",
    };
    const { data: logoutData } = await ory.createBrowserLogoutFlow();
    user.logoutUrl = logoutData?.logout_url;
    return user;
  } catch (err: any) {
    console.log("roles error : ", err.message);
    return {
      email: "contact@muutaa.com",
      name: "MUUTAA INC.",
      image: `https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=MUUTAA`,
      logoutUrl: "",
      roles: "user",
    };
  }
}
export async function getuserById(id: number) {
  return "";
}

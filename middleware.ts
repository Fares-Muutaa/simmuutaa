import {
  getActiveModulesHospitalData,
  getHospitalDataWithCache2,
} from "@/utils/api";
import { match as matchLocale } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { i18n } from "./i18n-config";
import { GETSession } from "./lib/session";

function getLocale(request: NextRequest): string | undefined {
  // Negotiator expects plain object so we need to transform headers
  const negotiatorHeaders: Record<string, string> = {};
  request.headers.forEach((value, key) => (negotiatorHeaders[key] = value));
  // @ts-ignore locales are readonly
  const locales: string[] = i18n.locales;
  // Use negotiator and intl-localematcher to get best locale
  let languages = new Negotiator({ headers: negotiatorHeaders }).languages(
    locales,
  );
  const locale = matchLocale(languages, locales, i18n.defaultLocale);
  return locale;
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const hostname = request.headers
    .get("host")!
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    .replace(".localhost:3000", `.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`);
  const isLocalhost = request.headers.get("host")?.includes("localhost");
  const domain = hostname.split(".")[0];

  if (
    [
      "/manifest.json",
      "/favicon.ico",
      "/twitter-image.png",
      "/android-chrome-192x192.png",
      "/android-chrome-512x512.png",
      "/site.webmanifest",
      "/MuutaaHeaderLogo.svg",
      "/opengraph-image.png",
      "/favicon-32x32.png",
      "/favicon-16x16.png",
      "/DemandAmpHeaderLogo.svg",
      "/apple-touch-icon.png",
      "/apple-icon.png",
      "/demandamp_logo.webp",
      "/demandamp_logo.png",
      "/demandamp_logo_dark.png",
      // '/opengraph-image.png',
      // '/opengraph-image.png',
      // '/opengraph-image.png',

      // Your other files in `public`
    ].includes(pathname)
  )
    return;
  // Check if there is any supported locale in the pathname
  const pathnameIsMissingLocale = i18n.locales.every(
    (locale) =>
      !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`,
  );

  const cookieName = request.cookies.get(
    "ory_session_xenodochialblackek3a2ba0s3",
  )?.name;
  const cookieVAlue = request.cookies.get(
    "ory_session_xenodochialblackek3a2ba0s3",
  )?.value;
  const cookie = cookieName + "=" + cookieVAlue + ";";
  const dataSession = await GETSession(cookie);
  const role = dataSession?.identity?.traits?.role
    ? dataSession?.identity?.traits?.role
    : "user";
  const user_id = dataSession?.identity?.id ?? null;

  const session_id = dataSession?.id ?? null;
  // console.log("user_id", {user_id,session_id})

  const data = await getHospitalDataWithCache2(hostname);

  if (!session_id && !user_id) {
    return NextResponse.rewrite(new URL(`/${hostname}/en/login`, request.url));
  }
  const modules: any[] = await getActiveModulesHospitalData(
    hostname.replace("%3A", ":"),
    session_id,
    user_id,
  );
  const activeModules: any[] =
    (modules.length && modules.map((activeModule) => activeModule.modules)) ||
    [];
  const authorizedRoute = [
    ...activeModules,
    {
      name: "Dashbaord",
      path: "/dashboard",
    },
    {
      name: "healthsystem",
      path: "/healthsystem",
    },
    {
      name: "Login",
      path: "/login",
    },
    {
      name: "Register",
      path: "/register",
    },
    {
      name: "ChatAi",
      path: "/chat",
    },
    {
      name: "playground",
      path: "/playground",
    },
    {
      name: "Tags",
      path: "/tags",
    },
    {
      name: "Groups",
      path: "/groups",
    },
    {
      name: "profile",
      path: "/profile",
    },
    {
      name: "recovery",
      path: "/recovery",
    },
    {
      name: "dataManagement",
      path: "/dataManagement",
    },
    {
      name: "Docs",
      path: "/docs",
    },
  ];
  const isNotActivated = authorizedRoute?.filter(
    (item) =>
      pathname.includes(item.path) ||
      pathname.includes(item.path?.split("/")?.[1]),
  );
  // Redirect if there is no locale
  if (pathnameIsMissingLocale) {
    const locale = getLocale(request);
    // rewrites for app pages
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    if (
      hostname == `app.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}` ||
      hostname === `app.localhost:3000`
    ) {
      return NextResponse.rewrite(
        new URL(
          `/${domain}/${locale}${pathname === "/" ? "" : pathname}`,
          request.url,
        ),
      );
    }

    if (!data) {
      // eslint-disable-next-line turbo/no-undeclared-env-vars
      return isLocalhost && domain
        ? NextResponse.redirect(new URL(`/${locale}/404`, request.url))
        : NextResponse.redirect(
            new URL(
              `/${locale}${pathname.startsWith("/") ? "" : "/"}/404`,
              request.url,
            ),
          );
    }
    if (isNotActivated.length === 0 && (pathname !== "/" || !pathname)) {
      return NextResponse.redirect(
        new URL(`/${locale}/accessDenied`, request.url),
      );
    }
    // e.g. incoming request is /products
    // The new URL is now /en-US/products
    return NextResponse.redirect(
      new URL(
        `/${locale}${pathname.startsWith("/") ? "" : "/"}${
          pathname.includes("404") || pathname.includes("accessDenied")
            ? ""
            : pathname
        }`,
        request.url,
      ),
    );
  }

  if (role === "user" && pathname.includes("/healthsystem/users")) {
    return NextResponse.redirect(new URL(`/en/accessDenied`, request.url));
  }
  if (role === "user" && pathname.includes("/healthsystem/groups")) {
    return NextResponse.redirect(new URL(`/en/accessDenied`, request.url));
  }
  if (!data) {
    if (isLocalhost && domain) {
      NextResponse.rewrite(new URL(`/${hostname}/en/404`, request.url));
    } else {
      NextResponse.rewrite(new URL(`/${hostname}/en/404`, request.url));
    }
  }
  if (isNotActivated.length === 0 && (pathname !== "/" || !pathname)) {
    return NextResponse.rewrite(
      new URL(`/${hostname}/en/accessDenied`, request.url),
    );
  }
  if (
    (data && pathname.includes("404")) ||
    (data && isNotActivated.length && pathname.includes("accessDenied"))
  ) {
    return NextResponse.redirect(
      new URL(
        `${pathname.startsWith("/") ? "" : "/"}${
          pathname.includes("404") || pathname.includes("accessDenied")
            ? `/`
            : pathname
        }`,
        request.url,
      ),
    );
  }
  return NextResponse.rewrite(new URL(`/${hostname}${pathname}`, request.url));
}

export const config = {
  // Matcher ignoring `/_next/` and `/api/`
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|favicon-16x16.png|demandamp_logo.webp|demandamp_logo.png|demandamp_logo_dark.png).*)",
  ],
};

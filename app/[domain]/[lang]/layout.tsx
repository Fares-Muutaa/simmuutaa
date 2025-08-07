import { Inter as FontSans } from "next/font/google";
import localFont from "next/font/local";
import "@/styles/main.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import { getHospitalDataWithCache2 } from "@/utils/api";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

// Font files can be colocated inside of `pages`
const fontHeading = localFont({
  src: "../../../assets/fonts/CalSans-SemiBold.woff2",
  variable: "--font-heading",
});

interface RootLayoutProps {
  children: React.ReactNode;
  params: { domain: string; lang: string };
}

export async function generateMetadata({
  params,
}: {
  params: { domain: string; lang: string };
}) {
  const { domain } = params;

  const data = await getHospitalDataWithCache2(domain.replace("%3A", ":"));

  const {
    name: title,
    description,
    image,
    logo,
    icons,
    manifest,
  } = data?.id
    ? ({
        ...data,
        // name: `DemandAMP+`,
        name: `DemandAMP+ | ${data?.subdomain?.toUpperCase()}`,
        description:
          "Healthcare supply chain management and analytics platform.",
        image: "/demandamp_logo.webp",
        logo: "/muutaa-prelogo.png",
        icons: {
          icon: "/favicon-32x32.png",
          shortcut: "/favicon.ico",
          apple: "/apple-icon.png",
          other: {
            rel: "apple-touch-icon-precomposed",
            url: "/apple-touch-icon.png",
          },
        },
        manifest: "/site.webmanifest",
      } as {
        name: string;
        description: string;
        image: string;
        logo: string;
        icons: any;
        manifest: any;
      })
    : {
        name: "DemandAMP+",
        description:
          "Healthcare supply chain management and analytics platform.",
        image: "/demandamp_logo.webp",
        logo: "/muutaa-prelogo.png",
        icons: {
          icon: "/favicon-32x32.png",
          shortcut: "/favicon.ico",
          apple: "/apple-icon.png",
          other: {
            rel: "apple-touch-icon-precomposed",
            url: "/apple-touch-icon.png",
          },
        },
        manifest: "/site.webmanifest",
      };
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [image, logo],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "MUUTAA INC.",
    },
    icons: icons, // logo ? [logo] : icons
    manifest: manifest,
    metadataBase: domain.includes("localhost")
      ? new URL(`http://${domain.replace("%3A", ":")}`)
      : new URL(`https://${domain.replace("%3A", ":")}`),
  };
}

export default function RootLayout({
  children,
  params,
}: Readonly<RootLayoutProps>) {
  const { lang, domain } = params;

  return (
    <html className={"h-full"} lang={lang} id={domain} suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/site.webmanifest"></link>
        <title>DemandAMP+</title>
      </head>
      <body
        className={cn(
          "min-h-screen  bg-background font-sans antialiased",
          fontSans.variable,
          fontHeading.variable,
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

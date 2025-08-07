import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";
import { UserAuthFormRegister } from "@/components/ui/user-auth-form-register";
import { getDictionary } from "@/get-dictionary";
import { cn } from "@/lib/utils";
import { GETSession, getHospitalDataWithCache } from "@/utils/api";
import { cookies } from "next/headers";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Create an account in demandAMP+",
  description: "Create an account to get started in demandAMP+.",
};

export default async function RegisterPage({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const cookieStore = cookies();
  const cookieName = cookieStore.get(
    "ory_session_xenodochialblackek3a2ba0s3",
  )?.name;
  const cookieVAlue = cookieStore.get(
    "ory_session_xenodochialblackek3a2ba0s3",
  )?.value;

  const cookie = cookieName + "=" + cookieVAlue + ";";
  const dataSession = await GETSession(cookie);
  const sessionId = dataSession.id;
  const userId = dataSession?.identity.id;
  const dictionary = await getDictionary(lang);
  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary["Auth"].Register
  }`;
  metadata.description = `${dictionary.Auth.RegisterDesc}`;
  const data: any = await getHospitalDataWithCache(
    domain?.replace("%3A", ":"),
    sessionId,
    userId,
  );

  return (
    <div className="container grid h-screen w-screen flex-col items-center justify-center lg:max-w-none lg:grid-cols-2 lg:px-0">
      <Link
        href="/login"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "absolute right-4 top-4 md:right-8 md:top-8",
        )}
      >
        {dictionary.Auth.Login}
      </Link>
      <div className="hidden h-full bg-muted lg:block" />
      <div className="lg:p-8">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <div className="flex flex-col space-y-2 text-center">
            <div className="flex w-full flex-row items-center justify-center py-2">
              {data?.logo ? (
                <Image
                  src={data.logo}
                  // unoptimized
                  alt={data.name}
                  width={150}
                  height={150}
                  className="rounded-xl"
                />
              ) : (
                <Icons.logo className="mx-auto h-6 w-6" />
              )}
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">
              {dictionary.Auth.CreateAnAccount}
            </h1>
            <p className="text-sm text-muted-foreground">
              {dictionary.Auth.RegisterMessage}
            </p>
          </div>
          <UserAuthFormRegister />
          <p className="px-8 text-center text-sm text-muted-foreground">
            {dictionary.Auth.agree}{" "}
            <Link
              href="/terms"
              className="underline underline-offset-4 hover:text-blue-700"
            >
              {dictionary.Auth.TermsOfService}
            </Link>{" "}
            {dictionary.Auth.and}{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-4 hover:text-blue-700"
            >
              {dictionary.Auth.PrivacyPolicy}
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

import LoginLink from "@/components/auth/login-link";
import { Icons } from "@/components/ui/icons";
import { UserAuthForm } from "@/components/ui/user-auth-form";
import { getDictionary } from "@/get-dictionary";
import { getHospitalDataWithCache2 } from "@/utils/api";
import Image from "next/image";
export const metadata = {
  title: "DemandAMP+ | Login",
  description: "Login to your account",
};

export default async function LoginPage({
  params: { lang, domain },
}: Readonly<{
  params: { lang: Locale; domain: string };
}>) {
  const dictionary = await getDictionary(lang);
  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary["Auth"].Login
  }`;
  metadata.description = `${dictionary.Auth.LoginDesc}`;
  const data: any = await getHospitalDataWithCache2(
    domain?.replace("%3A", ":"),
  );

  return (
    <div className="container flex h-screen w-screen flex-col items-center justify-center">
      <LoginLink />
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
              <Icons.Logo className="mx-auto h-6 w-6" />
            )}
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {dictionary.Auth.WelcomeBack}
          </h1>
          <p className="text-sm text-muted-foreground">
            {dictionary.Auth.LoginMessage}
          </p>
        </div>
        <UserAuthForm dictionary={dictionary} />
      </div>
    </div>
  );
}

import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/ui/shell";

import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import { PostUserPaginate } from "./PostUser";

export const metadata = {
  title: "DemandAMP+",
};

enum Roles {
  User = "user",
  Admin = "admin",
}

export type User = {
  Client_id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  roles: Roles;
};

export type UserOry = {
  oryID: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role?: "user" | "admin";
};

export async function getUserData() {
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/users", {
      next: { revalidate: 0 },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch user data");
    }

    return res.json();
  } catch (error: any) {
    console.error("getUserData", error.message);
    // Perform error handling actions
  }
}

const page = async ({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) => {
  const dictionary = await getDictionary(lang);
  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary["Users"].Header
  }`;
  // const page =
  // typeof searchParams.page === 'string' ? Number(searchParams.page) : 1

  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary["Users"].Header}
        text={dictionary["Users"].HeaderText}
      >
        {/*<PostCreateButton />*/}
        {/* <DialogUser dictionary={dictionary.Users.ButtonAddUser} /> */}
      </DashboardHeader>

      <div>
        <PostUserPaginate
          dictonaryTable={dictionary.Product.Table}
          dictonaryAddUser={dictionary.Users.ButtonAddUser}
          dictionary={dictionary.Users.UserOperation}
        />
      </div>
    </DashboardShell>
  );
};

export default page;

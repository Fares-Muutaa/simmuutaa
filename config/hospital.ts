import { PageConfig } from "types";
import { Locale } from "@/i18n-config";

interface SideBar {
  Information: string;
  Groups: string;
  Users: string;
  Settings: string;
  ApiKeys: string;
  Tags: string;
  subhealthsystem: string;
}
export const ConfigHospitalUser = (dictionary: SideBar, lang: Locale) => {
  const sideBar: PageConfig = {
    sidebarNav: [
      {
        title: dictionary.Information,
        href: `/${lang}/healthsystem/information`,
        icon: "info",
      },
      {
        title: dictionary.subhealthsystem,
        href: `/${lang}/healthsystem/hospitals`,
        icon: "info",
      },
      {
        title: dictionary.ApiKeys,
        href: `/${lang}/healthsystem/api-keys`,
        icon: "settings",
      },
      {
        title: dictionary.Tags,
        href: `/${lang}/healthsystem/tags`,
        icon: "settings",
      },
    ],
  };
  return sideBar;
};
export const ConfigHospital = (dictionary: SideBar, lang: Locale) => {
  const sideBar: PageConfig = {
    sidebarNav: [
      {
        title: dictionary.Information,
        href: `/${lang}/healthsystem/information`,
        icon: "info",
      },
      {
        title: dictionary.subhealthsystem,
        href: `/${lang}/healthsystem/hospitals`,
        icon: "info",
      },
      // {
      //   title: dictionary.Groups,
      //   href: `/${lang}/healthsystem/groups`,
      //   icon: "group",
      // },
      {
        title: dictionary.Users,
        href: `/${lang}/healthsystem/users`,
        icon: "user",
      },
      {
        title: dictionary.ApiKeys,
        href: `/${lang}/healthsystem/api-keys`,
        icon: "settings",
      },
      {
        title: dictionary.Tags,
        href: `/${lang}/healthsystem/tags`,
        icon: "settings",
      },
    ],
  };
  return sideBar;
};
export const hospitalConfig: PageConfig = {
  sidebarNav: [
    {
      title: "Information",
      href: "/healthsystem/information",
      icon: "info",
    },
    // {
    //   title: "Groups",
    //   href: "/healthsystem/groups",
    //   icon: "group",
    // },
    {
      title: "Users",
      href: "/healthsystem/users",
      icon: "user",
    },
    // {
    //   title: "Settings",
    //   href: "/hospital/settings",
    //   icon: "settings",
    // },
  ],
};

import { PageConfig } from "types";
import { Locale } from "@/i18n-config";

interface sideBar {
  Upload: string;
  Mydata: string;
  Status: string;
  Workflow: string;
}
export const ConfigDataManagementUser = (dictionary: sideBar, lang: Locale) => {
  const sideBar: PageConfig = {
    sidebarNav: [
      {
        title: dictionary.Upload,
        href: `/${lang}/dataManagement`,
        icon: "UploadCloud",
      },

      {
        title: dictionary.Mydata,
        href: `/${lang}/dataManagement/mydata`,
        icon: "database",
      },
      {
        title: dictionary.Status,
        href: `/${lang}/dataManagement/status`,
        icon: "ShieldCheck",
      },
      {
        title: dictionary.Workflow,
        href: `/${lang}/dataManagement/workflow`,
        icon: "ShieldCheck",
      },
    ],
  };
  return sideBar;
};
export const ConfigDataManagement = (dictionary: sideBar, lang: Locale) => {
  const sideBar: PageConfig = {
    sidebarNav: [
      {
        title: dictionary.Upload,
        href: `/${lang}/dataManagement`,
        icon: "UploadCloud",
      },
      {
        title: dictionary.Mydata,
        href: `/${lang}/dataManagement/mydata`,
        icon: "database",
      },
      {
        title: dictionary.Status,
        href: `/${lang}/dataManagement/status`,
        icon: "ShieldCheck",
      },
      {
        title: dictionary.Workflow,
        href: `/${lang}/dataManagement/workflow`,
        icon: "workflow",
      },
    ],
  };
  return sideBar;
};
export const DataManagementConfig: PageConfig = {
  sidebarNav: [
    {
      title: "Upload",
      href: "/dataManagement/Upload",
      icon: "UploadCloud",
    },
    {
      title: "My data",
      href: "/dataManagement/mydata",
      icon: "database",
    },
    {
      title: "Status",
      href: "/dataManagement/status",
      icon: "ShieldCheck",
    },

    {
      title: "Workflow",
      href: "/dataManagement/workflow",
      icon: "ShieldCheck",
    },
    // {
    //   title: "Settings",
    //   href: "/hospital/settings",
    //   icon: "settings",
    // },
  ],
};

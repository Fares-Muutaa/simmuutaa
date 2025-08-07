import { PageConfig } from "types";

interface SideBar {
  Information: string;
  Reports: string;
  ArchiveReports: string;
}
export const ConfigReport = (dictionary: SideBar, lang: string) => {
  const sidebarNav: PageConfig = {
    sidebarNav: [
      {
        title: dictionary.Information,
        href: `/${lang}/reports/information`,

        icon: "info",
      },
      {
        title: dictionary.Reports,
        href: `/${lang}/reports`,
        icon: "bookmarked",
      },
      {
        title: dictionary.ArchiveReports,
        href: `/${lang}/reports/archive`,
        icon: "archive",
      },
    ],
  };
  return sidebarNav;
};

export const ConfigReportV2 = (dictionary: SideBar, lang: string) => {
  const sidebarNav: PageConfig = {
    sidebarNav: [
      {
        title: dictionary.Information,
        href: `/${lang}/reportsV2/information`,

        icon: "info",
      },
      {
        title: dictionary.Reports,
        href: `/${lang}/reportsV2`,
        icon: "bookmarked",
      },
      {
        title: dictionary.ArchiveReports,
        href: `/${lang}/reportsV2/archive`,
        icon: "archive",
      },
    ],
  };
  return sidebarNav;
};
export const ReportsConfig: PageConfig = {
  sidebarNav: [
    {
      title: "Information",
      href: "/reports/information",
      icon: "info",
    },
    {
      title: "Reports",
      href: "/reports",
      icon: "bookmarked",
    },
    {
      title: "Archive Reports",
      href: "/reports/archive",
      icon: "archive",
    },
  ],
};

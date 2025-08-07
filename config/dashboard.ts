import { Locale } from "@/i18n-config";
import { DashboardConfig, PageConfig } from "types";

interface Module {
  id: number;
  name: string;
  path: string;
  created: string;
}
interface SideBar {
  settings: string;
  sessions: string;
}
export const ConfigSettings = (dictionary: SideBar, lang: Locale) => {
  const sideBar: PageConfig = {
    sidebarNav: [
      {
        title: dictionary.settings,
        href: `/${lang}/profile/settings`,
        icon: "info",
      },
      {
        title: dictionary.sessions,
        href: `/${lang}/profile/sessions`,
        icon: "info",
      },
    ],
  };
  return sideBar;
};
export const ConfigDashboard = (activeModules: Module[]) => {
  const sidebarNav: DashboardConfig = {
    mainNav: [
      {
        title: "Health System",
        href: "/healthsystem",
      },
    ],
    sidebarNav: [],
  };

  activeModules?.length &&
    activeModules
      .sort((a: any, b: any) =>
        a.name > b.name ? 1 : b.name > a.name ? -1 : 0,
      )
      .forEach((module) => {
        if (module.name !== "MUUTAA AI") {
          sidebarNav.mainNav.push({
            title: module.name,
            href: module.path,
          });
        }
      });

  // Push the "Documentation" item to the end
  // sidebarNav.mainNav.push({
  //   title: "Documentation",
  //   href: "/docs",
  //   disabled: true,
  // });

  return {
    ...sidebarNav,
    mainNav: sidebarNav.mainNav,
  };
};

export const dashboardConfig: DashboardConfig = {
  mainNav: [
    {
      title: "Health System",
      href: "/healthsystem",
    },
    {
      title: "Data Insights",
      href: "/dataInsights",
    },
    {
      title: "Forecast",
      href: "/dashboard/products",
    },
    {
      title: "Inventory",
      href: "/inventory/parlevels",
    },
    {
      title: "Reports",
      href: "/reports",
    },

    {
      title: "Preference Card",
      href: "/internal/preferenceCard",
    },
    {
      title: "Documentation",
      href: "/docs",
      disabled: true,
    },
    {
      title: "Support",
      href: "/support",
      disabled: true,
    },
  ],
  sidebarNav: [
    // {
    //     title: "Dashboard",
    //     href: "/dashboard",
    //     icon: "post",
    // },
    // {
    //   title: "Forecast",
    //   href: "/dashboard/products",
    //   icon: "lineChart",
    // },
    // {
    //     title: "Settings",
    //     href: "/dashboard/settings",
    //     icon: "settings",
    // },
  ],
};
export const dashboardConfig2: DashboardConfig = {
  mainNav: [
    {
      title: "Health System",
      href: "/healthsystem",
    },
    {
      title: "Data Insights",
      href: "/dataInsights",
    },
    {
      title: "Forecast",
      href: "/dashboard/products",
    },
    {
      title: "Inventory",
      href: "/inventory/parlevels",
    },
    {
      title: "Reports",
      href: "/reports",
    },

    {
      title: "Documentation",
      href: "/docs",
      disabled: true,
    },
    {
      title: "Support",
      href: "/support",
      disabled: true,
    },
  ],
  sidebarNav: [
    // {
    //     title: "Dashboard",
    //     href: "/dashboard",
    //     icon: "post",
    // },
    // {
    //   title: "Forecast",
    //   href: "/dashboard/products",
    //   icon: "lineChart",
    // },
    // {
    //     title: "Settings",
    //     href: "/dashboard/settings",
    //     icon: "settings",
    // },
  ],
};

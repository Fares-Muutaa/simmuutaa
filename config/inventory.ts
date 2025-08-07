import { Locale } from "@/i18n-config";
import { PageConfig } from "types";

interface SideBar {
  Orders: string;
  OnHand: string;
  parlevels: string;
  Consumption: string;
  urgentProducts: string;
}
export const ConfigInventory = (dictionary: SideBar, lang: Locale | any) => {
  const sideBar: PageConfig = {
    sidebarNav: [
      {
        title: dictionary.parlevels,
        href: `/${lang}/inventory`,
        icon: "info",
      },
      {
        title: dictionary.Orders,
        href: `/${lang}/inventory/orders`,
        icon: "info",
      },
      {
        title: dictionary.OnHand,
        href: `/${lang}/inventory/onhand`,
        icon: "info",
      },
      {
        title: dictionary.Consumption,
        href: `/${lang}/inventory/consumption`,
        icon: "info",
      },
      // {
      //   title: dictionary.urgentProducts,
      //   href: `/${lang}/inventory/urgentProducts`,
      //   icon: "info",
      // },
    ],
  };
  return sideBar;
};

export const InventoryConfig: PageConfig = {
  sidebarNav: [
    {
      title: "Inventory",
      href: "/inventory",
      icon: "info",
    },
    {
      title: "SafetyStock",
      href: "/inventory/safetyStock",
      icon: "info",
    },

    // {
    //   title: "Settings",
    //   href: "/hospital/settings",
    //   icon: "settings",
    // },
  ],
};

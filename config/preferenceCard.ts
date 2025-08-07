import { DataInsightsConfig, PageConfig } from "types";

interface SideBar {
  Information: string;
  PreferenceCard: string;
  Surgery: string;
  SurgerySchedule: string;
  Physician: string;
  PhysicianProtocol: string;
}
export const preferenceCardConfig: DataInsightsConfig = {
  mainNav: [
    {
      title: "Hospital",
      href: "/hospital",
    },
    {
      title: "Data Insights",
      href: "/dataInsights",
    },
    {
      title: "Inventory",
      href: "/inventory",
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
  tableDataConfig: [
    {
      id: 10,
      tableName: "SurgerySchedule",
      viewName: "",
      disabled: false,
      filtrableColumns: [
        {
          name: "search",
          type: "string",
          label: "Search",
          sort: { id: "id", desc: false },
          value: "",
          operator: [{ label: "equal", value: "EQUAL", selected: true }],
          tableName: "SurgerySchedule",
          description: "search in SurgerySchedule table",
        },
        {
          name: "date",
          type: "date",
          label: "Date",
          value: "",
          value2: "",
          operator: [
            { label: "equal", value: "EQUAL", selected: false },
            { label: "greater than", value: "GREATER_THAN", selected: true },
            { label: "less than", value: "LESS_THAN", selected: false },
            { label: "between", value: "BETWEEN", selected: false },
          ],
          tableName: "SurgerySchedule",
          description: "date for SurgerySchedule  table",
          options: [],
          isRequired: false,
          isDisabled: false,
          isSelected: false,
          isFilterable: true,
          isGroupable: false,
        },
      ],
    },
    {
      id: 12,
      tableName: "PreferenceCard",
      viewName: "",
      disabled: false,
      filtrableColumns: [
        {
          name: "search",
          type: "string",
          label: "Search",
          sort: { id: "id", desc: false },
          value: "",
          operator: [{ label: "equal", value: "EQUAL", selected: true }],
          tableName: "PreferenceCard",
          description: "search in PreferenceCard table",
        },
      ],
    },
    {
      id: 13,
      tableName: "PhysicianProtocol",
      viewName: "",
      disabled: true,
      filtrableColumns: [
        {
          name: "search",
          type: "string",
          label: "Search",
          sort: { id: "id", desc: false },
          value: "",
          operator: [{ label: "equal", value: "EQUAL", selected: true }],
          tableName: "PhysicianProtocol",
          description: "search in PhysicianProtocol table",
        },
      ],
    },
    {
      id: 14,
      tableName: "Physician",
      viewName: "",
      disabled: false,
      filtrableColumns: [
        {
          name: "search",
          type: "string",
          label: "Search",
          sort: { id: "id", desc: false },
          value: "",
          operator: [{ label: "equal", value: "EQUAL", selected: true }],
          tableName: "Physician",
          description: "search in Physician table",
        },
      ],
    },
    {
      id: 15,
      tableName: "Surgery",
      viewName: "",
      disabled: false,
      filtrableColumns: [
        {
          name: "search",
          type: "string",
          label: "Search",
          sort: { id: "id", desc: false },
          value: "",
          operator: [{ label: "equal", value: "EQUAL", selected: true }],
          tableName: "Surgery",
          description: "search in Surgery table",
        },
      ],
    },
  ],
};

export const ConfigPreferenceCard = (dictionary: SideBar, lang: string) => {
  const sidebarNav: PageConfig = {
    sidebarNav: [
      // {
      //   title: dictionary.Information,
      //   href: `/${lang}/preferenceCard/information`,
      //   icon: "info",
      // },
      {
        title: dictionary.SurgerySchedule,
        href: `/${lang}/internal/SurgerySchedule`,
        icon: "bookmarked",
      },
      {
        title: dictionary.Physician,
        href: `/${lang}/internal/Physician`,
        icon: "bookmarked",
      },
      {
        title: dictionary.Surgery,
        href: `/${lang}/internal/Surgery`,
        icon: "bookmarked",
      },
      {
        title: dictionary.PreferenceCard,
        href: `/${lang}/internal/PreferenceCard`,
        icon: "bookmarked",
      },
      {
        title: dictionary.PhysicianProtocol,
        href: `/${lang}/internal/PhysicianProtocol`,
        icon: "bookmarked",
      },
    ],
  };
  return sidebarNav;
};

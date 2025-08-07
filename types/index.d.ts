import { Icons } from "@/components/icons";
import { Message } from "ai/react/dist";
import { InventoryDataType } from "@/types/forecast";

export type Session = {
  id: string;
  active: boolean;
  expires_at: string;
  authenticated_at: string;
};

export type User = {
  oryID: string;
  email: string;
  state: string;
  firstName: string;
  lastName: string;
  role: string;
  sessions: Session;
};

export type NavItem = {
  title: string;
  href: string;
  disabled?: boolean;
};

export type MainNavItem = NavItem;

export type SidebarNavItem = {
  title: string;
  disabled?: boolean;
  external?: boolean;
  icon?: keyof typeof Icons;
} & (
  | {
      href: string;
      items?: never;
    }
  | {
      href?: string;
      items: NavLink[];
    }
);

export type SiteConfig = {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    twitter: string;
    github: string;
    website: string;
  };
};
export type Operator = {
  label: string;
  value: string;
  selected: boolean;
};
export type FiltrableColumns = {
  name: string;
  type: string;
  label: string;
  value: string;
  operator: Operator[];
  tableName: string;
  description: string;
};

export type AllTableDataConfig = {
  id: number;
  tableName: string;
  viewName: string;
  disabled: boolean;
  filtrableColumns: any[];
};

export type DocsConfig = {
  mainNav: MainNavItem[];
  sidebarNav: SidebarNavItem[];
};

export type MarketingConfig = {
  mainNav: MainNavItem[];
};

export type DashboardConfig = {
  mainNav: MainNavItem[];
  sidebarNav: SidebarNavItem[];
};

export type PageConfig = {
  sidebarNav: SidebarNavItem[];
};

export type DataInsightsConfig = {
  mainNav: MainNavItem[];
  tableDataConfig: AllTableDataConfig[];
};

export type SubscriptionPlan = {
  name: string;
  description: string;
  stripePriceId: string;
};

export type BdHospitalDto = {
  id: number;
  name: string;
  photo: string;
  description: string;
  consent: string;
};
export interface SafetyStockType {
  id: number;
  product_code: string;
  created: number;
  Descript: string;
  par_level: string;
  CurrentCost: string;
  DELTA_par_cost_current: string;
  DELTA_par_cost_min: string;
  DELTA_par_cost_max: string;
  suggested_par_level: string;
}
export interface InsertObject {
  aiResponse: { args: string; name: string };
  question?: string;
  responseFinale?: string;
  name?: string;
  args?: any;
  backend?: any;
  createdBy: string;
  chatId: string;
}

interface InventoryDetailsProps {
  InventoryDictonary: {
    product_code: string;
    average_lead_time: string;
    average_consumption: string;
    current_total_inventory: string;
    dc_inventory: string;
    store_inventory: string;
    t_minus_7: string;
    t_plus_7: string;
    t_minus_30: string;
    t_plus_30: string;
    actual_demand: string;
    quantity_to_order_next_30_days: string;
    quantity_to_receive_next_30_days: string;
    dioh: string;
    user_defined_safety_stock: string;
    user_sent_safety_stock: string;
    par_level: string;
    suggested_par_level: string;
    item_desc: string;
    qoh: string;
    on_order: string;
    SafetyStock: string;
    MinOrderQty: string;
    Classification_ABC: string;
    d_cost_min: string;
    d_cost_max: string;
    item_cost_min: string;
    item_cost_max: string;
    DELTA_par: string;
    CurrentCost: string;
    DELTA_par_cost_min: string;
    DELTA_par_cost_max: string;
    DELTA_par_vchr_cost_min: string;
    DELTA_par_vchr_cost_max: string;
    DELTA_par_cost_current: string;
    site: string;
  };
  DataInventory: InventoryDataType;
  hospitaltype: string;
}

export type TableTranslation = {
  total: string;
};
type ProductType = {
  id: number;
  INV_ITEM_ID: string;
  Active: string;
  DESCR254_MIXED: null | string;
  NAME1: string;
  Total: null | number;
  UNIT_OF_MEASURE: string;
  VENDOR_ID: null | string;
  tags: Tags[]; // You can specify a more specific type for tags if needed
};
export interface Tags {
  id: string;
  name: string;
  description: string;
  background_color: string;
  text_color: string;
}
export interface DictonaryColumns {
  id: string;
  NAME1: string;
  INV_ITEM_ID: string;
  VENDOR_ID: string;
  UNIT_OF_MEASURE: string;
  Active: string;
  tags: string;
  Actions: string;
  Historyandforecast: string;
}
export type ApiResponse = {
  data: any[];
  meta: {
    page: number;
    take: number;
    itemCount: number;
    pageCount: number;
    hasPreviousPage: boolean;
    hasNextPage: boolean;
  };
};

// Generate a map of message role to text color
export const roleToColorMap: Record<Message["role"], string> | any = {
  system: "red",
  user: "black",
  function: "blue",
  assistant: "green",
};

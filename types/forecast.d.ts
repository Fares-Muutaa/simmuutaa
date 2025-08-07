// async function getData(): Promise<Payment[]> {
//   // Fetch data from your API here.
//   return forecast;
//   // ...
// }
import { Locale } from "@/i18n-config";
import { BdHospitalDto } from "@/types/index";

export interface Tag {
  name: string;
  color: string;
}

export interface Tags {
  id: string;
  name: string;
  description: string;
  background_color: string;
  text_color: string;
}

export interface ProductDetails {
  ProductId: string;
  domain: string;
  userId: string;
  sessionId: string;
  hospitaltype: string;
  DataInventory?: InventoryDataType | any;
  ReplenishmentData?: ReplenishmentDataType | any;
  ReplenishmentDictonary: {
    cummulativeSuggestedOrder: string;
    projected_on_hand: string;
    net_requirements: string;
    ending_inventory: string;
    missing_quantity_to_ss: string;
    planned_receipts: string;
    required_quantity: string;
    suggested_order_quantity: string;
    required_order_quantity: string;
    planned_forecast: string;
    mse: string;
    actual_mean_square_difference: string;
    product_id: string;
    product_code: string;
    SS: string;
    ComputedLeadTime: string;
    MinOrderQty: string;
    SuggestedOrderQtyMinOrderQty: string;
    ProjectedOnHandSOQ: string;
    PlannedReceiptsSOQ: string;
    EndingInventorySOQ: string;
    NetRequirementsSOQ: string;
    RequiredQtySOQ: string;
    MissingQtytoSSSOQ: string;
    SuggestedOrderQtyRegularOrders: string;
    SuggestedOrderQtyMinOrderQtySOQ: string;
    site: string;
    date: string;
  };
  ProductDetailsDictonary: {
    Productinformation: string;
    ProductDetails: string;
    MoreDetails: string;
    Code: string;
    Name: string;
    Unit: string;
    Tags: string;
    ExportForecast: string;
    Exportcsv: string;
    Export: string;
    PleaseWait: string;
    HistoricalData: string;
    Presenthistoricaldata: string;
    CumulativeForecast: string;
    CumulativeForecastDetails: string;
    General: string;
    Inventorys: string;
    Inventoryinformation: string;
    InventoryinformationDetails: string;
    ReplenishmentsInformations: string;
    ReplenishmentsInformationsDetails: string;
    Replenishments: string;
    NoReplenishments: string;
    NoInventory: string;
    NoForecast: string;
    MoreInfo: string;
    cost: string;
    [key: string]: any;
  };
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
    DELTA_par_cost_min: string;
    CurrentCost: string;
    DELTA_par_cost_max: string;
    DELTA_par_vchr_cost_min: string;
    DELTA_par_vchr_cost_max: string;
    DELTA_par_cost_current: string;
    site: string;
  };
  dictonary: {
    Page: string;
    Forecast: string;
    Rowsperpage: string;
    of: string;
    View: string;
    Togglecolumns: string;
    Date: string;
    Actual: string;
    PreferenceCardForecast: string;
    Range: string;
  };
  PreferenceCardForecast: PreferenceCardForecast[];
  locale: Locale;
  chartDictonary: {
    Actual: string;
    Forecast: string;
    PreferenceCardForecast: string;
    ParLevel: string;
    SuggestedParLevel: string;
    SuggestedOrderQty: string;
    SuggestedOrderQtyRegularOrders: string;
    Consumption: string;
    LowerForecast: string;
    UpperForecast: string;
  };
  tagDictonary: {
    [key: string]: string;
  };
  Site?: string;
  ReplenishmentDatas: any[];
  dataHospitalsubhealth?: BdHospitalDto[] | null;
}

export interface Hospital {
  id: number;
  name: string;
  description?: string;
  subdomain: string;
  logo?: string;
  font?: string;
  image?: string;
  imageBlurHash?: string;
  message404?: string;
  created: Date;
  modified: Date;
  dbEnvPath?: string;
  AIDescription?: string;
  country?: string;
  subset?: string;
  ORY_SDK_URL?: string;
  OPENAI_API_KEY?: string;
  type?: string;
}
export interface InventoryDataType {
  product_code: string;
  average_lead_time: number;
  average_consumption: number;
  Current_total_inventory: number;
  dc_inventory: number;
  store_inventory: number;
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
  DELTA_par_cost: string;
  qoh: string;
  on_order: number;
  safety_stock: number;
  min_order_qty: number;
  Classification_ABC: number;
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
}

// Example usage:
export interface ReplenishmentDataType {
  ProjectedOnHand: string;
  NetRequirements: string;
  EndingInventory: string;
  MissingQtyToSS: string;
  PlannedReceipts: string;
  RequiredQty: string;
  SuggestedOrderQty: string;
  required_order_quantity: string;
  planned_forecast: string;
  mse: string;
  product_id: string;
  ProductCode: string;
  SS: string;
  ComputedLeadTime: string;
  MinOrderQty: string;
  SuggestedOrderQtyMinOrderQty: string;
  ProjectedOnHandSOQ: string;
  PlannedReceiptsSOQ: string;
  EndingInventorySOQ: string;
  NetRequirementsSOQ: string;
  RequiredQtySOQ: string;
  MissingQtytoSSSOQ: string;
  SuggestedOrderQtyRegularOrders: string;
  SuggestedOrderQtyMinOrderQtySOQ: string;
  site: string;
  Date: string;
  actual_mean_square_difference: string;
  Current_total_inventory: string;
  item_desc: string;
  qoh: string;
  on_order: string;
}

export type PreferenceCardForecast = {
  id: number;
  created: Date;
  updated_at: Date;
  grm_original: string;
  date: Date; // Make sure it matches the nullable definition in the entity
  quantity: string;
};

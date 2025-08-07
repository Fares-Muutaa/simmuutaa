import { FC } from "react";
import { Label } from "ui";
import { InventoryDetailsProps } from "@/types";

const InventoryDetails: FC<InventoryDetailsProps> = ({
  InventoryDictonary,
  DataInventory,
  hospitaltype,
}) => {
  return (
    <div>
      <div className="grid grid-cols-3 gap-4 gap-y-8">
        {DataInventory?.product_code ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.product_code} :{" "}
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {hospitaltype === "provider"
                ? "5393310"
                : DataInventory.product_code}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory.actual_demand ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.actual_demand} :{" "}
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.actual_demand}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory.average_lead_time ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.average_lead_time} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.average_lead_time}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.average_consumption ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.average_consumption} :{" "}
            </Label>
            <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
              {/*{DataInventory.average_consumption}*/}
              {DataInventory?.average_consumption}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.Current_total_inventory ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.current_total_inventory} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.Current_total_inventory}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.dc_inventory ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.dc_inventory} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory?.dc_inventory}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.store_inventory ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.store_inventory} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.store_inventory}
            </small>
          </div>
        ) : (
          ""
        )}

        {DataInventory?.t_minus_7 ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.t_minus_7} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.t_minus_7}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.t_plus_7 ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.t_plus_7} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory?.t_plus_7}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.t_minus_30 ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.t_minus_30} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
              {/*{DataInventory.t_minus_30}*/}
              {DataInventory?.t_minus_30}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.t_plus_30 ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.t_plus_30} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
              {/*{DataInventory.t_plus_30}*/}
              {DataInventory.t_plus_30}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.quantity_to_order_next_30_days ? (
          <div className="flex flex-row space-y-4">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.quantity_to_order_next_30_days}:
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory?.quantity_to_order_next_30_days}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.quantity_to_receive_next_30_days ? (
          <div className="flex flex-row space-y-4">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.quantity_to_receive_next_30_days} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
              {/*{DataInventory.quantity_to_receive_next_30_days}*/}
              {DataInventory?.quantity_to_receive_next_30_days}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.dioh ? (
          <div className="flex flex-row ">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.dioh} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
              {/*{DataInventory.dioh}*/}
              {DataInventory?.dioh}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.user_defined_safety_stock ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.user_defined_safety_stock} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.user_defined_safety_stock}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.user_sent_safety_stock ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.user_sent_safety_stock} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.user_sent_safety_stock}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.par_level ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.par_level}:
            </Label>
            <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.par_level}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.suggested_par_level ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.suggested_par_level} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.suggested_par_level}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.["safety_stock"] ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.SafetyStock} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory["safety_stock"]}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.qoh ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.qoh} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.qoh}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.on_order ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.on_order} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.on_order}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.["min_order_qty"] ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.MinOrderQty} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory["min_order_qty"]}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.Classification_ABC ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.Classification_ABC} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.Classification_ABC}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.d_cost_min ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.d_cost_min} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.d_cost_min}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.d_cost_max ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.d_cost_max} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.d_cost_max}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.item_cost_min ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.item_cost_min} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.item_cost_min}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.item_cost_max ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.item_cost_max} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.item_cost_max}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.DELTA_par_cost_min ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.DELTA_par_cost_min} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.DELTA_par_cost_min}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.DELTA_par ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.DELTA_par} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.DELTA_par}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.DELTA_par_cost_max ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.DELTA_par_cost_max} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.DELTA_par_cost_max}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.DELTA_par_vchr_cost_min ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.DELTA_par_vchr_cost_min} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.DELTA_par_vchr_cost_min}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.DELTA_par_vchr_cost_max ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.DELTA_par_vchr_cost_max} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.DELTA_par_vchr_cost_max}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.DELTA_par_cost_current ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.DELTA_par_cost_current} :
            </Label>
            <small className="basis-1/4 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.DELTA_par_cost_current}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.item_desc ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {hospitaltype === "provider"
                ? "Substitute description"
                : InventoryDictonary.item_desc}{" "}
              :
            </Label>
            <small className="basis-1/2 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {hospitaltype === "provider"
                ? "GlidePath™ Long-Term Hemodialysis Catheter · 14.5F, Straight, Standard Kit, 31cm"
                : DataInventory.item_desc}
            </small>
          </div>
        ) : (
          ""
        )}
        {DataInventory?.site ? (
          <div className="flex flex-row">
            <Label htmlFor="name" className="basis-1/2">
              {InventoryDictonary.site} :
            </Label>
            <small className="basis-1/3 pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
              {DataInventory.site}
            </small>
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default InventoryDetails;

import { FC, useState } from "react";
import { Label, Switch } from "ui";
import { ReplenishmentDataType } from "@/types/forecast";

interface ReplenishmentDetailsProps {
  ReplenishmentData: ReplenishmentDataType;
  ReplenishmentDictonary: {
    product_id: string;
    product_code: string;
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
    mse: string;
    date: string;
    actual_mean_square_difference: string;
  };
  handleSwitchChange: (checked: boolean) => void;
  cummulativeSuggestedOrder: boolean;
  setCummulativeSuggestedOrder: (value: boolean) => void;
}

const ReplenishmentDetails: FC<ReplenishmentDetailsProps> = ({
  ReplenishmentData,
  ReplenishmentDictonary,
  handleSwitchChange,
  cummulativeSuggestedOrder,
  setCummulativeSuggestedOrder,
}) => {
  return (
    <div className="flex justify-start flex-col items-center">
      <div className="flex w-full justify-start items-center mb-4 space-x-2">
        <Switch
          checked={cummulativeSuggestedOrder}
          onCheckedChange={handleSwitchChange}
        />
        <div className="flex-1 space-y-1">
          {/* <p className="text-sm font-medium leading-none">
              Push Notifications
            </p> */}
          <p className="text-sm text-muted-foreground">
            {ReplenishmentDictonary.cummulativeSuggestedOrder}
          </p>
        </div>
        {/* <Switch checked={checked} onCheckedChange={handleSwitchChange} /> */}
      </div>
      {cummulativeSuggestedOrder ? (
        <div className="grid grid-cols-3 gap-4 gap-y-8">
          {ReplenishmentData?.ProductCode ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.product_code} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.ProductCode}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.ProjectedOnHandSOQ ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.ProjectedOnHandSOQ} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.ProjectedOnHandSOQ}
              </small>
            </div>
          ) : (
            ""
          )}

          {ReplenishmentData?.PlannedReceiptsSOQ ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.PlannedReceiptsSOQ} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.PlannedReceiptsSOQ}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.EndingInventorySOQ ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.EndingInventorySOQ} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.EndingInventorySOQ}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.NetRequirementsSOQ ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.NetRequirementsSOQ} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.NetRequirementsSOQ}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.RequiredQtySOQ ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.RequiredQtySOQ} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.RequiredQtySOQ}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.MissingQtytoSSSOQ ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.MissingQtytoSSSOQ} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.MissingQtytoSSSOQ}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.SuggestedOrderQtyRegularOrders ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.SuggestedOrderQtyRegularOrders} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.SuggestedOrderQtyRegularOrders}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.SuggestedOrderQtyMinOrderQtySOQ ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.SuggestedOrderQtyMinOrderQtySOQ} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.SuggestedOrderQtyMinOrderQtySOQ}
              </small>
            </div>
          ) : (
            ""
          )}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4 gap-y-8">
          {ReplenishmentData?.ProductCode ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.product_code} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.ProductCode}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.ProjectedOnHand ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.projected_on_hand} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.ProjectedOnHand}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData.NetRequirements ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.net_requirements} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.NetRequirements}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.EndingInventory ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.ending_inventory} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.EndingInventory}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.MissingQtyToSS ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.missing_quantity_to_ss} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.MissingQtyToSS}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.PlannedReceipts ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.planned_receipts} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.PlannedReceipts}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.RequiredQty ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.required_quantity} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.RequiredQty}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.SuggestedOrderQty ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.suggested_order_quantity}:{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.SuggestedOrderQty}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.SS ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.SS}:{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.SS}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.ComputedLeadTime ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.ComputedLeadTime}:{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.ComputedLeadTime}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.MinOrderQty ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.MinOrderQty}:{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.MinOrderQty}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.SuggestedOrderQtyMinOrderQty ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.SuggestedOrderQtyMinOrderQty} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.SuggestedOrderQtyMinOrderQty}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.site ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.site} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {ReplenishmentData.site}
              </small>
            </div>
          ) : (
            ""
          )}
          {ReplenishmentData?.Date ? (
            <div className="flex flex-row">
              <Label htmlFor="name" className="basis-1/2">
                {ReplenishmentDictonary.date} :{" "}
              </Label>
              <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">
                {new Date(ReplenishmentData.Date).toLocaleDateString()}
              </small>
            </div>
          ) : (
            ""
          )}
          {/*<div className="flex flex-row">*/}
          {/*  <Label htmlFor="name" className="basis-1/2">*/}
          {/*    {ReplenishmentDictonary.actual_mean_square_difference}:{" "}*/}
          {/*  </Label>*/}
          {/*  <small className="basis-1/4 pl-2 text-sm  font-medium leading-none text-gray-600 dark:text-white">*/}
          {/*    {ReplenishmentData.actual_mean_square_difference}*/}
          {/*  </small>*/}
          {/*</div>*/}
        </div>
      )}
    </div>
  );
};

export default ReplenishmentDetails;

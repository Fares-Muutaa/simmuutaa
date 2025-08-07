import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import * as React from "react";

interface Tags {
  id: string;
  name: string;
  description: string;
  background_color: string;
  text_color: string;
}

export default function ProductDetailsCard({
  ProductDetailsDictonary,
  tagDictonary,
  currentProduct,
  tags,
  hospitaltype,
}: any) {
  return (
    <div className="grid grid-cols-3 gap-4 gap-y-8">
      {currentProduct?.INV_ITEM_ID ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="code" className="basis-1/2">
            {ProductDetailsDictonary.Code}{" "}
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            {hospitaltype === "provider"
              ? "5393230"
              : currentProduct?.INV_ITEM_ID}
          </small>
        </div>
      ) : (
        ""
      )}
      {currentProduct?.DESCR254_MIXED ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="name" className="basis-1/2">
            {ProductDetailsDictonary.Name}{" "}
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            {hospitaltype === "provider"
              ? "GlidePath™ Long-Term Hemodialysis Catheter · 14.5F, Straight, Standard Kit, 23cm"
              : currentProduct?.DESCR254_MIXED}
          </small>
        </div>
      ) : (
        ""
      )}
      {currentProduct?.type ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="type" className="basis-1/2">
            {ProductDetailsDictonary.type}
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            {currentProduct?.type}
          </small>
        </div>
      ) : (
        ""
      )}
      {currentProduct?.subType ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="subType" className="basis-1/2">
            {ProductDetailsDictonary.subType}
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            {currentProduct?.subType}
          </small>
        </div>
      ) : (
        ""
      )}
      {currentProduct?.UNIT_OF_MEASURE ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="unit" className="basis-1/2">
            {ProductDetailsDictonary.Unit}
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            {currentProduct?.UNIT_OF_MEASURE}
          </small>
        </div>
      ) : (
        ""
      )}
      {currentProduct?.avgCost ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="avgCost" className="basis-1/2">
            {ProductDetailsDictonary.avgCost}
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            {currentProduct?.avgCost}
          </small>
        </div>
      ) : (
        ""
      )}
      {currentProduct?.cost ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="avgCost" className="basis-1/2">
            {ProductDetailsDictonary.cost}
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            ${currentProduct?.cost}
          </small>
        </div>
      ) : (
        ""
      )}
      {currentProduct?.avgLeadTime ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="avgLeadTime" className="basis-1/2">
            {ProductDetailsDictonary.avgLeadTime}
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            {currentProduct?.avgLeadTime}
          </small>
        </div>
      ) : (
        ""
      )}
      {currentProduct?.nbOfUse ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="nbOfUse" className="basis-1/2">
            {ProductDetailsDictonary.nbOfUse}
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            {currentProduct?.nbOfUse}
          </small>
        </div>
      ) : (
        ""
      )}
      {currentProduct?.distributionUnit ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="distributionUnit" className="basis-1/2">
            {ProductDetailsDictonary.distributionUnit}
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            {currentProduct?.distributionUnit}
          </small>
        </div>
      ) : (
        ""
      )}
      {currentProduct?.orderUnit ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="orderUnit" className="basis-1/2">
            {ProductDetailsDictonary.orderUnit}
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            {currentProduct?.orderUnit}
          </small>
        </div>
      ) : (
        ""
      )}
      {currentProduct?.statisticUnit ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="statisticUnit" className="basis-1/2">
            {ProductDetailsDictonary.statisticUnit}
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            {currentProduct?.statisticUnit}
          </small>
        </div>
      ) : (
        ""
      )}
      {currentProduct?.size ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="size" className="basis-1/2">
            {ProductDetailsDictonary.size}
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            {currentProduct?.size}
          </small>
        </div>
      ) : (
        ""
      )}
      {currentProduct?.replenishmentStrategy ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="replenishmentStrategy" className="basis-1/2">
            {ProductDetailsDictonary.replenishmentStrategy}
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            {currentProduct?.replenishmentStrategy}
          </small>
        </div>
      ) : (
        ""
      )}

      {currentProduct?.conversionCoefficient ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="conversionCoefficient" className="basis-1/2">
            {ProductDetailsDictonary.conversionCoefficient}
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            {currentProduct?.conversionCoefficient}
          </small>
        </div>
      ) : (
        ""
      )}

      {currentProduct?.tagIds?.length ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="tagIds" className="basis-1/2">
            {ProductDetailsDictonary.Tags}{" "}
          </Label>
          <div className={"inline"} id="tagIds">
            {currentProduct?.tagIds
              ?.filter((it: any) => it !== null)
              ?.map((tagId: number, id: number) => {
                const tag: any = tags.find((tag: any) => tag.id === tagId);
                if (!tag) {
                  return <div key={id}></div>;
                }
                const TranslateTag = tagDictonary[tag?.name] || tag?.name;
                return (
                  <Badge
                    key={tagId}
                    className={`mb-2 mr-2 w-fit ${tag?.background_color}`}
                  >
                    {TranslateTag}
                  </Badge>
                );
              })}
          </div>
        </div>
      ) : (
        ""
      )}

      {currentProduct?.supplierNames?.length && (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="supplier">{ProductDetailsDictonary.suppliers} </Label>
          <div className={"inline"} id="supplier">
            {currentProduct?.supplierNames
              ?.filter((it: any) => it !== null)
              ?.map((supplier: number, id: number) => {
                return (
                  <Badge
                    key={id}
                    className={`mb-2 mr-2 w-fit bg-blue-950 dark:text-white`}
                  >
                    {supplier}
                  </Badge>
                );
              })}
          </div>
        </div>
      )}

      {currentProduct?.Active ? (
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="unit" className="basis-1/2">
            Active
          </Label>
          <small className="pl-2 text-sm font-medium leading-none text-gray-600 dark:text-white">
            {currentProduct?.Active}
          </small>
        </div>
      ) : (
        ""
      )}
    </div>
  );
}

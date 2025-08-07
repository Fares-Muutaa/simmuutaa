import {Card, CardContent, CardDescription, CardHeader, CardTitle,} from "@/components/ui/card";
import {DollarSignIcon} from "lucide-react";
import * as React from "react";

interface DialogGroupProps {
  invType?: string;
  site?: string;
  dictionnary: any;
  CostReducing: any;
  CostReducingRate: any;
  CostIncrease: any;
  CostIncreaseRate: any;
  CostOverAll: any;
  CostOverAllRate: any;
  QuantityReducing: any;
  QuantityReducingRate: any;
}

export function CardCost({
  CostReducing,
  CostReducingRate,
  CostOverAll,
  CostOverAllRate,
  CostIncrease,
  CostIncreaseRate,
  QuantityReducing,
  QuantityReducingRate,
  invType,
  site,
  dictionnary,
}: Readonly<DialogGroupProps>) {
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
      <CostCardModel
        titleMessage={dictionnary.TotalCostReducing}
        title={`$ ${-CostReducing}`}
        description={`${parseFloat(CostReducingRate).toFixed(2)}%`}
        descMessage={dictionnary.fromTheCurrentSituation}
        dictionnary={dictionnary}
        site={site}
        invType={invType}
        icon={<DollarSignIcon className="mx-2 h-[30px] w-[30px]" />}
      />
      <CostCardModel
        dictionnary={dictionnary}
        titleMessage={dictionnary.TotalCostIncrease}
        title={`$ ${-CostIncrease}`}
        description={`${parseFloat(CostIncreaseRate).toFixed(2)}%`}
        descMessage={dictionnary.fromTheCurrentSituation}
        site={site}
        invType={invType}
        icon={<DollarSignIcon className="mx-2 h-[30px] w-[30px]" />}
      />
      <CostCardModel
        dictionnary={dictionnary}
        titleMessage={dictionnary.TotalCostOverAll}
        title={`$ ${CostOverAll}`}
        description={`${parseFloat(CostOverAllRate).toFixed(2)}%`}
        descMessage={dictionnary.fromTheCurrentSituation}
        site={site}
        invType={invType}
        icon={<DollarSignIcon className="mx-2 h-[30px] w-[30px]" />}
      />
      {/*<CostCardModel*/}
      {/*    titleMessage={"Total Quantity Reducing"}*/}
      {/*    title={QuantityReducing}*/}
      {/*    description={`${parseFloat(QuantityReducingRate).toFixed(2)}%`}*/}
      {/*    descMessage={dictionnary.fromTheCurrentSituation}*/}
      {/*    BasedOn={"Based on"}*/}
      {/*    site={site}*/}
      {/*    icon={<Activity className="mx-2 h-[30px] w-[30px]"/>}*/}
      {/*/>*/}
    </div>
  );
}

export const CostCardModel = ({
  titleMessage,
  title,
  description,
  descMessage,
  site,
  invType,
  dictionnary,
  icon,
}: any) => {
  return (
    <Card className="h-full w-full">
      <CardHeader>
        <div className="flex justify-between space-x-4">
          <p className="w-full text-xl font-medium leading-none tracking-tight">
            {titleMessage} {/*{invType &&*/}
            {/*    <>*/}
            {/*        <span className="font-bold">{invType}</span> {" "} for {" "}*/}
            {/*    </>}*/}
            {/*{site &&*/}
            {/*    <span*/}
            {/*        className="font-bold">{site}</span>}*/}
          </p>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <form>
          <div className="grid w-full items-center gap-4">
            <div className="flex justify-normal">
              <CardTitle className="font-black">
                {title?.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1 ")}
              </CardTitle>
            </div>
            <div className="flex flex-row justify-normal">
              <CardDescription className="flex flex-col items-start justify-start">
                <div>
                  {invType && (
                    <>
                      <span className="font-bold">{invType}</span>{" "}
                      {dictionnary.for}{" "}
                    </>
                  )}
                  {site && <span className="font-bold">{site}</span>}
                </div>
                <div>
                  <span className="font-black">{description}</span>{" "}
                  {descMessage}
                </div>
              </CardDescription>
              <CardDescription></CardDescription>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

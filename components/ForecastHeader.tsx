import { Toggle } from "@/components/ui/toggle";
import {
  addFavoriteProduct,
  deleteFavoriteProduct,
  isFavoriteProds,
} from "@/utils/api";
import {
  BookOpenCheck,
  Database,
  FileSearch,
  FileText,
  Image,
  LineChart,
  Star,
  StarOff,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { downloadCsv, downloadScreenshot, currentDate } from "@/utils";
import * as React from "react";
import { useEffect, useState } from "react";
import { DepartementSelection } from "@/components/DepartementSelection";

function FavoriteStatus(isActive: boolean) {
  if (isActive) {
    return <Star className="h-6 w-6 text-amber-400" />;
  } else {
    return <StarOff className="h-6 w-6" />;
  }
}

export default function ForecastHeader({
  domain,
  id_product,
  site_prod,
  currentProduct,
  DataInventory,
  ReplenishmentData,
  forecast,
  forecastcfg,
  hospitaltype,
  selectedSite,
  productImageRef,
  forecastImageRef,
  analysisImageRef,
  ProductDetailsDictonary,
  forecastMetrics,
  locale,
  startingDate,
}: any) {
  const [addAsFavoriteProds, setAddAsFavoriteProds] = useState<boolean>(false);
  const userIdForFetch: any =
    typeof window !== "undefined" ? localStorage.getItem("userId") : "";
  const [open, setOpen] = useState<boolean>(false);
  const prodFileId = productImageRef?.current?.attributes?.id?.nodeValue;
  const forecastFileId = forecastImageRef?.current?.attributes?.id?.nodeValue;
  const isEmptyInventory = Object.keys(DataInventory).length === 0;
  const isEmptyReplenishments = Object.keys(ReplenishmentData).length === 0;
  //Data To Download
  let dataToDownload = forecast.filter(
    (item: any) =>
      item.product === id_product &&
      new Date(item.date) > new Date(startingDate),
  );

  useEffect(() => {
    isFavoriteProds(id_product, domain, userIdForFetch).then((res: boolean) => {
      setAddAsFavoriteProds(res);
    });
  }, [id_product, userIdForFetch]);

  return (
    <div className="flex flex-row items-center justify-start">
      <Toggle
        pressed={addAsFavoriteProds}
        onPressedChange={(value) => {
          if (value) {
            addFavoriteProduct(
              { prodId: id_product, userId: userIdForFetch },
              domain,
            );
          } else {
            deleteFavoriteProduct(id_product, domain, userIdForFetch);
          }
          setAddAsFavoriteProds(value);
        }}
        aria-label="Toggle italic"
      >
        {FavoriteStatus(addAsFavoriteProds)}
      </Toggle>
      <DepartementSelection
        domain={domain}
        locale={locale}
        id_product={id_product}
        site_prod={site_prod}
        forecastcfg={forecastcfg}
        hospitaltype={hospitaltype}
        selectedSite={selectedSite}
      />
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger
          className="outline-none"
          onPointerOverCapture={() => {
            setOpen(!open);
          }}
          onClick={() => {
            setOpen(!open);
          }}
          asChild
        >
          <Button className="mx-5 w-40 dark:text-white">
            {ProductDetailsDictonary.Export}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="mr-40 w-[300px]"
          onPointerOverCapture={() => {
            setOpen(true);
          }}
          onPointerOutCapture={() => {
            setOpen(false);
          }}
        >
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <Database className="mr-2 h-4 w-4" />
              <span>{ProductDetailsDictonary.All}</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent className="mx-2">
                <DropdownMenuItem
                  onClick={() => {
                    downloadCsv(
                      dataToDownload,
                      `${ProductDetailsDictonary.Forecasts}_${id_product}_${currentDate}`,
                    );
                    if (forecastMetrics?.length && forecastMetrics?.[0]) {
                      downloadCsv(
                        forecastMetrics,
                        `${ProductDetailsDictonary.ForecastMetricsTitle.split(
                          " ",
                        ).join("_")}_${id_product}_${currentDate}`,
                      );
                    }
                    if (
                      prodFileId?.includes(
                        ProductDetailsDictonary.Productinformation?.split(
                          " ",
                        ).join("_"),
                      )
                    ) {
                      downloadCsv(
                        [currentProduct],
                        `${ProductDetailsDictonary.Productinformation}_${id_product}_${currentDate}`,
                      );
                    } else if (
                      prodFileId?.includes(
                        ProductDetailsDictonary.Inventoryinformation?.split(
                          " ",
                        ).join("_"),
                      ) &&
                      !isEmptyInventory
                    ) {
                      downloadCsv(
                        [DataInventory],
                        `${ProductDetailsDictonary.Inventoryinformation}_${id_product}_${currentDate}`,
                      );
                    } else if (
                      prodFileId?.includes(
                        ProductDetailsDictonary.ReplenishmentsInformations?.split(
                          " ",
                        ).join("_"),
                      ) &&
                      !isEmptyReplenishments
                    ) {
                      downloadCsv(
                        [ReplenishmentData],
                        `${ProductDetailsDictonary.ReplenishmentsInformations}_${id_product}_${currentDate}`,
                      );
                    }
                  }}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  <span>{ProductDetailsDictonary.AsCSV}</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    downloadScreenshot(forecastImageRef);
                    forecastMetrics?.length &&
                      forecastMetrics?.[0] &&
                      downloadScreenshot(analysisImageRef);
                    if (
                      prodFileId?.includes(
                        ProductDetailsDictonary.Productinformation?.split(
                          " ",
                        ).join("_"),
                      ) ||
                      (prodFileId?.includes(
                        ProductDetailsDictonary.Inventoryinformation?.split(
                          " ",
                        ).join("_"),
                      ) &&
                        !isEmptyInventory) ||
                      (prodFileId?.includes(
                        ProductDetailsDictonary.ReplenishmentsInformations?.split(
                          " ",
                        ).join("_"),
                      ) &&
                        !isEmptyReplenishments)
                    ) {
                      downloadScreenshot(productImageRef);
                    }
                  }}
                >
                  <Image className="mr-2 h-4 w-4" />
                  <span>{ProductDetailsDictonary.AsImage}</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <LineChart className="mr-2 h-4 w-4" />
              <span>
                {forecastFileId?.includes(
                  ProductDetailsDictonary.HistoricalData?.split(" ").join("_"),
                )
                  ? ProductDetailsDictonary.HistoricalData
                  : forecastFileId?.includes(
                        ProductDetailsDictonary.CumulativeForecast?.split(
                          " ",
                        ).join("_"),
                      )
                    ? ProductDetailsDictonary.CumulativeForecast
                    : ProductDetailsDictonary.HistoricalData}
              </span>
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent className="mx-2">
                <DropdownMenuItem
                  onClick={() =>
                    downloadCsv(
                      dataToDownload,
                      `${ProductDetailsDictonary.Forecasts}_${id_product}_${currentDate}`,
                    )
                  }
                >
                  <FileText className="mr-2 h-4 w-4" />
                  <span>{ProductDetailsDictonary.AsCSV}</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => downloadScreenshot(forecastImageRef)}
                >
                  <Image className="mr-2 h-4 w-4" />
                  <span>{ProductDetailsDictonary.AsImage}</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
          {forecastMetrics?.length && forecastMetrics?.[0] ? (
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <FileSearch className="mr-2 h-4 w-4" />
                <span>{ProductDetailsDictonary.ForecastAnalysis}</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent className="mx-2">
                  <DropdownMenuItem
                    onClick={() =>
                      downloadCsv(
                        forecastMetrics,
                        `${ProductDetailsDictonary.ForecastMetricsTitle.split(
                          " ",
                        ).join("_")}_${id_product}_${currentDate}`,
                      )
                    }
                  >
                    <FileText className="mr-2 h-4 w-4" />
                    <span>{ProductDetailsDictonary.AsCSV}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => downloadScreenshot(analysisImageRef)}
                  >
                    <Image className="mr-2 h-4 w-4" />
                    <span>{ProductDetailsDictonary.AsImage}</span>
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          ) : (
            ""
          )}
          <DropdownMenuSub>
            <DropdownMenuSubTrigger
              disabled={(() => {
                if (
                  (prodFileId?.includes(
                    ProductDetailsDictonary.Inventoryinformation?.split(
                      " ",
                    ).join("_"),
                  ) &&
                    isEmptyInventory) ||
                  (prodFileId?.includes(
                    ProductDetailsDictonary.ReplenishmentsInformations?.split(
                      " ",
                    ).join("_"),
                  ) &&
                    isEmptyReplenishments)
                ) {
                  return true;
                }
              })()}
            >
              <BookOpenCheck className="mr-2 h-4 w-4" />
              <span>
                {prodFileId?.includes(
                  ProductDetailsDictonary.Productinformation?.split(" ").join(
                    "_",
                  ),
                )
                  ? ProductDetailsDictonary.Productinformation
                  : prodFileId?.includes(
                        ProductDetailsDictonary.Inventoryinformation?.split(
                          " ",
                        ).join("_"),
                      )
                    ? ProductDetailsDictonary.Inventoryinformation
                    : prodFileId?.includes(
                          ProductDetailsDictonary.ReplenishmentsInformations?.split(
                            " ",
                          ).join("_"),
                        )
                      ? ProductDetailsDictonary.ReplenishmentsInformations
                      : ProductDetailsDictonary.Productinformation}
              </span>
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent className="mx-2">
                <DropdownMenuItem
                  onClick={() => {
                    if (
                      prodFileId?.includes(
                        ProductDetailsDictonary.Productinformation?.split(
                          " ",
                        ).join("_"),
                      )
                    ) {
                      downloadCsv(
                        [currentProduct],
                        `${ProductDetailsDictonary.Productinformation}_${id_product}_${currentDate}`,
                      );
                    } else if (
                      prodFileId?.includes(
                        ProductDetailsDictonary.Inventoryinformation?.split(
                          " ",
                        ).join("_"),
                      ) &&
                      !isEmptyInventory
                    ) {
                      downloadCsv(
                        [DataInventory],
                        `${ProductDetailsDictonary.Inventoryinformation}_${id_product}_${currentDate}`,
                      );
                    } else if (
                      prodFileId?.includes(
                        ProductDetailsDictonary.ReplenishmentsInformations?.split(
                          " ",
                        ).join("_"),
                      ) &&
                      !isEmptyReplenishments
                    ) {
                      downloadCsv(
                        [ReplenishmentData],
                        `${ProductDetailsDictonary.ReplenishmentsInformations}_${id_product}_${currentDate}`,
                      );
                    }
                  }}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  <span>{ProductDetailsDictonary.AsCSV}</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    if (
                      prodFileId?.includes(
                        ProductDetailsDictonary.Productinformation?.split(
                          " ",
                        ).join("_"),
                      ) ||
                      (prodFileId?.includes(
                        ProductDetailsDictonary.Inventoryinformation?.split(
                          " ",
                        ).join("_"),
                      ) &&
                        !isEmptyInventory) ||
                      (prodFileId?.includes(
                        ProductDetailsDictonary.ReplenishmentsInformations?.split(
                          " ",
                        ).join("_"),
                      ) &&
                        !isEmptyReplenishments)
                    ) {
                      downloadScreenshot(productImageRef);
                    }
                  }}
                >
                  <Image className="mr-2 h-4 w-4" />
                  <span>{ProductDetailsDictonary.AsImage}</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

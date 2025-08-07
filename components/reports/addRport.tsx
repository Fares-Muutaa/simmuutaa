"use client";

import { CreateButton } from "@/components/create-button";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { Icons } from "@/components/icons";
import { CustomFacetedFilter } from "@/components/reports/custom-faceted-filter";
import { PreviewTable } from "@/components/reports/preview-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import fetchWithToken from "@/utils/fetchWithToken";
import { DropdownMenuCheckboxItemProps } from "@radix-ui/react-dropdown-menu";
import { Cross2Icon } from "@radix-ui/react-icons";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { DateRange } from "react-day-picker";

type Checked = DropdownMenuCheckboxItemProps["checked"];
type ReportType = {
  id: string;
  name: string;
  checked: Checked;
};
const userId =
  typeof window !== "undefined" ? localStorage.getItem("userId") : "";

type ReportIds = {
  typeId: string;
  typeName: string;
  id: string;
  name: string;
  checked: Checked;
  [key: string]: any;
};
const initData = {
  name: "",
  description: "",
  public: false,
  createdBy: userId, // userId
  types: [],
};

interface tableTranslation {
  SearchDescription: string;
  Page: string;
  Forecast: string;
  Rowsperpage: string;
  of: string;
  View: string;
  Togglecolumns: string;
  Noresults: string;
  Selectdaterange: string;
  Tags: string;
  Reset: string;
  row: string;
  selected: string;
  emptyPrev: string;
}

interface addReportTranslation {
  SelectItems: string;
  Reset: string;
  Description: string;
  Name: string;
  Makepublic: string;
  Savereport: string;
  emptyData: string;
  checkFilters: string;
  pleaseWait: string;
  total: string;
}

function AddReport({
  tableTranslation,
  domain,
  addReportTranslation,
}: {
  domain: string;
  tableTranslation: tableTranslation;
  addReportTranslation: addReportTranslation;
}) {
  const [data, setData] = useState(initData);
  const [type, setType] = React.useState<ReportType[]>([]);
  const [Ids, setIds] = React.useState<ReportIds[]>([]);
  const [savedIdList, setSavedIdList] = React.useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [previewData, setPreviewData] = useState<any>([]);
  const [allData, setAllData] = useState<any>([]);
  const [previewColumn, setPreviewColumn] = useState<ColumnDef<any>[]>([]);
  const router = useRouter();
  const handleChance = (e: { target: any }) => {
    const { name, value, typeId, typeName } = e.target;
    const key = typeName === "supplier" ? "Supplier_num" : "id";
    name === "Ids" &&
      getDataPreview(
        Ids?.filter((item) => item.typeName === typeName)?.[0]
          ?.list?.filter((type: any) => type.checked === true)
          .map((item: any) => item[key]) || [],
        typeName,
      );
    // : getDataPreview(
    //     Ids?.filter((item: any) => item.typeName === "product")?.[0]
    //       ?.list?.filter((type: any) => type.checked === true)
    //       .map((item: any) => item.id) || [],
    //     typeName
    //   );

    setData((prev: any) => {
      return {
        ...prev,
        ...(name === "typeId"
          ? {
              types: [
                ...value.map((val: any) => {
                  return {
                    typeId: val,
                    ids: [],
                  };
                }),
              ],
            }
          : name === "Ids"
            ? {
                types: [
                  ...(prev.types.length
                    ? prev.types.map((type: any) => {
                        if (type.typeId === typeId) {
                          type.ids = value
                            .map((val: any) => {
                              if (val.typeId === typeId) {
                                return val.id;
                              }
                            })
                            .filter((val: any) => val !== undefined);
                        }
                        return type;
                      })
                    : [
                        ...prev.types,
                        {
                          typeId,
                          ids: value
                            .map((val: any) => {
                              if (val.typeId === typeId) {
                                return val.id;
                              }
                            })
                            .filter((val: any) => val !== undefined),
                        },
                      ]),
                ],
              }
            : {
                [name]: value,
              }),
      };
    });
  };
  // console.log(data);
  useEffect(() => {
    setLoading(true);
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/type`)
      .then((res) => res.json())
      .then((data) => {
        setType(data.map((type: any) => ({ ...type, checked: true })));
        // Ids?.length > 0 && setIds(Ids || []);
        return data;
      })
      .then(async (data) => {
        await getTypeIdsCallback(
          data.map((type: any) => type.id),
          data.map((type: any) => ({ ...type, checked: true })),
        );
      })
      .then(() => {
        getProductReport();
      })
      .finally(() => setLoading(false))
      .catch((e: any) => {
        console.log("add report err : ", e.message);
      });
    return () => {
      // setLoading(false);
      setData(initData);
      setType([]);
      setIds([]);
    };
  }, []);

  async function getProductReport(range?: any) {
    const params = new URLSearchParams({
      ...(range?.from &&
        range?.to && {
          range: [
            new Date(range.from).toISOString(),
            new Date(range.to).toISOString(),
          ],
        }),
    });
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/reportView?${params}`,
      {
        method: "GET",
        cache: "no-cache",
      },
    );
    let { data, futureDates } = await res.json();
    setAllData(data); //filter((res: any) => idList.indexOf(res[type === 'supplier' ? 'Supplier num': 'Item']) > -1);
    return data;
  }

  async function getDataPreview(idList: string[], type: string) {
    setLoading(true);
    if (idList?.length === 0) {
      setPreviewData([]);
      setPreviewColumn([]);
      setSavedIdList(
        savedIdList.map((item: any) => {
          item.typeName === type ? (item.IdList = []) : null;
          return item;
        }),
      );
      setLoading(false);
      return;
    }
    setSavedIdList(
      savedIdList.map((item: any) => {
        item.typeName === type ? (item.IdList = idList) : null;
        return item;
      }),
    );
    // const res = await fetch(
    //   `${process.env.NEXT_PUBLIC_API_URL}/reportView?idList=${idList.join(
    //     ","
    //   )}&type=${type}`,
    //   {
    //     method: "GET",
    //     cache: "no-cache",
    //   }
    // );
    //
    let data: any[] = allData?.filter(
      (res: any) =>
        idList.indexOf(res[type === "supplier" ? "Supplier num" : "Item"]) > -1,
    );
    let supplierProductIds = data?.map((item: any) => item["Item"]);
    let productSupplierIds = Array.from(
      new Set(data?.map((item: any) => item["Supplier_num"])),
    );
    let typeIds = Array.from(
      new Set(
        data?.map(
          (item: any) => item[type === "supplier" ? "Supplier_num" : "Item"],
        ),
      ),
    );
    console.log(supplierProductIds?.length);
    console.log(productSupplierIds?.length);
    console.log(typeIds?.length);
    type === "supplier" &&
      setIds((prev) => {
        const next = [...prev];
        next
          .filter((item) => item.typeName === "product")
          .map((item) => {
            item.list = item.list.map((type: any) => {
              if (supplierProductIds.includes(type.id.toString())) {
                return { ...type, checked: true };
              }
              return { ...type };
            });
          });
        return next;
      });
    // unselect supplier if his product is not selected
    type === "product" &&
      setIds((prev) => {
        const next = [...prev];
        next
          .filter((item) => item.typeName === "supplier")
          .map((item) => {
            item.list = item.list.map((type: any) => {
              if (productSupplierIds.includes(type["Supplier_num"])) {
                return { ...type, checked: true };
              }
              return { ...type, checked: false };
            });
          });
        return next;
      });
    // console.log('data',data)
    if (data?.length === 0) {
      setPreviewData([]);
      setPreviewColumn([]);
      setLoading(false);
      return;
    }
    const { AllData, tempColumns } = data && getTableColumns(data);
    // console.log('columns',tempColumns)
    setPreviewData(AllData || []);
    setPreviewColumn(tempColumns || []);
    setLoading(false);
  }

  // console.log("Ids", Ids);
  async function getTypeIdsCallback(typeIds: string[], type: any) {
    let arr = [];
    for (const type1 of type.filter((type: any) => typeIds.includes(type.id))) {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/${type1.name}`,
      );
      const data = await res.json();
      arr.push({
        id: type1.id,
        name: type1.name,
        data: data.map((item: any) => {
          return {
            typeId: type1.id,
            typeName: type1.name,
            ...item,
          };
        }),
      });
    }

    const grouped: any = {};
    if (arr?.[0]?.data) {
      for (const { typeName, ...rest } of [
        ...arr.map((item) => item.data).flat(1),
      ].sort((a, b) => a.typeId - b.typeId)) {
        (grouped[typeName] ??= { typeName, list: [] }).list.push({
          ...rest,
          checked: false,
        });
      }
      const result: any = Object.values(grouped).sort((a: any, b: any) =>
        a.typeName.localeCompare(b.typeName),
      );
      setIds(result);
    } else {
      setIds([]);
    }
  }

  function createReport(data: any) {
    if (
      data.name === "" ||
      data.description === "" ||
      data.types?.length === 0 ||
      data.types.map((item: any) => item.ids)?.length === 0
    ) {
      return "";
    }
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    setLoading(true);
    fetchWithToken(`${process.env.NEXT_PUBLIC_API_URL}/reports`, {
      method: "POST",
      mode: "cors",
      cache: "no-cache",
      credentials: "same-origin",
      subdomain: subdomain,
      headers: {
        "Content-Type": "application/json",
        // "x-tenant-id": subdomain,
      },
      redirect: "follow",
      referrerPolicy: "no-referrer",
      body: JSON.stringify({
        ...data,
        configuration: data.types,
        tenantId: subdomain,
      }),
    })
      .then(() => {
        setLoading(false);
        router.push("/reports", { shallow: true });
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  const getNewForecastData = async (range: DateRange | any) => {
    let data: any[] = await getProductReport(range !== undefined && range);
    data = data?.filter((res: any) =>
      savedIdList.some(
        (item: any) =>
          item.IdList.indexOf(res["Supplier num"]) > -1 ||
          item.IdList.indexOf(res["Item"]) > -1,
      ),
    );
    setLoading(true);
    // const res = await fetch(
    //   `${
    //     process.env.NEXT_PUBLIC_API_URL
    //   }/reportView?idList=${savedIdList.join(",")}`,
    //   {
    //     method: "GET",
    //     cache: "no-cache",
    //   }
    // );
    // let data = await res?.json();
    if (!data?.[0]) {
      setPreviewData([]);
      setPreviewColumn([]);
      return;
    }
    const { AllData, tempColumns } =
      data &&
      getTableColumns(
        data?.filter((item: any) => {
          const date = new Date(item.date);
          return date >= range?.from && date <= range?.to;
        }),
      );
    setLoading(false);
    setPreviewData(AllData || []);
    setPreviewColumn(tempColumns || []);
  };

  function getTableColumns(AllData: any[]): {
    AllData: any[];
    tempColumns: ColumnDef<any>[];
  } {
    let tempColumns: ColumnDef<any>[] = [];
    // console.log('data',data)
    // const ActualData = data
    //   ?.filter((item: { type: string }) => item.type === "actual")
    //   .sort((a: { date: number }, b: { date: number }) =>
    //     a.date > b.date ? 1 : b.date > a.date ? -1 : 0
    //   )
    //   .map((dt) => {
    //     delete dt.forecast_low;
    //     delete dt.forecast_high;
    //     delete dt.type;
    //     delete dt?.Forecast_ID;
    //     const date = Object.values(dt)[Object.keys(dt).indexOf("date")];
    //     const forecast = Object.values(dt)[Object.keys(dt).indexOf("forecast")];
    //     dt[`${date}`] =
    //       typeof forecast === "string" ? parseInt(forecast) : forecast;
    //     delete dt.date;
    //     delete dt.forecast;
    //     return dt;
    //   });
    // const FutureData = data
    //   .filter((item) => item.type === "future")
    //   .sort((a, b) => (a.date > b.date ? 1 : b.date > a.date ? -1 : 0))
    //   .map((dt) => {
    //     delete dt.forecast_low;
    //     delete dt.forecast_high;
    //     delete dt.type;
    //     // delete dt.Item;
    //     delete dt?.Descript;
    //     delete dt?.name;
    //     delete dt?.Forecast_ID;
    //     delete dt["Supplier num"];
    //     delete dt["Supplier name"];
    //     const date = Object.values(dt)[Object.keys(dt).indexOf("date")];
    //     const forecast = Object.values(dt)[Object.keys(dt).indexOf("forecast")];
    //     dt[`${date}`] =
    //       typeof forecast === "string" ? parseInt(forecast) : forecast;
    //     delete dt.date;
    //     delete dt.forecast;
    //     return dt;
    //   });
    // const DataActual = ActualData.length
    //   ? combineAndReplaceObjectsByKey(ActualData, key).map((obj: any) => {
    //       const newObj: any = {};
    //       const objectProps = Object.keys(obj);
    //       const unknownProps = [
    //         ...objectProps.slice(0, 4),
    //         ...objectProps.slice(-6),
    //       ]; // Get the last ten properties
    //       unknownProps.forEach((prop) => {
    //         newObj[prop] = obj[prop];
    //       });
    //       return newObj;
    //     })
    //   : [];
    // const DataForecast = FutureData
    //   ? combineAndReplaceObjectsByKey(FutureData, key)
    //   : [];
    // const AllData = combineAndReplaceObjectsByKey(
    //   [...DataActual, ...DataForecast],
    //   key
    // );
    const firstObject = {
      Item: null,
      // tags: [{}],
      ...AllData?.[0],
    };

    tempColumns = [
      ...tempColumns,
      ...(AllData?.[0] &&
        AllData?.[0]?.Descript &&
        Object.entries(firstObject)
          // ?.sort((a, b) => (a[0] < b[0]) ? 1 : ((b[0] < a[0]) ? -1 : 0))
          ?.filter(([key]) => key !== "Supplier num")
          ?.map(([key, value]: any, index) => {
            return {
              accessorKey: key,
              header: ({ column }: any) => {
                return (
                  <div className="w-[100px] text-center">
                    <Button
                      variant="ghost"
                      onClick={() =>
                        index < 3 &&
                        column.toggleSorting(column.getIsSorted() === "asc")
                      }
                      className={
                        index > 8 && key.includes("-")
                          ? "h-[90px] -rotate-90 px-0 text-center text-sky-600"
                          : index > 2 && key.includes("-")
                            ? "h-[90px] -rotate-90 text-center"
                            : "h-[90px] text-center"
                      }
                    >
                      {key.split("_").join(" ")}
                      {index < 3 && <ArrowUpDown className="ml-2 h-4 w-4" />}
                    </Button>
                  </div>
                );
              },
              cell: ({ row }: any) => {
                const rowValue =
                  key === "date" ||
                  key === "entryDate" ||
                  key === "created" ||
                  key === "modified"
                    ? new Date(row.getValue(key)).toLocaleDateString()
                    : row.getValue(key);
                return (
                  <div className="w-[100px] text-center">
                    {key === "tags" ? (
                      <div>
                        {value?.[0]?.id &&
                          row?.original?.tags?.map((tag: any) => (
                            <Badge
                              key={tag + Math.random()}
                              className={`mb-1 flex w-fit ${tag.background_color}`}
                            >
                              {tag.name}
                            </Badge>
                          ))}
                      </div>
                    ) : (
                      <div
                        className={
                          index > 8
                            ? `ml-2 w-full text-center font-medium text-sky-600`
                            : index > 2
                              ? `ml-2 w-full text-center font-medium`
                              : "w-[150px] text-left font-medium"
                        }
                      >
                        {rowValue}
                      </div>
                    )}
                  </div>
                );
              },
              ...(key === "tags" &&
                value?.[0]?.id && {
                  filterFn: (row: any, id: any, values: any) => {
                    let productTags =
                      row?.getValue(id)?.map((e: any) => e.name) || [];
                    for (let index = 0; index < productTags.length; index++) {
                      if (values.includes(productTags[index])) {
                        return true;
                      }
                    }
                    return false;
                  },
                }),
            };
          })),
    ];
    return { AllData, tempColumns };
  }

  return (
    <div className="h-full w-full">
      <div className="mb-6 flex w-full max-w-sm items-center space-x-2">
        <Label htmlFor="name" className="w-[150px]">
          {addReportTranslation.Name}
        </Label>
        <Input
          id="name"
          name="name"
          value={data.name}
          onChange={handleChance}
          placeholder={addReportTranslation.Name}
        />
      </div>
      <div className="mb-6 flex w-full max-w-sm items-center space-x-2 ">
        <Label htmlFor="name" className="w-[150px]">
          {addReportTranslation.Description}
        </Label>
        <Input
          id="description"
          name="description"
          value={data.description}
          onChange={handleChance}
          placeholder={addReportTranslation.Description}
        />
      </div>

      <div className="flex w-full flex-col items-start">
        <div className="grid grid-cols-4 items-start gap-4">
          {type?.filter((item) => item.checked)?.length > 0 && (
            <div className="flex w-full max-w-sm flex-row items-center justify-between gap-2 space-x-2">
              <Label className="w-[150px] pr-3 text-left">
                {addReportTranslation.SelectItems}
              </Label>
              {Ids &&
                Ids?.length > 0 &&
                Ids.map((item, idx) => {
                  return (
                    <div key={idx} className="ml-9 flex w-full flex-row">
                      <CustomFacetedFilter
                        index={idx}
                        title={item.typeName}
                        options={item.list}
                        handleChange={handleChance}
                        setIds={setIds}
                      />
                      {item.list.filter((type: any) => type.checked).length >
                        0 && (
                        <Button
                          variant="ghost"
                          onClick={() => {
                            setIds((prev) => {
                              const next = [...prev];
                              next[idx].list = next[idx].list.map(
                                (type: any) => {
                                  return { ...type, checked: false };
                                },
                              );
                              handleChance({
                                target: {
                                  name: "Ids",
                                  value: next[idx].list
                                    .filter((type: any) => type.checked)
                                    .map((type: any) => {
                                      return {
                                        typeId: type.typeId,
                                        id:
                                          item.typeName === "supplier"
                                            ? type?.Supplier_num?.toString()
                                            : type?.id?.toString(),
                                      };
                                    }),
                                  typeId: item.typeId,
                                  typeName: item.typeName,
                                },
                              });
                              return next;
                            });
                            // setLoading(false);
                          }}
                          className="h-8 px-2 lg:px-3"
                        >
                          {addReportTranslation.Reset}
                          <Cross2Icon className="ml-2 h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  );
                })}
            </div>
          )}
        </div>
        <div className="flex w-[100%] flex-row items-center justify-between">
          <div className="my-7 flex w-full flex-nowrap items-center space-x-2">
            <Switch
              checked={data.public}
              // className='rounded-md border-2 border-gray-400'
              onCheckedChange={(checked) =>
                setData({ ...data, public: checked })
              }
              id="make-public"
            />
            <Label htmlFor="make-public">
              {" "}
              {addReportTranslation.Makepublic}
            </Label>
          </div>
          <div className="flex w-full flex-row items-center justify-end">
            {loading ? (
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              ""
            )}
            <CreateButton
              variant="outline"
              onClick={() => createReport(data)}
              Loader={loading}
              icon="add"
              className="m-2 outline-none"
              disabled={
                !(
                  data?.name &&
                  data?.description &&
                  data?.types?.filter((type: any) => type.ids?.length > 0)
                    ?.length
                ) || loading
              }
              name={addReportTranslation.Savereport}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {addReportTranslation.total}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{previewData?.length || 0}</div>
          </CardContent>
        </Card>
      </div>
      <div className="mt-5 flex min-h-full w-[100%] grid-cols-4 items-start justify-center overflow-auto rounded-lg p-2">
        {previewData?.length && previewColumn?.length ? (
          <PreviewTable
            tableTranslation={tableTranslation}
            data={previewData}
            getNewForecastData={getNewForecastData}
            enableDateForecast
            domain={domain}
            columns={previewColumn}
            DelEmptyPrev={false}
          />
        ) : loading ? (
          <EmptyPlaceholder className="min-w-[500px]">
            <EmptyPlaceholder.Icon name="info" />
            <EmptyPlaceholder.Title>
              {addReportTranslation.pleaseWait}
            </EmptyPlaceholder.Title>
            <EmptyPlaceholder.Description>
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
            </EmptyPlaceholder.Description>
          </EmptyPlaceholder>
        ) : (
          <EmptyPlaceholder className="min-w-[500px]">
            <EmptyPlaceholder.Icon name="info" />
            <EmptyPlaceholder.Title>
              {addReportTranslation.emptyData}
            </EmptyPlaceholder.Title>
            <EmptyPlaceholder.Description>
              {addReportTranslation.checkFilters}
            </EmptyPlaceholder.Description>
          </EmptyPlaceholder>
        )}
      </div>
    </div>
  );
}

export default AddReport;

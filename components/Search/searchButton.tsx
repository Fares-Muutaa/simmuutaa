"use client";

import Loader from "@/components/loader";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandLoading,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import {
  fetchSearchProds,
  fetchSearchReports,
  getHospitalInsightConfigClient,
} from "@/utils/api";
import {
  BookMarked,
  BookMinus,
  BookPlus,
  PackageSearch,
  SearchIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function SearchButton({
  lang,
  items,
  domain,
  dictionary,
  insightsDictionary,
}: any) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [prods, setProds] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [insightConfig, setInsightConfig] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  // eslint-disable-next-line turbo/no-undeclared-env-vars
  const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : "bch";

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k") {
        e.preventDefault();
        if (e.ctrlKey) setOpen((open) => !open);
      }
      if (e.metaKey || e.altKey) {
        e.preventDefault();
        if (e.key === "p") {
          setOpen(false);
          router.push(`/${lang}/dashboard/products/`);
        } else if (e.key === "r") {
          setOpen(false);
          router.push(`/${lang}/reportsV2/`);
        } else if (e.key === "a") {
          setOpen(false);
          router.push(`/${lang}/reportsV2/addReport`);
        } else if (e.key === "d") {
          setOpen(false);
          router.push(`/${lang}/dataInsights/`);
        } else if (e.key === "x") {
          setOpen(false);
          router.push(`/${lang}/reportsV2/archive`);
        } else if (e.key === "i") {
          setOpen(false);
          items?.filter((item: any) => item.title === "Inventory").length > 0 &&
            router.push(`/${lang}/inventory/`);
        } else if (e.key === "o") {
          setOpen(false);
          items?.filter((item: any) => item.title === "Inventory").length > 0 &&
            router.push(`/${lang}/inventory/orders`);
        }
      }
    };

    document.addEventListener("keydown", down);
    return () => {
      document.removeEventListener("keydown", down);
      setProds([]);
      setSearch("");
    };
  }, [lang]);

  useEffect(() => {
    const userIdForFetch: string =
      typeof window !== "undefined"
        ? localStorage?.getItem("userId") ?? ""
        : "";
    setLoading(true);
    const delayDebounceFn = setTimeout(
      () => {
        // Send request here
        fetchServerData(search, userIdForFetch, subdomain);
      },
      search.length > 0 ? 2000 : 200,
    );
    return () => clearTimeout(delayDebounceFn);
  }, [search, subdomain]);

  async function fetchServerData(
    search: string,
    userIdForFetch: string,
    subdomain: string,
  ) {
    if (search.length > 0) {
      fetchSearchProds(search, subdomain).then((res) => {
        setProds(res);
      });
      fetchSearchReports(search, userIdForFetch, subdomain).then((res) => {
        setReports(
          res?.sort((a: any, b: any) => {
            if (a.modified < b.modified) {
              return 1;
            }
            return b.modified < a.modified ? -1 : 0;
          }),
        );
      });
      getHospitalInsightConfigClient(domain).then((res: any) => {
        setInsightConfig(
          res?.configuration?.tableDataConfig?.filter(
            (it: any) => it?.disabled === false,
          ),
        );
      });
    } else {
      setReports([]);
      setProds([]);
      setInsightConfig([]);
    }
  }

  useEffect(() => {
    (prods.length || reports?.length || insightConfig?.length) &&
      setLoading(false);
  }, [prods, reports, insightConfig]);
  const getTranslate = (value: string): string => {
    return insightsDictionary?.[value] || value;
  };

  return (
    <div>
      <Button
        onClick={() => setOpen(!open)}
        className="relative mx-3 inline-flex h-9  w-fit items-center justify-start whitespace-nowrap rounded-md border border-input bg-transparent p-3 px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 xs:text-xs sm:flex sm:w-40 sm:flex-row sm:justify-start sm:pr-12 sm:text-sm md:w-40 lg:w-64"
      >
        <span className="hidden lg:inline-flex">{dictionary.searchText}</span>
        <span className="hidden text-xs md:inline-flex lg:hidden ">
          {dictionary.search}
        </span>
        <span className="m-2 inline-flex text-xs md:hidden lg:hidden">
          <SearchIcon className="pointer-events-none h-5 w-5 text-gray-600" />
        </span>
        <kbd className="pointer-events-none absolute right-1 top-1.5 hidden h-5 select-none items-center gap-1 rounded border bg-muted pl-2 pr-3 font-mono text-[10px] font-medium opacity-100 xs:hidden sm:inline-flex ">
          <span className="text-xs">Ctrl</span> +
        </kbd>
        <kbd className="pointer-events-none absolute right-1.5 top-1.5 hidden h-5 select-none items-center gap-1 pl-0.5 font-mono text-xs font-medium opacity-100 xs:hidden sm:inline-flex">
          K
        </kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput
          value={search}
          onValueChange={(search: string) => {
            setSearch(search);
          }}
          placeholder={dictionary.commandOrSearch}
        />
        {search.length > 0 && loading ? (
          <div className="flex w-full flex-col items-center justify-center p-4">
            <CommandLoading progress={4}>
              <Loader size={8} color="fill-purple-600" className={undefined} />
            </CommandLoading>
          </div>
        ) : (
          ""
        )}
        {prods?.length || reports?.length || insightConfig?.length ? (
          <Command shouldFilter={false}>
            <CommandList
            // style={{ height: "calc(100vh - 200px)" }}
            >
              {!loading &&
              insightConfig?.length > 0 &&
              Array.isArray(insightConfig) &&
              insightConfig?.filter(
                (config: any) =>
                  config?.tableName
                    ?.toLocaleLowerCase()
                    .includes(search?.toLocaleLowerCase()) ||
                  config?.viewName
                    ?.toLocaleLowerCase()
                    .includes(search?.toLocaleLowerCase()) ||
                  getTranslate(config?.tableName)
                    ?.toLocaleLowerCase()
                    .includes(search?.toLocaleLowerCase()) ||
                  getTranslate(config?.viewName)
                    ?.toLocaleLowerCase()
                    .includes(search?.toLocaleLowerCase()),
              ).length ? (
                <CommandGroup heading={dictionary.DataInsights}>
                  <CommandEmpty>{dictionary.noResultsFound}</CommandEmpty>{" "}
                  {Array.isArray(insightConfig) &&
                    insightConfig
                      ?.filter(
                        (config: any) =>
                          config?.tableName
                            ?.toLocaleLowerCase()
                            .includes(search?.toLocaleLowerCase()) ||
                          config?.viewName
                            ?.toLocaleLowerCase()
                            .includes(search?.toLocaleLowerCase()) ||
                          getTranslate(config?.tableName)
                            ?.toLocaleLowerCase()
                            .includes(search?.toLocaleLowerCase()) ||
                          getTranslate(config?.viewName)
                            ?.toLocaleLowerCase()
                            .includes(search?.toLocaleLowerCase()),
                      )
                      ?.map((config: any) => (
                        <Link
                          key={config.tableName}
                          onClick={() => setOpen(false)}
                          href={`/${lang}/dataInsights/${config.tableName}`}
                        >
                          <CommandItem>
                            <span>{getTranslate(config.tableName)}</span>
                          </CommandItem>
                        </Link>
                      ))}
                </CommandGroup>
              ) : (
                ""
              )}
              {!loading && prods?.length ? (
                <CommandGroup heading={dictionary.Forecasts}>
                  <CommandEmpty>{dictionary.noResultsFound}</CommandEmpty>{" "}
                  {Array.isArray(prods) &&
                    prods?.map((prod: any) => (
                      <Link
                        key={prod.id}
                        onClick={() => setOpen(false)}
                        href={`/${lang}/dashboard/products/${prod.INV_ITEM_ID}`}
                      >
                        <CommandItem>
                          <span>
                            {prod.INV_ITEM_ID} - {prod.DESCR254_MIXED}
                          </span>
                        </CommandItem>
                      </Link>
                    ))}
                </CommandGroup>
              ) : (
                ""
              )}
              {!loading && reports?.length ? (
                <CommandGroup heading={dictionary.Reports}>
                  <CommandEmpty>{dictionary.noResultsFound}</CommandEmpty>{" "}
                  {Array.isArray(reports) &&
                    reports?.map((report: any) => (
                      <Link
                        key={report.id}
                        onClick={() => setOpen(false)}
                        href={`/${lang}/reportsV2/${report.id}`}
                      >
                        <CommandItem>
                          <span>
                            {report.id} - {report.name}
                          </span>
                        </CommandItem>
                      </Link>
                    ))}
                </CommandGroup>
              ) : (
                ""
              )}
            </CommandList>
          </Command>
        ) : (
          ""
        )}
        <CommandList>
          <CommandGroup heading={dictionary.Forecasts}>
            <Link
              onClick={() => setOpen(false)}
              href={`/${lang}/dashboard/products/`}
            >
              <CommandItem>
                <PackageSearch className="mr-2 h-4 w-4" />
                <span>{dictionary.Products}</span>
                <CommandShortcut>
                  <kbd className="pointer-events-none h-5 select-none items-center gap-1 rounded border bg-muted p-2 font-mono text-[10px] font-medium opacity-100 sm:flex">
                    <span className="text-xs">Alt + P</span>
                  </kbd>
                </CommandShortcut>
              </CommandItem>
            </Link>
          </CommandGroup>

          <CommandGroup heading={dictionary.DataInsights}>
            <Link
              onClick={() => setOpen(false)}
              href={`/${lang}/dataInsights/`}
            >
              <CommandItem>
                <PackageSearch className="mr-2 h-4 w-4" />
                <span>{dictionary.DataInsights}</span>
                <CommandShortcut>
                  <kbd className="pointer-events-none h-5 select-none items-center gap-1 rounded border bg-muted p-2 font-mono text-[10px] font-medium opacity-100 sm:flex">
                    <span className="text-xs">Alt + D</span>
                  </kbd>
                </CommandShortcut>
              </CommandItem>
            </Link>
          </CommandGroup>
          <CommandSeparator />
          {items?.filter((item: any) => item.title === "Inventory").length >
            0 && (
            <CommandGroup heading={dictionary.Inventory}>
              <Link onClick={() => setOpen(false)} href={`/${lang}/inventory/`}>
                <CommandItem>
                  <BookMarked className="mr-2 h-4 w-4" />
                  <span>{dictionary.Inventory}</span>
                  <CommandShortcut>
                    <kbd className="pointer-events-none h-5 select-none items-center gap-1 rounded border bg-muted p-2 font-mono text-[10px] font-medium opacity-100 sm:flex">
                      <span className="text-xs">Alt + I</span>
                    </kbd>
                  </CommandShortcut>
                </CommandItem>
              </Link>
              <Link
                onClick={() => setOpen(false)}
                href={`/${lang}/inventory/orders`}
              >
                <CommandItem>
                  <BookPlus className="mr-2 h-4 w-4" />
                  <span>{dictionary.Orders}</span>
                  <CommandShortcut>
                    <kbd className="pointer-events-none h-5 select-none items-center gap-1 rounded border bg-muted p-2 font-mono text-[10px] font-medium opacity-100 sm:flex">
                      <span className="text-xs">Alt + O</span>
                    </kbd>
                  </CommandShortcut>
                </CommandItem>
              </Link>
            </CommandGroup>
          )}
          <CommandSeparator />
          {items?.filter((item: any) => item.title === "Reports").length >
            0 && (
            <CommandGroup heading={dictionary.Reports}>
              <Link onClick={() => setOpen(false)} href={`/${lang}/reportsV2/`}>
                <CommandItem>
                  <BookMarked className="mr-2 h-4 w-4" />
                  <span>{dictionary.Reports}</span>
                  <CommandShortcut>
                    <kbd className="pointer-events-none h-5 select-none items-center gap-1 rounded border bg-muted p-2 font-mono text-[10px] font-medium opacity-100 sm:flex">
                      <span className="text-xs">Alt + R</span>
                    </kbd>
                  </CommandShortcut>
                </CommandItem>
              </Link>
              <Link
                onClick={() => setOpen(false)}
                href={`/${lang}/reportsV2/addReport`}
              >
                <CommandItem>
                  <BookPlus className="mr-2 h-4 w-4" />
                  <span>{dictionary.AddReport}</span>
                  <CommandShortcut>
                    <kbd className="pointer-events-none h-5 select-none items-center gap-1 rounded border bg-muted p-2 font-mono text-[10px] font-medium opacity-100 sm:flex">
                      <span className="text-xs">Alt + A</span>
                    </kbd>
                  </CommandShortcut>
                </CommandItem>
              </Link>
              <Link
                onClick={() => setOpen(false)}
                href={`/${lang}/reportsV2/archive`}
              >
                <CommandItem>
                  <BookMinus className="mr-2 h-4 w-4" />
                  <span>{dictionary.ArchivedReports}</span>
                  <CommandShortcut>
                    <kbd className="pointer-events-none h-5 select-none items-center gap-1 rounded border bg-muted p-2 font-mono text-[10px] font-medium opacity-100 sm:flex">
                      <span className="text-xs">Alt + X</span>
                    </kbd>
                  </CommandShortcut>
                </CommandItem>
              </Link>
            </CommandGroup>
          )}
        </CommandList>
      </CommandDialog>
    </div>
  );
}

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { CheckIcon, PlusCircledIcon } from "@radix-ui/react-icons";
import { Column } from "@tanstack/react-table";
import * as React from "react";
import { useState } from "react";

interface CustomFacetedFilter<TData, TValue> {
  column?: Column<TData, TValue>;
  title?: string;
  options: {
    label: string;
    value: string;
    // icon?: React.ComponentType<{ className?: string }>
  }[];
  [key: string]: any;
}

export function CustomFacetedFilter<TData, TValue>({
  title,
  options,
  setIds,
  index,
  handleChange,
}: CustomFacetedFilter<TData, TValue>) {
  const [selectedValues, setSelectedValue] = useState<any>([]);
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="lg" className="h-8 border-dashed">
          <PlusCircledIcon className="mr-2 h-4 w-4" />
          {title}
          {selectedValues?.size > 0 && (
            <>
              <Separator orientation="vertical" className="mx-2 h-4" />
              <Badge
                variant="secondary"
                className="rounded-sm px-1 font-normal lg:hidden"
              >
                {selectedValues.size}
              </Badge>
              <div className="hidden space-x-1 lg:flex">
                {selectedValues.size > 2 ? (
                  <Badge
                    variant="secondary"
                    className="rounded-sm px-1 font-normal"
                  >
                    {selectedValues.size} selected
                  </Badge>
                ) : (
                  options
                    ?.filter((option: any) => option.checked)
                    .map((option: any, id: number) => (
                      <Badge
                        key={id}
                        variant="secondary"
                        className="rounded-sm px-1 font-normal"
                      >
                        {option.id}
                      </Badge>
                    ))
                )}
              </div>
            </>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Command>
          <CommandInput placeholder={title} />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {options?.map((option: any, idx: number) => {
                const isSelected = option.checked;
                return (
                  <CommandItem
                    key={idx}
                    onSelect={() => {
                      setIds((prev: any) => {
                        const next = [...prev];
                        next[index].list[idx].checked = !isSelected;
                        handleChange({
                          target: {
                            name: "Ids",
                            value: next[index].list
                              .filter((type: any) => type.checked)
                              .map((type: any) => {
                                return {
                                  typeId: type.typeId,
                                  id:
                                    title === "supplier"
                                      ? type?.Supplier_num?.toString()
                                      : type?.id?.toString(),
                                };
                              }),
                            typeId: option.typeId,
                            typeName: title,
                          },
                        });
                        return next;
                      });
                    }}
                  >
                    <div
                      className={cn(
                        "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "opacity-50 [&_svg]:invisible",
                      )}
                    >
                      <CheckIcon className={cn("h-4 w-4")} />
                    </div>
                    {option.icon && (
                      <option.icon className="mr-2 h-4 w-4 text-muted-foreground" />
                    )}
                    <span>{option.name}</span>
                    {/*{facets?.get(option.value) && (*/}
                    {/*  <span className="ml-auto flex h-4 w-4 items-center justify-center font-mono text-xs">*/}
                    {/*    {facets.get(option.value)}*/}
                    {/*  </span>*/}
                    {/*)}*/}
                  </CommandItem>
                );
              })}
            </CommandGroup>
            {options.filter((item: any) => item.checked).length > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup>
                  <CommandItem
                    onSelect={() => {
                      setIds((prev: any) => {
                        const next = [...prev];
                        const typeId = next[index].list[0].typeId;
                        next[index].list = next[index].list.map((type: any) => {
                          return { ...type, checked: false };
                        });
                        handleChange({
                          target: {
                            name: "Ids",
                            value: next[index].list
                              .filter((type: any) => type.checked)
                              .map((type: any) => {
                                return {
                                  typeId: type.typeId,
                                  id:
                                    title === "supplier"
                                      ? type?.Supplier_num?.toString()
                                      : type?.id?.toString(),
                                };
                              }),
                            typeId: typeId,
                            typeName: title,
                          },
                        });
                        return next;
                      });
                    }}
                    className="justify-center text-center"
                  >
                    Clear filters
                  </CommandItem>
                </CommandGroup>
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

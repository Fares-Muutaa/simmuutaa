"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import * as React from "react";
import { currentDate } from "@/utils";
import Loader from "@/components/loader";
import { SearchIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { FaqData } from "@/data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqCard({
  chartRef,
  title,
  description,
  noDataMessage,
  tableTranslation,
  className,
}: any) {
  const [timer, setTimer] = React.useState<number>(0);
  const [searchValue, setSearchValue] = useState("");
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    setData(FaqData);
    return () => setData([]);
  }, []);

  const applyFilter = (value: string) => {
    setSearchValue(value);
    clearTimeout(timer);
    setLoading(true);
    const newTimer = setTimeout(() => {
      if (value.length) {
        setData(
          FaqData.filter((obj: any) => {
            // Check if the property value includes the search value
            return obj["question"]
              .toLocaleLowerCase()
              .includes(value.toLocaleLowerCase());
          }),
        );
      } else {
        setData(FaqData);
      }
      setLoading(false);
    }, 2000);
    setTimer(newTimer as unknown as number);
  };
  return (
    <Card
      ref={chartRef}
      id={`${title?.split(" ").join("_")}_${currentDate}`}
      className={className}
    >
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex w-full flex-row items-end justify-start">
          <div className="mr-2 flex w-fit">
            <label
              htmlFor="search"
              className="relative block text-gray-400 focus-within:text-gray-600"
            >
              {loading ? (
                <Loader
                  size={4}
                  className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2"
                  color={undefined}
                />
              ) : !searchValue ? (
                <SearchIcon className="pointer-events-none absolute right-2 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-600" />
              ) : searchValue.length ? (
                <Button
                  size="sm"
                  variant="outline"
                  style={{ zIndex: 7 }}
                  className="absolute right-1 top-1/2 ml-auto h-7 w-7 -translate-y-1/2 cursor-pointer  border-none p-0 text-gray-600 hover:text-gray-800"
                  onClick={() => applyFilter("")}
                >
                  <X className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 text-gray-600" />
                </Button>
              ) : null}
              <Input
                placeholder={`${tableTranslation.SearchDescription}...`}
                value={searchValue as string}
                onChange={(e) => {
                  applyFilter(e.target.value);
                }}
                type="text"
                style={{ zIndex: 1 }}
                className="h-8 w-[150px] border-solid border-indigo-400/60 pr-8 lg:w-[200px]"
              />
            </label>
          </div>
        </div>
        <div className="min-h-[300px] overflow-y-scroll pr-3">
          <Accordion type="single" collapsible className="w-full">
            {data.length
              ? data
                  .sort((a: any, b: any) => a.question - b.question)
                  .filter((_: any, i: number) => i <= 5)
                  .map((faq: any, index: number) => (
                    <AccordionItem key={faq.question} value={`item-${index}`}>
                      <AccordionTrigger className="flex items-start justify-between text-left">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))
              : noDataMessage}
          </Accordion>
        </div>
      </CardContent>
    </Card>
  );
}

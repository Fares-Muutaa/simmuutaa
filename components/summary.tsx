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
import { useEffect, useState } from "react";
import { SummaryData } from "@/data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function SummaryCard({
  chartRef,
  title,
  description,
  noDataMessage,
  tableTranslation,
  className,
}: any) {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    setData(SummaryData);
    return () => setData([]);
  }, []);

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
        <h2 className="font-bold text-sky-700">
          {tableTranslation.generatedbyMUUTAAAI}
        </h2>
      </CardHeader>
      <CardContent>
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

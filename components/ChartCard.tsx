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
import dynamic from "next/dynamic";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const ReactEcharts = dynamic(() => import("echarts-for-react"), { ssr: false });

export function ChartCard({
  children,
  chartRef,
  productId,
  hasData,
  isLoading = false,
  option,
  title,
  description,
  waitingMessage,
  noDataMessage,
  renderer = "svg",
  className = "",
}: any) {
  return (
    <Card
      className={className}
      ref={chartRef}
      id={`${title?.split(" ").join("_")}_${productId}_${currentDate}`}
    >
      <CardHeader className="flex flex-row items-center justify-between p-5">
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="p-5">
        <div className="flex w-full flex-row items-start justify-start">
          {children}
        </div>

        <div className="h-full w-full">
          {hasData ? (
            <ReactEcharts option={option} opts={{ renderer: renderer }} />
          ) : isLoading ? (
            <Skeleton className="m-2 min-w-[35vw] rounded-md">
              <EmptyPlaceholder className="m-1 min-h-[300px] w-full">
                <EmptyPlaceholder.Icon name="info" />
                <EmptyPlaceholder.Title>
                  {waitingMessage || "Please wait..."}
                </EmptyPlaceholder.Title>
                <EmptyPlaceholder.Description>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                </EmptyPlaceholder.Description>
              </EmptyPlaceholder>
            </Skeleton>
          ) : (
            !hasData &&
            !isLoading && (
              <EmptyPlaceholder className="m-1 min-h-[300px] w-full">
                <EmptyPlaceholder.Icon name="info" />
                <EmptyPlaceholder.Title>{noDataMessage}</EmptyPlaceholder.Title>
                <EmptyPlaceholder.Description>
                  {/*<Loader2 className="mr-2 h-4 w-4 animate-spin"/>*/}
                </EmptyPlaceholder.Description>
              </EmptyPlaceholder>
            )
          )}
        </div>
      </CardContent>
    </Card>
  );
}

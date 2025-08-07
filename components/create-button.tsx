"use client";

import { ExportToCsv } from "@/components/exportToCsv";
import { Icons } from "@/components/icons";
import { ButtonProps, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import * as React from "react";

interface PostCreateButtonProps extends ButtonProps {
  [key: string]: any;
}

export function CreateButton({
  className,
  variant,
  icon,
  exportToCsvKey,
  name = "New",
  isloading = false,
  Loader,
  params,
  domain = "bch",
  link,
  ...props
}: PostCreateButtonProps) {
  const ExportToCSV = (id: string, domain: string) => {
    ExportToCsv(id, domain);
  };
  return (
    <>
      {link ? (
        <a
          href={link}
          onClick={() => {
            exportToCsvKey && ExportToCSV(params, domain);
          }}
        >
          <button
            className={cn(
              buttonVariants({ variant }),
              {
                "cursor-not-allowed opacity-60": Loader,
              },
              className,
            )}
            disabled={isloading}
            {...props}
          >
            {Loader ? (
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
            ) : icon === "add" ? (
              <Icons.add className="mr-2 h-4 w-4" />
            ) : null}
            {name}
          </button>
        </a>
      ) : (
        <button
          onClick={() => {
            exportToCsvKey && ExportToCSV(params, domain);
          }}
          className={cn(
            buttonVariants({ variant }),
            {
              "cursor-not-allowed opacity-60": Loader,
            },
            className,
          )}
          disabled={isloading}
          {...props}
        >
          {Loader ? (
            <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
          ) : icon === "add" ? (
            <Icons.add className="mr-2 h-4 w-4" />
          ) : null}
          {name}
        </button>
      )}
    </>
  );
}

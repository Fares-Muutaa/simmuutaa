"use client";

import { ModeToggle } from "@/components/mode-toggle";
import { siteConfig } from "@/config/site";
import { Locale } from "@/i18n-config";
import { cn } from "@/lib/utils";
import { getHospitalDataWithCacheClient } from "@/utils/api";
import { ChatRequest, FunctionCallHandler, nanoid } from "ai";
import { useChat } from "ai/react";
import axios from "axios";
import * as React from "react";
import { useEffect, useRef } from "react";
// @ts-ignore
import { v4 as uuidv4 } from "uuid";
import { DropdownMenuCheckboxesLocalSwitch } from "./localswitchDropdown";
import { Copyright } from "lucide-react";

const chatId = uuidv4();
const userId =
  typeof window !== "undefined" ? localStorage.getItem("userId") : "";

interface Module {
  id: number;
  name: string;
  path: string;
  created: string;
}

interface SiteFooterProps extends React.HTMLAttributes<HTMLElement> {
  activeModules?: Module[];
  domain: string;
  translation?: any;
  lang: Locale;
}

export function SiteFooter({
  domain,
  className,
  translation,
  lang,
}: Readonly<SiteFooterProps>) {
  const [hospitalData, setHospitalData] = React.useState<any>(null);

  const functionCallHandler: FunctionCallHandler = async (
    chatMessages,
    functionCall,
  ) => {
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    if (functionCall.name === "execute_sql") {
      let results: any[] = [];
      if (functionCall.arguments) {
        const parsedFunctionCallArguments = JSON.parse(functionCall.arguments);
        // You now have access to the parsed arguments here (assuming the JSON was valid)
        // If JSON is invalid, return an appropriate message to the model so that it may retry?
        results = await axios.post(
          process.env.NEXT_PUBLIC_API_URL + "/execute",
          {
            sql: parsedFunctionCallArguments.sql,
          },
          { headers: { "x-tenant-id": subdomain } },
        );
      }
      const functionResponse: ChatRequest = {
        messages: [
          ...chatMessages,
          {
            id: nanoid(),
            name: "execute_sql",
            role: "function" as const,
            content: JSON.stringify({
              results,
              info: "This data is generated from API!",
            }),
          },
        ],
      };
      return functionResponse;
    } else {
      console.log("No function to get executed");
    }
  };
  const actualYear = new Date().getFullYear();

  const { messages } = useChat({
    api: `/api/chat-w-s?userId=${userId}&chatId=${chatId}`,
    body: { hospital: hospitalData },
    experimental_onFunctionCall: functionCallHandler,
  });
  const messagesEndRef = useRef(null);
  useEffect(() => {
    if (messagesEndRef.current) {
      let a: any = messagesEndRef.current;
      a.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);
  useEffect(() => {
    const fetchData = async () => {
      await getHospitalDataWithCacheClient(domain).then((data) => {
        setHospitalData(data);
      });
    };
    fetchData();
  }, [domain]);

  return (
    <footer className={cn(className)}>
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Copyright />
          <p className="text-center text-sm leading-loose md:text-left">
            2019-{actualYear} -{" "}
            <a
              href={siteConfig.links.website}
              target="_blank"
              rel="noreferrer"
              className="font-medium underline underline-offset-4"
            >
              Innovations MUUTAA inc
            </a>{" "}
            – {translation.AllRightsReserved}
          </p>
        </div>
        <div>
          <ModeToggle />
        </div>
        <div className={""}>
          <DropdownMenuCheckboxesLocalSwitch
            lang={lang}
            translation={translation}
          />
        </div>
      </div>
    </footer>
  );
}

"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { UserAvatar } from "@/components/user-avatar";
import { getCurrentUser } from "@/lib/session";
import { getHospitalDataWithCacheClient } from "@/utils/api";
import { ChatRequest, FunctionCallHandler, nanoid } from "ai";
import { useChat } from "ai/react";
import axios from "axios";
import { Sparkles } from "lucide-react";
import Image from "next/image";
import * as React from "react";
import { useEffect, useRef } from "react";
// @ts-ignore
import { v4 as uuidv4 } from "uuid";
import Markdown from "react-markdown";

const chatId = uuidv4();
const userId =
  typeof window !== "undefined" ? localStorage.getItem("userId") : "";

// console.log("chayid:",chatId)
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
}

export function SiteFooterChatAI({
  domain,
  activeModules,
  translation,
}: Readonly<SiteFooterProps>) {
  const [hospitalData, setHospitalData] = React.useState<any>(null);
  const [user, SetUser] = React.useState<any>(null);

  const functionCallHandler: FunctionCallHandler = async (
    chatMessages,
    functionCall,
  ) => {
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // console.log("functionCall")
    if (functionCall.name === "execute_sql") {
      // console.log("functionCall.arguments", functionCall.arguments)
      let results: any[] = [];
      if (functionCall.arguments) {
        const parsedFunctionCallArguments = JSON.parse(functionCall.arguments);
        // You now have access to the parsed arguments here (assuming the JSON was valid)
        // If JSON is invalid, return an appropriate message to the model so that it may retry?
        // console.log(parsedFunctionCallArguments)
        try {
          results = await axios.post(
            process.env.NEXT_PUBLIC_API_URL + "/execute",
            {
              sql: parsedFunctionCallArguments.sql,
            },
            { headers: { "x-tenant-id": subdomain } },
          );
          console.log(results);
          console.log(parsedFunctionCallArguments.sql);
        } catch (e) {
          console.log(e);
          return {
            messages: [
              ...chatMessages,
              {
                id: nanoid(),
                name: "execute_sql",
                role: "function" as const,
                content: JSON.stringify({
                  results: [],
                  info: "Error while executing request!",
                }),
              },
            ],
          };
        }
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

  const { messages, input, handleInputChange, handleSubmit } = useChat({
    api: `/api/chat-w-s?userId=${userId}&chatId=${chatId}`,
    body: { hospital: hospitalData },
    experimental_onFunctionCall: functionCallHandler,
  });

  // console.log(messages)roleToColorMap
  // console.log("chayid:",chatId)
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
      await getCurrentUser().then((data) => {
        SetUser(data);
      });
    };
    fetchData();
  }, [domain]);

  const hasMuutaaAI =
    activeModules?.length &&
    activeModules.some((module) => module.name === "MUUTAA AI");

  return (
    <div className={"mr-5"}>
      {hasMuutaaAI ? (
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              className={
                "flex flex-row flex-nowrap items-center justify-center text-sky-700"
              }
            >
              <Image
                src="/apple-icon.png"
                className="mx-1"
                width={16}
                height={16}
                alt="MUUTAA AI"
              />
              {/*<Sparkles className="mr-2 h-4 w-4 text-sky-700" /> */}
              {/*<span> MUUTAA AI </span>*/}
              {/*<Sparkles className="mr-2 h-4 w-4 text-sky-700" /> */}
              {/*<span> MUUTAA AI </span>*/}
              <span className="hidden lg:inline-flex">MUUTAA AI</span>
              <span className="inline-flex lg:hidden">AI</span>
            </Button>
          </SheetTrigger>
          <SheetContent className="w-[700px] sm:max-w-[700px]">
            <div className="h-5/6 overflow-auto overscroll-none">
              <div className="space-y-2 py-6">
                <div className="flex items-start justify-end space-x-2">
                  <Avatar className={""}>
                    <AvatarImage
                      className={"bg-gray-200 p-2"}
                      src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABsAAAAgCAMAAADUt/MJAAAAJ1BMVEVHcEwuRzcNDxwLDBkNDxoNDhoMDhoNDxoNEBsNEBsNEBsMDhoNEBwHQsB8AAAADHRSTlMADfMi4zqKo81vU7vgEBwtAAABBklEQVQokW1SWYLFIAiTRRbr/c87Kji1r+XHFiQJwVL+AwT7VctXgPYRTF+1irPW9avWonbBEw1efRA5UmaBBx+48VRVeSOBMIbOdQtbsZ4fN1Kic+kRfvB75gpH3zlzKrbi+KoF5qSReeJ1+0EXzqKEV9hIjQo0rzCEK4zO8IBQ1wBq2NEUpyzpQQIxlKS6FriQu8n2UAxHbhCeNY6fXQuNcIXXYU1iEkqcwwa0mEUwz54f5OKwr+l2KG+X3OuC90DaLDskPdO317S9tveOcn9995273ZMmn82kM1q7+QZUNUSdOtcmF8B8ObxYgBYUxAswyNwp/OHnTzz6fuPm+2h07naW/gAQdw2NikM/bAAAAABJRU5ErkJggg=="
                    />
                    <AvatarFallback>M</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="mr-10 rounded-b-lg rounded-r-lg bg-sky-100 p-2 text-sm text-black">
                      {/*Hi, I am MUUTAA AI. I am here to assist and provide*/}
                      {/*information to the best of my abilities.*/}
                      {translation.AIMessage}
                    </p>
                  </div>
                </div>

                {messages.length > 0
                  ? messages.map(
                      (m) =>
                        m.role === "user" && m.content.length > 0 ? (
                          <div
                            key={m.id}
                            className="flex items-start justify-end space-x-2"
                          >
                            <div>
                              <p className="ml-10 rounded-b-lg rounded-r-lg bg-gray-200 p-2 text-sm text-black">
                                {m.content}
                              </p>
                            </div>
                            <UserAvatar
                              user={{
                                name: user?.name || null,
                                image: user?.image || null,
                              }}
                            />
                            {/*<Avatar className={""}>*/}
                            {/*  <AvatarImage*/}
                            {/*    className={"bg-gray-200 p-2"}*/}
                            {/*    src=""*/}
                            {/*  />*/}
                            {/*  <AvatarFallback className={"bg-gray-200"}>*/}
                            {/*    RJ*/}
                            {/*  </AvatarFallback>*/}
                            {/*</Avatar>*/}
                          </div>
                        ) : m.role === "assistant" && m.content.length > 0 ? (
                          <div
                            key={m.id}
                            className="flex items-start space-x-2"
                          >
                            <Avatar className={""}>
                              <AvatarImage
                                className={"bg-gray-200 p-2"}
                                src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABsAAAAgCAMAAADUt/MJAAAAJ1BMVEVHcEwuRzcNDxwLDBkNDxoNDhoMDhoNDxoNEBsNEBsNEBsMDhoNEBwHQsB8AAAADHRSTlMADfMi4zqKo81vU7vgEBwtAAABBklEQVQokW1SWYLFIAiTRRbr/c87Kji1r+XHFiQJwVL+AwT7VctXgPYRTF+1irPW9avWonbBEw1efRA5UmaBBx+48VRVeSOBMIbOdQtbsZ4fN1Kic+kRfvB75gpH3zlzKrbi+KoF5qSReeJ1+0EXzqKEV9hIjQo0rzCEK4zO8IBQ1wBq2NEUpyzpQQIxlKS6FriQu8n2UAxHbhCeNY6fXQuNcIXXYU1iEkqcwwa0mEUwz54f5OKwr+l2KG+X3OuC90DaLDskPdO317S9tveOcn9995273ZMmn82kM1q7+QZUNUSdOtcmF8B8ObxYgBYUxAswyNwp/OHnTzz6fuPm+2h07naW/gAQdw2NikM/bAAAAABJRU5ErkJggg=="
                              />
                              <AvatarFallback>M</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="mr-12 rounded-b-lg rounded-r-lg bg-sky-100 p-2 text-sm text-black">
                                <Markdown>{m.content}</Markdown>
                              </p>
                            </div>
                          </div>
                        ) : null,

                      // <div key={m.id} className="whitespace-pre-wrap">
                      //     {m.role === 'user' ? 'User: ' : 'AI: '}
                      //     {m.content}
                      // </div>
                    )
                  : null}
                <div ref={messagesEndRef} />
              </div>
            </div>
            <form
              onSubmit={handleSubmit}
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              className={"mt-2 h-1/6"}
            >
              <div className="m-auto flex w-full space-x-2 ">
                <div className="grid w-full gap-2">
                  <Textarea
                    placeholder={translation.AITextAreaPlaceholder}
                    onChange={handleInputChange}
                    value={input}
                  />
                  <Button className={"text-white"} type="submit">
                    <Sparkles className="mr-2 h-4 w-4 text-white" />
                    {translation.Submit}
                    {/*  command shift + enter to submit */}
                    <span className="px-3 font-mono text-[15px] text-gray-50/60 dark:text-gray-50/60 ">
                      {" "}
                      ( {translation.SubmitShortcut} ){" "}
                    </span>
                  </Button>
                </div>

                {/*<Input type="text" placeholder="Message" value={input}*/}
                {/*       />*/}
              </div>

              {/*<input*/}
              {/*    className="fixed bottom-0 mb-8  rounded border border-gray-300 p-2 shadow-xl"*/}
              {/*    value={input}*/}
              {/*    placeholder="Say something..."*/}
              {/*    onChange={handleInputChange}*/}
              {/*/>*/}
            </form>
          </SheetContent>
        </Sheet>
      ) : (
        ""
      )}
    </div>
  );
}

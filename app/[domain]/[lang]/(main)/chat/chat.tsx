"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ChatRequest, FunctionCallHandler, nanoid } from "ai";
import { useChat } from "ai/react";
import axios from "axios";
import { Sparkles } from "lucide-react";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
// @ts-ignore
import { v4 as uuidv4 } from "uuid";

const chatId = uuidv4();
const userId =
  typeof window !== "undefined" ? localStorage.getItem("userId") : "";
export async function getHistory() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/historique/${userId}`,
    );
    return await res.json();
  } catch (e: any) {
    console.log("getHistory", e.message);
  }
  return [];
}
function ChatAi() {
  const [history, setHistory] = useState([]);
  const [chatMessage, setChatMessage] = useState([]);
  const [chatExistingId, setChatExistingId] = useState("");

  const functionCallHandler: FunctionCallHandler = async (
    chatMessages,
    functionCall,
  ) => {
    // console.log("functionCall")
    if (functionCall.name === "execute_sql") {
      // console.log("functionCall.arguments", functionCall.arguments)
      let results: any[] = [];
      if (functionCall.arguments) {
        const parsedFunctionCallArguments = JSON.parse(functionCall.arguments);
        // You now have access to the parsed arguments here (assuming the JSON was valid)
        // If JSON is invalid, return an appropriate message to the model so that it may retry?
        // console.log(parsedFunctionCallArguments)
        results = await axios.post(
          process.env.NEXT_PUBLIC_API_URL + "/execute",
          {
            sql: parsedFunctionCallArguments.sql,
          },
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
    }
  };
  const { messages, input, handleInputChange, handleSubmit } = useChat({
    api: `/api/chat-w-s?userId=${userId}&chatId=${
      chatExistingId.length > 0 ? chatExistingId : chatId
    }`,
    experimental_onFunctionCall: functionCallHandler,
  });
  const messagesEndRef = useRef(null);
  useEffect(() => {
    if (messagesEndRef.current) {
      let a: any = messagesEndRef.current;
      a.scrollIntoView({ behavior: "smooth" });
    }
    getHistory().then((data) => {
      if (data.length <= 0) {
        return [];
      }
      const groupdata = data.reduce(
        (
          acc: { [x: string]: any[] },
          item: { [x: string]: any; chatId: any },
        ) => {
          const { chatId, ...rest } = item;
          if (!acc[chatId]) {
            acc[chatId] = [];
          }
          acc[chatId].push(rest);
          return acc;
        },
        {},
      );

      setHistory(groupdata);
    });
  }, []);

  const handleSelected = (chatId: string) => {
    const filteredData = Object.keys(history)
      .filter((key) => key === chatId)
      .map((key: any) => history[key]);
    setChatMessage(filteredData);
    setChatExistingId(chatId);
  };
  const handleNewChat = () => {
    window.location.reload();
  };

  return (
    <div className="absolute m-0 flex h-[80%] w-full overflow-hidden p-0">
      <div className="flex flex-1 overflow-hidden">
        <aside className="relative hidden w-[450px] overflow-y-auto border-e-[1px] border-current bg-slate-50 px-2 sm:block">
          <ul>
            {Object.keys(history).map((key: any) => {
              // @ts-ignore
              const firstQuestion = history[key][0]?.question;
              return (
                <li
                  key={key}
                  className="mt-4 h-12 w-full cursor-pointer rounded bg-slate-100 py-4 text-center align-[4px] text-sm hover:bg-slate-200"
                >
                  <div
                    onClick={() => {
                      handleSelected(key);
                    }}
                  >
                    {firstQuestion}
                  </div>
                </li>
              );
            })}
          </ul>
          <div className=" absolute bottom-4 z-20 grid w-[300px] ">
            <Button onClick={() => handleNewChat()}>New chat</Button>
          </div>
        </aside>
        <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0  ">
          <div className="w-[700px] sm:w-[740px] ">
            <div className="h-5/6 overflow-auto ">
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
                    <p className="mr-10 rounded-b-lg rounded-r-lg bg-sky-100 p-2 text-sm">
                      Hi, I am MUUTAA AI. I am here to assist and provide
                      information to the best of my abilities.
                    </p>
                  </div>
                </div>

                {chatMessage.length > 0
                  ? // @ts-ignore
                    chatMessage.flatMap((dt: any) =>
                      dt.map((data: any) => (
                        <div key={data.question}>
                          <div className="flex items-start justify-end space-x-2">
                            <div>
                              <p className="mb-3 ml-10 rounded-b-lg rounded-r-lg bg-gray-200 p-2 text-sm">
                                {data.question}
                              </p>
                            </div>
                            <Avatar className={""}>
                              <AvatarImage
                                className={"bg-gray-200 p-2"}
                                src=""
                              />
                              <AvatarFallback className={"bg-gray-200"}>
                                RJ
                              </AvatarFallback>
                            </Avatar>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Avatar className={""}>
                              <AvatarImage
                                className={"bg-gray-200 p-2"}
                                src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABsAAAAgCAMAAADUt/MJAAAAJ1BMVEVHcEwuRzcNDxwLDBkNDxoNDhoMDhoNDxoNEBsNEBsNEBsMDhoNEBwHQsB8AAAADHRSTlMADfMi4zqKo81vU7vgEBwtAAABBklEQVQokW1SWYLFIAiTRRbr/c87Kji1r+XHFiQJwVL+AwT7VctXgPYRTF+1irPW9avWonbBEw1efRA5UmaBBx+48VRVeSOBMIbOdQtbsZ4fN1Kic+kRfvB75gpH3zlzKrbi+KoF5qSReeJ1+0EXzqKEV9hIjQo0rzCEK4zO8IBQ1wBq2NEUpyzpQQIxlKS6FriQu8n2UAxHbhCeNY6fXQuNcIXXYU1iEkqcwwa0mEUwz54f5OKwr+l2KG+X3OuC90DaLDskPdO317S9tveOcn9995273ZMmn82kM1q7+QZUNUSdOtcmF8B8ObxYgBYUxAswyNwp/OHnTzz6fuPm+2h07naW/gAQdw2NikM/bAAAAABJRU5ErkJggg=="
                              />
                              <AvatarFallback>M</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="mr-12 rounded-b-lg rounded-r-lg bg-sky-100 p-2 text-sm">
                                {data.messageFinal}
                              </p>
                            </div>
                          </div>
                        </div>
                      )),
                    )
                  : null}
                {messages.length > 0
                  ? messages.map((m) =>
                      m.role === "user" && m.content.length > 0 ? (
                        <div
                          key={m.id}
                          className="flex items-start justify-end space-x-2"
                        >
                          <div>
                            <p className="ml-10 rounded-b-lg rounded-r-lg bg-gray-200 p-2 text-sm">
                              {m.content}
                            </p>
                          </div>
                          <Avatar className={""}>
                            <AvatarImage className={"bg-gray-200 p-2"} src="" />
                            <AvatarFallback className={"bg-gray-200"}>
                              RJ
                            </AvatarFallback>
                          </Avatar>
                        </div>
                      ) : (
                        ""
                      ),
                    )
                  : ""}
                {messages.length > 0
                  ? messages.map((m) =>
                      m.role === "assistant" && m.content.length > 0 ? (
                        <div key={m.id} className="flex items-start space-x-2">
                          <Avatar className={""}>
                            <AvatarImage
                              className={"bg-gray-200 p-2"}
                              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABsAAAAgCAMAAADUt/MJAAAAJ1BMVEVHcEwuRzcNDxwLDBkNDxoNDhoMDhoNDxoNEBsNEBsNEBsMDhoNEBwHQsB8AAAADHRSTlMADfMi4zqKo81vU7vgEBwtAAABBklEQVQokW1SWYLFIAiTRRbr/c87Kji1r+XHFiQJwVL+AwT7VctXgPYRTF+1irPW9avWonbBEw1efRA5UmaBBx+48VRVeSOBMIbOdQtbsZ4fN1Kic+kRfvB75gpH3zlzKrbi+KoF5qSReeJ1+0EXzqKEV9hIjQo0rzCEK4zO8IBQ1wBq2NEUpyzpQQIxlKS6FriQu8n2UAxHbhCeNY6fXQuNcIXXYU1iEkqcwwa0mEUwz54f5OKwr+l2KG+X3OuC90DaLDskPdO317S9tveOcn9995273ZMmn82kM1q7+QZUNUSdOtcmF8B8ObxYgBYUxAswyNwp/OHnTzz6fuPm+2h07naW/gAQdw2NikM/bAAAAABJRU5ErkJggg=="
                            />
                            <AvatarFallback>M</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="mr-12 rounded-b-lg rounded-r-lg bg-sky-100 p-2 text-sm">
                              {m.content}
                            </p>
                          </div>
                        </div>
                      ) : (
                        ""
                      ),
                    )
                  : ""}
                <div ref={messagesEndRef} />
              </div>
              <div
                className={
                  " fixed bottom-9 z-20 ml-[350px] h-[200px] w-[450px] content-center overflow-y-auto text-center"
                }
              >
                <form onSubmit={handleSubmit} className={"mt-2 h-1/6"}>
                  <div className="m-auto flex w-full space-x-2 ">
                    <div className="grid w-full gap-2">
                      <Textarea
                        placeholder="Type your question here."
                        onChange={handleInputChange}
                        value={input}
                      />
                      <Button className={""} type="submit">
                        <Sparkles className="mr-2 h-4 w-4 text-white" />
                        Ask
                      </Button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatAi;

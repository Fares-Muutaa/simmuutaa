import {
  OpenAIStream,
  StreamingTextResponse,
  experimental_StreamData,
} from "ai";
import OpenAI from "openai";
import type { ChatCompletionCreateParams } from "openai/resources/chat";

// Create an OpenAI API client (that's edge friendly!)
const openai = new OpenAI({
  apiKey: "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",
  apiVersion: "2023-05-15",
  apiType: "azure",
  apiBase: "https://muutaa-openai-east-ca.openai.azure.com/",
});

// IMPORTANT! Set the runtime to edge
export const runtime = "edge";

const functions: ChatCompletionCreateParams.Function[] = [
  {
    name: "get_current_weather",
    description: "Get the current weather.",
    parameters: {
      type: "object",
      properties: {
        format: {
          type: "string",
          enum: ["celsius", "fahrenheit"],
          description: "The temperature unit to use.",
        },
      },
      required: ["format"],
    },
  },

  {
    name: "eval_code_in_browser",
    description: "Execute javascript code in the browser with eval().",
    parameters: {
      type: "object",
      properties: {
        code: {
          type: "string",
          description: `Javascript code that will be directly executed via eval(). Do not use backticks in your response.
             DO NOT include any newlines in your response, and be sure to provide only valid JSON when providing the arguments object.
             The output of the eval() will be returned directly by the function.`,
        },
      },
      required: ["code"],
    },
  },
  {
    name: "search_hotels",
    description:
      "Retrieves hotels from the search index based on the parameters provided",
    parameters: {
      type: "object",
      properties: {
        location: {
          type: "string",
          description: "The location of the hotel (i.e. Seattle, WA)",
        },
        max_price: {
          type: "number",
          description: "The maximum price for the hotel",
        },
        features: {
          type: "string",
          description:
            "A comma separated list of features (i.e. beachfront, free wifi, etc.)",
        },
      },
      required: ["location"],
    },
  },
];

export async function POST(req: Request) {
  const { messages } = await req.json();

  const response = await openai.chat.completions.create({
    model: "gpt-4-1106-preview",
    stream: true,
    messages,
    functions,
  });

  const data = new experimental_StreamData();
  const stream = OpenAIStream(response, {
    experimental_onFunctionCall: async (
      { name, arguments: args },
      createFunctionCallMessages,
    ) => {
      if (name === "get_current_weather") {
        // Call a weather API here
        const weatherData = {
          temperature: 20,
          unit: args.format === "celsius" ? "C" : "F",
        };

        data.append({
          text: "Some custom data",
        });

        const newMessages = createFunctionCallMessages(weatherData);
        return openai.chat.completions.create({
          messages: [...messages, ...newMessages],
          stream: true,
          model: "gpt-4-1106-preview",
        });
      }
    },
    onCompletion() {
      // completion
      // do nothing
    },
    onFinal() {
      //completion
      data.close();
    },
    experimental_streamData: true,
  });

  data.append({
    text: "Hello, how are you?",
  });

  return new StreamingTextResponse(stream, {}, data);
}

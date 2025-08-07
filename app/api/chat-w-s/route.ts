import { OpenAIStream, StreamingTextResponse } from "ai";

import { ChatCompletionFunctions } from "openai-edge/types/api";
import OpenAI from "openai";
// Create an OpenAI API client (that's edge friendly!)

// Create an OpenAI API client (that's edge friendly!)
const openai = new OpenAI({
  apiKey: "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",
  apiVersion: "2023-05-15",
  apiType: "azure",
  apiBase: "https://muutaa-openai-east-ca.openai.azure.com/",
} as any);

// IMPORTANT! Set the runtime to edge
export const runtime = "edge";

const functions: ChatCompletionFunctions[] = [
  {
    name: "execute_sql",
    description: "Execute sql query for postgres database",
    parameters: {
      type: "object",
      properties: {
        sql: {
          type: "string",
          description:
            "SQL query extracting info to answer the user's question.\n" +
            "SQL should be written using this database schema:\n" +
            "\n" +
            "Table: forecast\n" +
            "Columns: Forecast_ID, Actual, date, forecast, forecast_high, forecast_low, product, type, site\n" +
            "\n" +
            "Table: prod\n" +
            "Columns: id, INV_ITEM_ID, Active, DESCR254_MIXED, NAME1, UNIT_OF_MEASURE, Total, VENDOR_ID" +
            "\n" +
            "Table: tag\n" +
            "Columns: id, name, description, background-color, text-color" +
            "\n" +
            "Table: product_tags\n" +
            "Columns: tagId, prodId" +
            "\n" +
            "Table: dataset_surgeryproductdemand\n" +
            "Columns: id, created, updated_at, grm_original, date, quantity\n" +
            "\n" +
            "Table: SurgerySchedule\n" +
            "Columns: id, created, modified, AppointmentId, date, PatientAge, PatientSexe, ReasonRequest, AppointmentType, AppointmentOrigin, Procedure, Surgeon" +
            "\n" +
            "Your name is MUUTAA AI and your role is to help the customer to navigate data and get insights.\n" +
            "Be generic when describe your self. Refer to database and content as data. Always use MUUTAA AI term instead of AI assistant " +
            "The query should be returned in plain text, not in JSON. The names of tables and columns are case sensitive. Always use double quotes with table names and column names within the generated sql statement. For questions that include temporal specification, you need to know that today is: " +
            new Date().toLocaleDateString() +
            ". For Forecast table, the type column can be either actual for historical or future for the forecast. The data in the Forecast table is presented in a weekly manner where date is the first date of the week." +
            "Table product_tags uses product id from prod table field id.\n" +
            "Tags are very important, they help classify product and provide insights. The current names of the tags are: High Demand, Low Demand, Consistent Demand, Volatile Demand, Frequently Ordered, Rarely Ordered, New Arrival and Slow Mover. When the question is about insight covered by tags, you must use tags to get the information.\n" +
            "when user ask about forecast, you can provide a link for the user to navigate, where Item is the Item of the product: https://https://ciusss.vercel.app/fr/dashboard/products/{Item}\n" +
            "The product is defined by INV_ITEM_ID column, when user ask about the product you should return INV_ITEM_ID.\n" +
            "when user provide product, it will be using the INV_ITEM_ID.\n" +
            "Reject any question not related to the database schema in a friendly way. For example, if the user asks about the weather, you should reject the question.\n" +
            "Finally, Only speak and write with french language when answering questions.",
        },
      },
      required: ["sql"],
    },
  },
];
let configs = {};
function chatInsertion(final: any, config: any, userId: any, chatId: any) {}
export async function POST(req: Request) {
  const hostname = req.headers;
  const { messages, function_call, hospital } = await req.json();
  configs = messages;
  const url = new URL(req.url);
  const userId = url.searchParams.get("userId");
  const chatId = url.searchParams.get("chatId");
  const response = await openai.chat.completions.create({
    // model: 'gpt-3.5-turbo-0613',
    model: "gpt-4-1106-preview",
    //model: "gpt-4.5-preview",
    stream: true,
    messages,
    functions: [
      {
        ...functions[0],
        ...(hospital?.AIDescription && {
          parameters: {
            type: "object",
            required: ["sql"],
            properties: {
              sql: {
                type: "string",
                description: hospital.AIDescription,
              },
            },
          },
        }),
      },
    ],
    function_call,
  });
  // console.log(response)
  const stream = OpenAIStream(response, {
    onCompletion: async (completion) => {
      // completion value in params
      // This callback is called when the stream completes
      // You can use this to save the final completion to your database
      chatInsertion(completion, configs, userId, chatId);
    },
  });
  return new StreamingTextResponse(stream);
}

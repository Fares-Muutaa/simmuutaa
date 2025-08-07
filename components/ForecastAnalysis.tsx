"use client";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {Sparkles} from "lucide-react";
import {Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,} from "@/components/ui/tooltip";
import {Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow,} from "@/components/ui/table";
import {Button} from "@/components/ui/button";
import * as React from "react";
import {useEffect, useState} from "react";
import {codeColor, currentDate} from "@/utils";
import {Message, useChat} from "ai/react";

export default function ForecastAnalysis({
  analysisImageRef,
  ProductDetailsDictonary,
  id_product,
  forecast,
  forecastMetrics,
  selectedSite,
  locale,
}: any) {
  const { messages, append } = useChat({});
  const [assistantMessages, setAssistantMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true); // État pour le chargement

  const fcstMetrics: any = forecastMetrics?.filter(
    (it: any) => it.dept === selectedSite,
  )?.[0];

  useEffect(() => {
    // Filtrer les messages pour ne garder que ceux de l'assistant
    const assistantMsgs = messages.filter(
      (msg: any) => msg.role === "assistant",
    );
    // Mettre à jour les messages de l'assistant dans l'état local
    setAssistantMessages(assistantMsgs);
    // Mettre à jour l'état de chargement en fonction de la présence de messages de l'assistant
    setLoading(assistantMsgs.length === 0);
  }, [messages]);

  useEffect(() => {
    if (forecast.length > 0) {
      const formattedForecast = forecast
        .map((item: any) => {
          return `
      Actual: ${item.Actual},
      Forecast_ID: ${item.Forecast_ID},
      Date: ${item.date},
      Forecast: ${item.forecast},
      Forecast High: ${item.forecast_high},
      Forecast Low: ${item.forecast_low},
      Product: ${item.product},
      Site: ${item.site},
      Type: ${item.type}
    `;
        })
        .join("\n");
      // Ajoutez automatiquement la question lorsque la page se charge
      append({
        content: `You are a data expert analysis, Please analyze the following data for 
      ${formattedForecast}
      
        The forecast was generated based on the historical demand data. In the csv, 'product_code' is the code of the product, 'forecast' is the value of the forecast, 'date' is the forecast date,'type' is showing if the values are for historical data (when type = training) or forecast data (when type = future), and 'DEPT' is the site.
        Based on this data, could you provide an interpretation similar to the one given for the previous product? Here are some key points to consider:

      Historical demand: [mention the average historical demand and any notable trends or patterns]
      Demand volatility: [include information about volatility in historical demand, such as standard deviation]
      Trend analysis: [describe any observed trends in demand, whether increasing, decreasing, or stable]
      Recent demand: [provide details about the most recent historical demand]
      Forecasted demand: [mention any forecasted peaks, troughs, or average demand levels]
      Analyse the forecast and provide a qualitative and quantitative analyses. 
      Observe the pattern of the forecast to provide any finding. Provide detailed analysis, with exceptional expressions, use human readable format for dates. 
      Please generate an interpretation considering these aspects in one short paragraph (number of words less than 120). I dont want details , just the necessary.

After your analyzis, add new short paragraph in case of anomalies. it is about anomaly and alerts if present. You need to be able to detect anomaly to demonstrate you can interpret trends and alert users when needed. be clear and use the word anomaly and alert for this paragraph. 
      between the two paragraphs, add a special symbol $$, it will allows me to break the paragraphs. Avoid detecting issues and anomaly in the forecast. Anomaly is about the historical data, not the forecast.

      language is ${locale === "en" ? "English" : "French"}.

   
    
`,
        role: "user",
      });
    }
  }, [forecast]);

  return (
    <Card
      ref={analysisImageRef}
      id={`${ProductDetailsDictonary.ForecastMetricsTitle?.split(" ").join(
        "_",
      )}_${id_product}_${currentDate}`}
    >
      <CardHeader>
        <div className="flex w-full flex-row items-center justify-between">
          <div className="w-fit">
            <CardTitle>{ProductDetailsDictonary.ForecastAnalysis}</CardTitle>
          </div>
          {forecastMetrics?.length &&
          fcstMetrics?.quality_group &&
          (fcstMetrics?.quality_group === "Good" ||
            fcstMetrics?.quality_group === "Excellent") ? (
            <div
              className={`flex flex-row flex-nowrap items-center justify-end rounded`}
            >
              <div className={"mr-auto"}>
                <Badge
                  className={`${
                    codeColor[forecastMetrics?.[0]?.quality_group] ||
                    "bg-green-300"
                  }`}
                >
                  <Sparkles className="mr-2 inline h-4 w-4 text-white" />

                  {ProductDetailsDictonary?.[fcstMetrics?.quality_group] ||
                    fcstMetrics?.quality_group}
                </Badge>
              </div>
            </div>
          ) : (
            ""
          )}
        </div>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          {forecastMetrics?.length &&
          fcstMetrics &&
          (fcstMetrics?.smape || fcstMetrics?.mae || fcstMetrics?.mse) ? (
            <Table>
              <TableCaption>
                {ProductDetailsDictonary.ForecastMetricsTitle}
              </TableCaption>

              <TableHeader>
                <TableRow>
                  <TableHead>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          className="cursor-pointer text-center"
                        >
                          MAE
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>MAE</TooltipContent>
                    </Tooltip>
                  </TableHead>
                  <TableHead>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          className="cursor-pointer text-center"
                        >
                          MSE
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>MSE</TooltipContent>
                    </Tooltip>
                  </TableHead>
                  <TableHead>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          className="cursor-pointer text-center"
                        >
                          SMAPE
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>SMAPE</TooltipContent>
                    </Tooltip>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    {fcstMetrics.mae
                      ? parseFloat(fcstMetrics.mae).toFixed(2)
                      : ""}
                  </TableCell>
                  <TableCell>
                    {fcstMetrics.mse
                      ? parseFloat(fcstMetrics.mse).toFixed(2)
                      : ""}
                  </TableCell>
                  <TableCell>
                    {fcstMetrics.smape
                      ? parseFloat(fcstMetrics.smape).toFixed(2)
                      : ""}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          ) : (
            ""
          )}

          <div className="flex flex-col">
            {forecast && forecast.length > 0 ? (
              <>
                {loading ? (
                  <div className="animate-pulse text-gray-700">
                    <Sparkles className="mr-2 inline h-4 w-4 text-blue-500" />
                    {ProductDetailsDictonary.AnalyzingTheForecast}...
                  </div>
                ) : (
                  <div className="flex flex-col">
                    {assistantMessages.length > 0 &&
                      assistantMessages.map((m: Message) => (
                        <div
                          key={m.id}
                          className="my-4 text-justify text-sm leading-7 "
                        >
                          {m.content.split("$$").map((paragraph, index) => (
                              <p key={index}>
                                {paragraph
                                    .split(/(anomaly|alert)/i)
                                    .map((part, i) =>
                                        /anomaly|alert/i.test(part) ? (
                                            <strong key={i} style={{ color: "red" }}>
                                              {part}
                                            </strong>
                                        ) : (
                                            part
                                        ),
                                    )}
                              </p>
                          ))}
                        </div>
                      ))}
                    <p className={"mt-4 text-right"}>
                      <Sparkles className="mr-2 inline h-4 w-4 text-blue-500" />
                      {ProductDetailsDictonary.PoweredbyAI}
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div>{ProductDetailsDictonary.NoDataForInterpretation}</div>
            )}
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}

"use client";

import { PresetSave } from "@/components/preset-save";
import { PresetShare } from "@/components/preset-share";
import { Button } from "@/components/ui/button"; // Import the new Textarea component
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useToast } from "@/components/ui/use-toast";
import { fetchTags } from "@/utils/api";
import { DropdownMenuCheckboxItemProps } from "@radix-ui/react-dropdown-menu/dist";
import { Cross2Icon, FileIcon } from "@radix-ui/react-icons";
import { ColumnDef } from "@tanstack/react-table";
import axios from "axios";
import { stringify } from "csv-stringify";
import ReactEcharts from "echarts-for-react";
import { CheckCircle2, ChevronDown, Sparkles } from "lucide-react";
import React, { useEffect, useState } from "react";

async function getPlaygroundById(id: string) {
  const res = await fetch(
    process.env.NEXT_PUBLIC_API_URL + `/upload/playgroundUserData/${id}`,
    { cache: "no-store" },
  );
  // The return value is *not* serialized
  // You can return Date, Map, Set, etc.

  // Recommendation: handle errors
  if (!res.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data getPlaygroundById");
  }

  return res.json();
}

async function getPlaygroundNameById(id: string) {
  const res = await fetch(
    process.env.NEXT_PUBLIC_API_URL + `/upload/playgroundName/${id}`,
    { cache: "no-store" },
  );
  // The return value is *not* serialized
  // You can return Date, Map, Set, etc.
  // console.log(res);
  // Recommendation: handle errors
  if (!res.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data getPlaygroundById");
  }

  return res.json();
}
const getChartOption = (id: any, idData: any) => {
  // console.log(idData);
  const dates = idData.map((item: any) => item.date);
  const actual_date_values = idData.map((item: any) => parseFloat(item.actual)); // Convert to number
  const forecast_date_values = idData.map((item: any) =>
    parseFloat(item.forecast),
  ); // Convert to number
  const lower_forecast_date_values = idData.map((item: any) =>
    parseFloat(item.forecast_low),
  ); // Convert to number
  const high_forecast_date_values = idData.map((item: any) =>
    parseFloat(item.forecast_high),
  ); // Convert to number

  return {
    color: ["#273045", "#4fa7de"],
    xAxis: {
      type: "category",
      data: dates,
      axisLabel: {
        formatter: function (value: any) {
          // Function formatter
          return new Date(value).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          });
        },
      },
    },
    tooltip: {
      trigger: "axis",
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: "Actual",
        data: actual_date_values,
        type: "line",
        smooth: true,
      },
      {
        name: "Forecast",
        data: forecast_date_values,
        type: "line",
        smooth: true,
      },
      {
        name: "Lower Forecast",
        type: "line",
        data: lower_forecast_date_values,
        lineStyle: {
          opacity: 0,
        },
        smooth: true,
        stack: "confidence-band",
        symbol: "none",
      },
      {
        name: "Upper Forecast",
        type: "line",
        data: high_forecast_date_values,
        smooth: true,
        lineStyle: {
          opacity: 0,
        },
        areaStyle: {
          color: "#ccc",
        },
        stack: "confidence-band",
        symbol: "none",
      },
    ],
    legend: {
      data: ["Actual", "Forecast"],
    },
    title: {
      text: "Product " + id,
    },
    dataZoom: [
      {
        // type: 'inside',
        // startvalue: 0,
        start: 0,
        end: 100,
      },
      // {
      //     start:
      //         1 +
      //         parseInt(
      //             (
      //                 (100 * actual_data.length) /
      //                 (forecast_data.length + actual_data.length)
      //             ).toFixed(0)
      //         ),
      //     end: 100,
      // },
    ],
  };
};

function transformData(data: any) {
  const result: any = {};

  // Parcourez les données
  data.forEach((item: any) => {
    const id = item.product;
    const date = item.date;
    const actual = item.Actual;
    const forecast = item.forecast;
    const forecast_high = item.forecast_high;
    const forecast_low = item.forecast_low;

    // Si l'ID n'existe pas encore dans le résultat, créez une entrée vide pour cet ID
    if (!result[id]) {
      result[id] = [];
    }

    // Ajoutez l'objet contenant la date et la quantité à l'ID correspondant
    result[id].push({
      date,
      actual,
      forecast,
      forecast_high,
      forecast_low,
    });
  });

  return result;
}
interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  domain: string;
  tableTranslation: {
    checkFilters: string;
    emptyData: string;
    pleaseWait: string;
    SearchDescription: string;
    Page: string;
    Forecast: string;
    Rowsperpage: string;
    of: string;
    View: string;
    Togglecolumns: string;
    Noresults: string;
    Selectdaterange: string;
    Tags: string;
    Reset: string;
    row: string;
    selected: string;
    Pickadate: string;
    DateOperator: string;
    total: string;
  };
  pageSizeOptions: number[];
  initialState: any;
  paginationMode: string;
  pageSize: number; // rowPerpage
  onPaginationModelChange: (model: { page: number; pageSize: number }) => void;
  getNewData: any;
  setSelectedTags: any;
  selectedTags: number[] | any;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  page: number;
  meta: any;
  loading: boolean;
  setLoading: any;
  [key: string]: any;
  tagsDictonary: {
    [key: string]: string;
  };
  // loading: boolean;
}
type Checked = DropdownMenuCheckboxItemProps["checked"];
export default function PlaygroundIdPage({
  id,
  domain,
  tagsDictonary,
  tableTranslation,
}: {
  id: string;
  domain: string;
  tagsDictonary: any;
  tableTranslation: any;
}) {
  const [selectedValues, setSelectedValues] = React.useState<string[]>([]);

  const [jsonData, setJsonData] = useState(null);
  const [chartData, setChartData] = useState(null);
  const [tagNames, setTagNames] = useState<any>(null);
  const [currentTag, setCurrentTag] = useState<any>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [separatedData, setSeparatedData] = useState({});
  const [feedbackText, setFeedbackText] = useState("");
  const [numberOfProducts, setNumberOfProducts] = useState([]);
  const [numberOfRecords, setNumberOfRecords] = useState([]);
  const idOptions = Object.keys(separatedData);
  console.log(idOptions[0]);
  const [selectedIds, setSelectedIds] = useState<any>([]);

  const handleIdSelection = (id: any, checked: any) => {
    if (checked) {
      setSelectedIds([...selectedIds, id]);
    } else {
      setSelectedIds(
        selectedIds.filter((selectedId: any) => selectedId !== id),
      );
    }
  };
  console.log(selectedIds);

  // console.log(getPlaygroundById(params.id));
  const handleCheckboxChange = (value: string, checked: Checked) => {
    if (checked) {
      // Lorsqu'une case à cocher est cochée, ajoutez la valeur à la liste des valeurs sélectionnées.
      setSelectedValues([...selectedValues, value]);
    } else {
      // Lorsqu'une case à cocher est décochée, retirez la valeur de la liste des valeurs sélectionnées.
      setSelectedValues(selectedValues.filter((val) => val !== value));
    }
  };
  // useEffect(() => {
  //   // Fetch your data or perform any other initial setup here

  //   // Select the first item in idOptions by default
  //   if (idOptions.length > 0) {
  //     handleIdSelection(idOptions[0], true);
  //   }
  // }, [idOptions]);

  const options = Object.keys(separatedData).map((productId) => ({
    value: productId,
    label: productId,
  }));
  React.useEffect(() => {
    fetchTags(domain).then((data) => {
      console.log(data);
      setCurrentTag(data);
      setTagNames(
        data.map((tag: any) => ({
          id: tag.id,
          value: tagsDictonary[tag.name] || tag.name,
          label: tagsDictonary[tag.name] || tag.name,
          checked: false,
          icon: CheckCircle2,
        })),
      );
      console.log(tagNames);
    });
  }, []);
  console.log(tagNames);
  const downloadCsv = (dataToDownload: any, filename: any) => {
    stringify(dataToDownload, { header: true }, (err, output) => {
      if (err) throw err;
      const blob = new Blob([output], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${filename}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };
  const sendEmailWithCSV = async () => {
    try {
      const data = await getPlaygroundNameById(id);
      const userdata = await getPlaygroundById(id);
      const username = userdata.username;
      const emailContent = `
    <!DOCTYPE html>
    <html lang="en">
    
    <head>
      <title>Your Data Request</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background-color: #f4f4f4;
          margin: 0;
          padding: 0;
        }
    
        .container {
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
          background-color: white;
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
    
        h1 {
          color: #333;
          margin-top: 20px;
        }
    
        h2 {
          color: #3481ee;
          margin-top: 10px;
        }
    
        p {
          color: #555;
          margin-top: 10px;
        }
    
        .button {
          display: inline-block;
          background-color: #4c6d91;
          color: white;
          padding: 10px 20px;
          border-radius: 5px;
          text-decoration: none;
          margin-top: 20px;
        }
    
        .logo {
          max-width: 200px;
          height: auto;
          margin-bottom: 20px;
        }
      </style>
    </head>
    
    <body>
      <div class="container">
        <img class="logo" src="https://i2.wp.com/muutaa.com/wp-content/uploads/2021/03/Final-Logo-1.png?fit=2033%2C614&ssl=1" alt="Muutaa Logo">
        <h1>Your Data Request</h1>
        <h2>Hello ${username}!</h2>
        <p>We're pleased to inform you that your requested data is ready for download. This data includes the forecast of products.</p>
        <p>If you have any questions or need further assistance, feel free to reach out to our support team.</p>
        <p>Thank you for using our service!</p>
        <p>Best regards,</p>
        <p>The Muutaa Team</p>
      </div>
    </body>
    
    </html>
    
  `;

      const myJSON = JSON.stringify(separatedData);
      // console.log(myJSON);
      const response = await axios.post(
        process.env.NEXT_PUBLIC_API_URL + "/upload/send",
        {
          from: "Muutaa Inc. Playground <muutaa@resend.dev>",
          to: ["ladibfares@yahoo.fr"],
          subject: "CSV Data via Email",
          html: emailContent,
          attachments: [
            {
              filename: "data.csv",
              content: myJSON,
            },
          ],
        },
      );
      toast({
        title: "Email Sent !",
        description: "The data has been sent to your email",
        // status: "success",
        variant: "successful",
        duration: 5000,
      });
      // console.log(response.data);
    } catch (error: any) {
      console.error("Error sending email:", error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      if (id) {
        try {
          const response = await fetch(
            process.env.NEXT_PUBLIC_API_URL + `/upload/${id}`,
          );
          if (response.ok) {
            const data = await response.json();
            // console.log(data);
            setJsonData(data);
            // console.log(jsonData)
            const uniqueIds: any = new Set(
              data.map((element: any) => element.id),
            );
            // console.log(uniqueIds)

            setNumberOfProducts(uniqueIds.size);
            setNumberOfRecords(data.length);
          } else {
            console.error("Error:", response.status);
          }
        } catch (error) {
          console.error("Error:", error);
        }
      }
    };

    fetchData();
  }, [id]);

  useEffect(() => {
    const fetchData = async () => {
      if (id) {
        try {
          const response = await fetch(
            process.env.NEXT_PUBLIC_API_URL +
              `/upload/playgroundForecast/${id}`,
          );
          if (response.ok) {
            const data = await response.json();
            // console.log(data);
            setChartData(data);
          }
        } catch (error) {
          console.error("Error:", error);
        }
      }
    };

    fetchData();
  }, [id]);
  //console.log(numberOfProducts)
  useEffect(() => {
    if (chartData) {
      // Log the jsonData when it changes
      // console.log(chartData);
      setSeparatedData(transformData(chartData));
      // console.log(separatedData);
    }
  }, [chartData]);
  // console.log(separatedData);
  const { toast } = useToast();
  console.log(separatedData);
  const checkTaskStatus = async () => {
    const statusResponse = await fetch(
      process.env.NEXT_PUBLIC_API_URL + `/upload/task/${id}/data`,
    );
    const statusData = await statusResponse.json();
    // console.log(statusData.status);
    if (statusData.status === "completed") {
      console.log("Task status is completed.");
      setIsLoading(false); // Set isLoading to false when the task is completed

      // Display the charts here or handle the data as needed
      // Trigger the redirection to the loading page
      // setSeparatedData(transformData(jsonData)); // No need to set the data here, it's done in the jsonData useEffect
    } else {
      // Task status is still "in_progress", check again after a short delay
      setTimeout(checkTaskStatus, 0); // Polling interval: 2 seconds
    }
  };
  const combinedData = {
    playgroundId: id,
    feedbackMessage: feedbackText,
  };

  const combinedDataToSend = JSON.stringify(combinedData);
  const handleSendFeedback = async () => {
    try {
      const response = await fetch(
        process.env.NEXT_PUBLIC_API_URL + "/upload/feedback",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: combinedDataToSend,
        },
      );

      if (response.ok) {
        console.log("Feedback sent successfully");
        // Clear the feedback text after sending
        setFeedbackText("");
        toast({
          title: "Thank You For Your Feedback ! 👌",
          description: "See you soon !",
          variant: "successful",
        });
      } else {
        console.error("Failed to send feedback");
        // Handle error, show error message to the user, etc.
      }
    } catch (error) {
      console.error("Error sending feedback:", error);
      // Handle error, show error message to the user, etc.
    }
  };

  return (
    <div className="container  mx-auto w-full ">
      <div className="mb-5">
        <h1 className="mb-5 text-4xl font-bold tracking-tight">
          Data Intelligence Challenge
        </h1>
        <p className="mb-3 text-2xl text-foreground">Welcome back Fares</p>
        <p className="text-1xl mb-3 text-foreground">Here are your results</p>
        <p className="text-1xl font-bold text-primary">
          Make sure you copy the link and save it somewhere if you wish to
          re-consult the results!{" "}
        </p>
      </div>
      {/* Render the charts */}

      <>
        <div className="col-span-3 mb-5 mt-3 flex md:col-span-2">
          <div className="mr-5">
            <div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className=" border border-primary bg-sky-100 px-2  text-foreground lg:px-3 ">
                    Product Code
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>IDs</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {idOptions.map((id) => (
                    <DropdownMenuCheckboxItem
                      key={id}
                      checked={
                        selectedIds.length > 0
                          ? selectedIds.includes(id)
                          : selectedIds.includes(id)
                      }
                      onCheckedChange={(checked) =>
                        handleIdSelection(id, checked)
                      }
                    >
                      {id}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          <div className="flex space-x-5">
            <Button className="border border-primary bg-sky-100 px-2 text-foreground lg:px-3">
              Delete Data and Forecast
              <Cross2Icon className="ml-2 h-4 w-4" />
            </Button>

            <PresetShare />

            <Button
              onClick={sendEmailWithCSV}
              className="border border-primary bg-sky-100 px-2 text-foreground lg:px-3"
            >
              Send csv via Email
              <FileIcon className="ml-2 h-4 w-4" />
            </Button>

            <PresetSave />
          </div>
        </div>
        {/* {Object.entries(separatedData).map(([id, idData]) => {
              if (id) {
                return (
                  <Card  key={id} className="mb-5" >
                  <CardHeader>
                    <CardTitle>Chart for Product ID: {id}</CardTitle>
                  </CardHeader>

                  <CardContent>
                    <ReactEcharts option={getChartOption(idData)} />
                  </CardContent>

                </Card>
                );
              }
              return null;
            })} */}

        {Object.entries(separatedData).map(([id, idData], index) => {
          if (
            (selectedIds.length === 0 && index === 0) ||
            selectedIds.includes(id)
          ) {
            return (
              <div
                key={index}
                className="grid gap-4 md:grid-cols-2 lg:grid-cols-7"
              >
                <div className="md:col-span-2 lg:col-span-4">
                  <Tabs defaultValue="forecast" className="">
                    <TabsList className="grid  grid-cols-2">
                      <TabsTrigger value="forecast">
                        Historical Data & Forecast
                      </TabsTrigger>
                      <TabsTrigger value="cumulative">
                        Cumulative Forecast
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="forecast">
                      <Card>
                        <CardHeader>
                          <CardTitle>Historical Data & Forecast</CardTitle>
                          <CardDescription>
                            Present the historical data and the forecast.
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ReactEcharts option={getChartOption(id, idData)} />
                        </CardContent>
                      </Card>
                    </TabsContent>
                    <TabsContent value="cumulative">
                      <Card>
                        <CardHeader>
                          <CardTitle>Cumulative Forecast</CardTitle>
                          <CardDescription>
                            Present the cumulative historical data and the
                            forecast.
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          {/* <ReactEcharts option={getChartOption(idData)} /> */}
                          <p>
                            No forecast data available for this product at this
                            moment.
                          </p>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                </div>

                <div className="mt-12 md:col-span-2 lg:col-span-3">
                  <Card>
                    <CardHeader>
                      <div className="flex w-full flex-row items-center justify-between">
                        <div className="w-fit">
                          <CardTitle>Interpretation or Comments</CardTitle>
                          <CardDescription>
                            {/*{ProductDetailsDictonary.ForecastMetricsDetails}*/}
                          </CardDescription>
                        </div>
                        <div
                          className={`flex flex-row flex-nowrap items-center justify-end rounded`}
                        ></div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <TooltipProvider>
                        <div key={id} className="flex flex-col">
                          <p className="my-4 text-justify text-sm leading-7">
                            {/* eslint-disable-next-line react/no-unescaped-entities */}
                            There's been a noticeable decline in order demand
                            {/* eslint-disable-next-line react/no-unescaped-entities */}
                            over time. There's been some fluctuation in order
                            quantities, indicating a dynamic demand. On October
                            24, 2022, the actual orders notably deviated from
                            our forecasts. Conversely, a slump was observed
                            around March 13, 2023. Interestingly, the cumulative
                            forecast has been underestimating the actual demand.
                            The forecast seems to be adjusting, reducing the gap
                            with actuals. The forecast seemed off the mark
                            around January 02, 2023.
                            <p className={"mt-4 text-right"}>
                              <Sparkles className="mr-2 inline h-4 w-4 text-blue-500" />
                              Powered by Muutaa AI
                            </p>
                            <p className={"mt-4 text-right font-bold"}>
                              For Additionnal explanation, you may request a
                              meeting with our Data Scientist{" "}
                            </p>
                          </p>
                        </div>
                      </TooltipProvider>
                    </CardContent>
                  </Card>
                </div>
              </div>
            );
          }
          return null;
        })}

        {/* <div className="mt-5">
            <Card className=" bg-primary">
              <CardTitle className="mt-5 text-3xl  mb-3 ml-2 text-background">
                Interpretation or Comments
              </CardTitle>
              <CardDescription className="text-1xl text-background mb-3  ml-2   ">
                Product 14863 is expected to experience a decrease in
                consumption during the initial two months, followed by a notable
                upturn in demand over the subsequent six months
              </CardDescription>
            </Card>
          </div> */}
      </>

      {/* Add the feedback textarea */}
      {/* <div className="col-span-3 md:col-span-1"> */}
      {/* <Card className="mb-5 ">
            <CardHeader>
              <CardTitle className="mb-4 text-2xl font-semibold">
                Give us your Feedback
              </CardTitle>
            </CardHeader>
            <CardContent className="grid w-full gap-2">
              <Textarea
                placeholder="Type your message here."
                value={feedbackText}
                onChange={(event) => setFeedbackText(event.target.value)}
              />
              <Button className="bg-primary" onClick={handleSendFeedback}>
                Send message
              </Button>
            </CardContent>
          </Card> */}

      {/* <div className="mb-5 grid gap-4  lg:grid-cols-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Products In File
                </CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold"> {numberOfProducts}</div>
                <p className="text-xs text-muted-foreground"></p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Records In File
                </CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold"> {numberOfRecords}</div>
                <p className="text-xs text-muted-foreground"></p>
              </CardContent>
            </Card>
          </div> */}
      {/* <Card className="mb-5 "> */}
      {/* <CardHeader> */}
      {/* <CardTitle>Export Forecast</CardTitle> */}
      {/* </CardHeader>
            <CardContent className="grid gap-6"> */}

      {/* <Button onClick={sendEmailWithCSV}>Send CSV via Mail</Button>
            </CardContent> */}
      {/* </Card> */}
      {/* </div> */}
    </div>
  );
}

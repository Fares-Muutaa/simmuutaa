"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog_terms";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/Form";
import { Icons } from "@/components/ui/icons";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { FileDiff } from "lucide-react";
import { useRouter } from "next/navigation";
import Papa from "papaparse";
import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useFieldArray, useForm } from "react-hook-form";
import * as z from "zod";

const profileFormSchema = z.object({
  firstName: z
    .string()
    .min(2, {
      message: "Username must be at least 2 characters.",
    })
    .max(30, {
      message: "Username must not be longer than 30 characters.",
    }),
  lastName: z
    .string()
    .min(2, {
      message: "Username must be at least 2 characters.",
    })
    .max(30, {
      message: "Username must not be longer than 30 characters.",
    }),
  email: z
    .string({
      required_error: "Please select an email to display.",
    })
    .email(),
  organization: z
    .string()
    .min(2, {
      message: "organization must be at least 2 characters.",
    })
    .max(30, {
      message: "organization must not be longer than 30 characters.",
    }),
  phone: z
    .string()
    .min(2, {
      message: "phone must be at least 10 characters.",
    })
    .max(30, {
      message: "phone must not be longer than 13 characters.",
    }),
  Message: z
    .string()
    .min(2, {
      message: "Message must be at least 2 characters.",
    })
    .max(30, {
      message: "Message must not be longer than 150 characters.",
    }),
  bio: z.string().max(160).min(4),
  urls: z
    .array(
      z.object({
        value: z.string().url({ message: "Please enter a valid URL." }),
      }),
    )
    .optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;
export default function PlaygroundPage() {
  const [file, setFile] = useState(null);
  const [selectedHeaders, setSelectedHeaders] = useState<any[]>([]);
  const [csvHeaders, setCsvHeaders] = useState<any>([]);
  const [selectedMapping, setSelectedMapping] = useState<any>({});
  const [numberOfProducts, setNumberOfProducts] = useState([]);
  const [numberOfRecords, setNumberOfRecords] = useState([]);
  const [separatedData, setSeparatedData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  const [taskStatus, setTaskStatus] = useState("");
  const router = useRouter(); // Access the Next.js router
  const [chartData, setChartData] = useState(null); // State to store the data for charts
  const { toast } = useToast();
  const [showForm, setShowForm] = useState(true); // État pour afficher/masquer le formulaire
  const [userInformation, setUserInformation] = useState({}); // État pour afficher/masquer le formulaire
  const [fileData, setFileData] = useState();
  const [errorMessage, setErrorMessage] = useState("");
  const [recaptchaVerified, setRecaptchaVerified] = useState(false);
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    mode: "onChange",
  });

  const { fields, append } = useFieldArray({
    name: "urls",
    control: form.control,
  });

  function onSubmit(data: ProfileFormValues) {
    toast({
      title: "You submitted the following values:",
      description: (
        <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
          <code className="text-white">{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    });
  }

  const handleRecaptchaSuccess = async (response: any) => {
    try {
      // Traitez la réponse reCAPTCHA comme souhaité ici
      // console.log("reCAPTCHA vérifié avec succès:", response);

      // Mettez à jour l'état pour indiquer que le reCAPTCHA a été vérifié
      setRecaptchaVerified(true);
    } catch (error) {
      console.error("Erreur:", error);
    }
  };
  const formSchema = z.object({
    username: z
      .string({
        required_error: "Username is required.",
      })
      // You can use zod's built-in validation as normal
      .min(2, {
        message: "First Name must be at least 2 characters.",
      }),

    FirstName: z
      .string({
        required_error: "First Name is not required.",
      })
      // You can use zod's built-in validation as normal
      .min(2, {
        message: "First Name must be at least 2 characters.",
      }),
    lastName: z
      .string({
        required_error: "Last Name is not required.",
      })
      // You can use zod's built-in validation as normal
      .min(2, {
        message: "Last Name must be at least 2 characters.",
      }),

    email: z
      .string({
        required_error: "Email is required.",
      })
      .email({
        message:
          "Please enter a valid email address (e.g., yourname@example.com).",
      }),
    // You can use zod's built-in validation as normal

    companyName: z
      .string({
        required_error: "Company Name is required.",
      })
      // You can use zod's built-in validation as normal
      .min(2, {
        message: "Company Name must be at least 2 characters.",
      }),
    phone: z
      .string({
        required_error: "Phone is not required.",
      })
      // You can use zod's built-in validation as normal
      .min(2, {
        message: "Phone must be at least 10 characters.",
      }),
    Message: z
      .string({
        required_error: "Message is not required.",
      })
      // You can use zod's built-in validation as normal
      .min(2, {
        message: "Message must be at least 1 characters.",
      }),
    // acceptTerms: z
    // .boolean()
    // .describe("Accept terms and conditions.")
    // .refine((value) => value, {
    //   message: "You must accept the terms and conditions.",
    //   path: ["acceptTerms"],
    // }),

    // Create sub-objects to create accordion sections
  });
  const handleFileChange = (event: any) => {
    setFile(event.target.files[0]);
  };
  // Gérez la redirection vers la page appropriée
  const handleRedirect = async (formData: any) => {
    if (recaptchaVerified) {
      if (showForm) {
        try {
          const userData = {
            username: formData.username,
            email: formData.email,
            companyName: formData.companyName,
          };

          // Convert the JSON object to a string

          // console.log(userData);
          setUserInformation(userData);

          // Enregistrez les données du formulaire dans la base de données

          // Masquez le formulaire uniquement s'il est actuellement visible
          setShowForm(false);
          //alert('sent')
        } catch (error) {
          console.error("Error:", error);
          // Gérez l'erreur ici
        }
      } else {
        // Redirigez vers la page /playground si le formulaire est masqué
        router.push("/playground");
      }
    } else {
      setErrorMessage("Veuillez vérifier le reCAPTCHA avant de continuer.");
    }
  };

  // console.log(showForm);
  const handleFileUpload = async () => {
    if (file) {
      setTaskStatus(""); // Reset the task status

      const reader = new FileReader();
      reader.onload = () => {
        const csv: any = reader.result;
        const { data }: any = Papa.parse(csv, { header: true });
        // console.log(data)
        const uniqueIds: any = new Set(data.map((element: any) => element.id));
        setNumberOfProducts(uniqueIds.size);
        setFileData(data);
        if (data.length > 0) {
          setSelectedHeaders(["id", "date", "quantity"]);
          setCsvHeaders(Object.keys(data[0]));
        }

        setNumberOfRecords(data.length);
      };

      reader.readAsText(file);
    }
  };
  //console.log(fileData)
  const handleMappingChange = (value: any, key: any) => {
    // console.log("value", value);
    setSelectedMapping({
      ...selectedMapping,
      [key]: value,
    });
  };
  // console.log(selectedMapping);
  // console.log(Object.keys(selectedMapping).length);

  // Créez une fonction pour transformer les données
  function transformData(data: any) {
    const result: any = {};

    // Parcourez les données
    data.forEach((item: any) => {
      const id = item.id;
      const date = item.date;
      const quantity = item.quantity;

      // Si l'ID n'existe pas encore dans le résultat, créez une entrée vide pour cet ID
      if (!result[id]) {
        result[id] = [];
      }

      // Ajoutez l'objet contenant la date et la quantité à l'ID correspondant
      result[id].push({ date, quantity });
    });

    return result;
  }

  const getChartOption = (idData: any) => {
    const dates = idData.map((item: any) => item.date);
    const quantities = idData.map((item: any) => item.quantity);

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
          data: quantities,
          type: "line",
          smooth: true,
        },
      ],
      dataZoom: [
        {
          // type: 'inside',
          // startvalue: 0,
          start: 0,
          end: 100,
        },
      ],
    };
  };
  const handleGetForecast = async (formData: any) => {
    if (recaptchaVerified) {
      if (showForm) {
        try {
          const userData = {
            username: formData.username,
            email: formData.email,
            companyName: formData.companyName,
          };

          // Convert the JSON object to a string

          // console.log(userData);
          setUserInformation(userData);

          // Enregistrez les données du formulaire dans la base de données

          // Masquez le formulaire uniquement s'il est actuellement visible
          setShowForm(false);
          //alert('sent')
        } catch (error) {
          console.error("Error:", error);
          // Gérez l'erreur ici
        }
      } else {
        // Redirigez vers la page /playground si le formulaire est masqué
        router.push("/playground");
      }
    } else {
      setErrorMessage("Veuillez vérifier le reCAPTCHA avant de continuer.");
    }
    if (selectedHeaders.length === Object.keys(selectedMapping).length) {
      if (Object.keys(selectedMapping).length > 0) {
        setIsLoading(true); // Set isLoading to true when the request starts

        const Headboolean = selectedHeaders.length > 0;
        // console.log(Headboolean);
        const data: any = fileData;

        // Extract the headers from selectedMapping
        const headers = Object.values(selectedMapping);

        // Create a new array with objects having only selected headers and their values
        const jsonData = data.map((row: any) => {
          const obj: any = {};
          headers.forEach((header: any) => {
            let value = row[header];
            if (value === "NULL") {
              // Convert "NULL" string to null value
              value = null;
            } else if (typeof value === "string" && value.includes(",")) {
              // Replace comma with a period for numeric values
              value = value.replace(",", ".");
            }
            obj[header] = value;
          });
          return obj;
        });
        //const userData = JSON.parse(userInformation);
        // const jsonDataToSend = JSON.stringify(jsonData);
        // console.log(jsonDataToSend);
        const combinedData = {
          myjsonData: jsonData,
          userData: userInformation,
        };
        const combinedDataToSend = JSON.stringify(combinedData);

        try {
          const startTime = Date.now(); // Record the start time before making the request

          const response = await fetch(
            process.env.NEXT_PUBLIC_API_URL + "/upload/upload-json",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: combinedDataToSend,
            },
          );

          // console.log(response.body);
          const endTime = Date.now(); // Record the end time after receiving the response
          if (response.ok) {
            console.log("JSON data sent successfully to the backend.");
            const responseData = await response.json();
            // console.log(responseData.Playgrounddata);

            // Update the task status from the response
            //setTaskStatus("in_progress"); // Update task status to "in_progress"
            router.push(`/playground/${responseData.playgroundId}`); // Redirect to the ChartsPage
            // Wait and poll for task status to become "completed"

            // const statusResponse = await fetch(`http://localhost:8000/upload/task/${responseData.playgroundId}/data`);
            // const statusData = await statusResponse.json();
            // console.log(statusData);
          }
        } catch (error) {
          console.error("Error:", error);
          setIsLoading(false); // Set isLoading to false in case of an error
        }
      }
    } else {
      console.log(selectedHeaders.length);
      console.log(selectedMapping);
      const missingMappings = selectedHeaders.filter(
        (header) => !selectedMapping[header],
      );

      console.log(selectedHeaders);
      console.log(missingMappings);
      console.log(
        selectedMapping["id"],
        selectedMapping["quantity"],
        selectedMapping["date"],
      );
      const missingMappingText = missingMappings.join(", ");
      // If not all headers are selected, display an error message or handle it accordingly
      toast({
        title: "Please Select All Headers !",
        description: `Please select mapping for the following headers: ${missingMappingText}`,
        variant: "destructive",
      });
    }
  };
  const missingSelectionClass: string = "text-red-500 border-red-500"; // Example Tailwind class for red border

  return (
    <div className="p-6 ">
      {isLoading ? (
        <Card className="mt-5 rounded bg-primary p-3 shadow-md">
          <CardHeader className="items-center text-background">
            <CardTitle>The upload was successful!</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-between">
            <div className="text-center text-background">
              <p>Your Data is now forecasting.</p>
            </div>
            <Icons.spinner className="mt-5 h-10 w-10 animate-spin text-background" />
          </CardContent>
        </Card>
      ) : (
        <div className="">
          <div className="  m-auto w-1/2 ">
            <h1 className="text-4xl font-bold tracking-tight">
              Data Intelligence Challenge
            </h1>
            <p className="text-muted-foreground">
              Take the MUUTAA supply chain data challenge, simply upload your
              Consumption History Data for the period of 2 years in csv and
              within the hour you will receive a detailed report that describes
              what your consumption will look like.{" "}
            </p>
          </div>

          <div className=" m-auto my-5 w-1/2 items-center">
            <Card className="rounded bg-background p-6 shadow-md ">
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-8"
                >
                  <h1 className="mb-6 w-1/2 text-3xl ">Contact Info </h1>
                  <div className="-mx-3 mb-6 flex flex-wrap">
                    <div className="mb-6 w-full px-3 md:mb-0 md:w-1/2">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="mb-2 block text-xs font-bold uppercase tracking-wide text-gray-700">
                              First Name
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="First Name" {...field} />
                            </FormControl>

                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="mb-6 w-full px-3 md:mb-0 md:w-1/2">
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="mb-2 block text-xs font-bold uppercase tracking-wide text-gray-700">
                              Last Name
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="Last Name" {...field} />
                            </FormControl>

                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  <div className="-mx-3 mb-6 flex flex-wrap">
                    <div className="w-full px-3">
                      <FormField
                        control={form.control}
                        name="organization"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Organization</FormLabel>
                            <FormControl>
                              <Input placeholder="Organization" {...field} />
                            </FormControl>

                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  <div className="-mx-3 mb-6 flex flex-wrap">
                    <div className="mb-6 w-full px-3 md:mb-0 md:w-1/2">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="mb-2 block text-xs font-bold uppercase tracking-wide text-gray-700">
                              Phone
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="Phone Number" {...field} />
                            </FormControl>

                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="mb-6 w-full px-3 md:mb-0 md:w-1/2">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="mb-2 block text-xs font-bold uppercase tracking-wide text-gray-700">
                              Email
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="Email" {...field} />
                            </FormControl>

                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  <div className="-mx-3 mb-6 flex flex-wrap">
                    <div className="w-full px-3">
                      <FormField
                        control={form.control}
                        name="Message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Message" {...field} />
                            </FormControl>

                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  {/* <Button type="submit">Update profile</Button> */}
                  <ReCAPTCHA
                    className="mt-5"
                    sitekey="6LfFoJInAAAAAI7GAGTkIAhvLYX6bmwsYD-kkK9R"
                    onChange={(response) => {
                      // console.log("reCaptcha response:", response);
                      handleRecaptchaSuccess(response); // Handle reCAPTCHA success
                    }}
                    // theme="custom"
                  />
                </form>
              </Form>
              {errorMessage && <p className="text-red-600">{errorMessage}</p>}{" "}
              {/* Afficher l'erreur ici */}
              {/* <AutoForm
                onSubmit={(formData) => handleRedirect(formData)}
                formSchema={formSchema}
                fieldConfig={{
                  acceptTerms: {
                    inputProps: {

                      required: true,
                    },
                    description: (
                      <>
                        I agree to the{" "}
                        <a
                          href="#"
                          className="text-primary underline"
                          onClick={(e) => {
                            e.preventDefault();
                            alert("Terms and conditions clicked.");
                          }}
                        >
                          terms and conditions
                        </a>
                        .
                      </>
                    ),
                  },
                  sendMeMails: {
                    fieldType: "switch",
                  },

                  Message: {
                    fieldType: "textarea"
                  },

                  Name: {
                     fieldType: "custom",
                      renderParent: ({ fieldProps  }) => (
                        <div className="flex items-center gap-4">
                        <Input type="text" {...fieldProps("FirstName")} />
                        <Input type="text" {...fieldProps("LastName")} />
                      </div>
                   )           },

                }}
              >

              </AutoForm> */}
            </Card>
          </div>

          <Card className="m-auto mt-5 w-1/2 rounded bg-background p-6 shadow-md  ">
            <div className="flex justify-around">
              <div>
                <CardHeader>
                  <CardTitle className=" ">File upload</CardTitle>
                </CardHeader>

                <CardContent className="   ">
                  <div className="grid w-full max-w-sm  gap-1.5">
                    <div className="flex  gap-2">
                      <FileDiff className="h-6 w-6 " /> {/* Icône */}
                      <Input
                        type="file"
                        name="csvFile"
                        accept=".csv"
                        onChange={handleFileChange}
                        className="mr-2 rounded border p-2"
                      />
                    </div>

                    <Button
                      type="button"
                      onClick={handleFileUpload}
                      className="rounded bg-primary px-4 py-2 text-background hover:bg-muted hover:text-primary  dark:bg-secondary dark:text-white dark:hover:bg-muted-foreground dark:hover:text-background "
                    >
                      Upload
                    </Button>
                  </div>

                  {selectedHeaders.length > 0 && (
                    <div>
                      <h2 className="mt-6 text-2xl">List of Elements:</h2>
                      <ul className="mt-4 space-y-4">
                        {/* Mapping selection for each header */}
                        {selectedHeaders.map((header: any, index: number) => (
                          <li key={index} className={"mb-4 flex items-center"}>
                            {" "}
                            <Label
                              className={`mr-2 text-right ${
                                !selectedMapping[header]
                                  ? missingSelectionClass
                                  : ""
                              }`}
                              htmlFor="name"
                            >
                              {header.charAt(0).toUpperCase()}
                              {header.slice(1)}
                            </Label>
                            <Select
                              // className={`${
                              //   !selectedMapping?.[header]
                              //     ? missingSelectionClass
                              //     : ""
                              // }`}
                              onValueChange={(value) =>
                                handleMappingChange(value, header)
                              }
                            >
                              <SelectTrigger className="w-[180px]">
                                {" "}
                                {/* Add the 'required' attribute */}
                                <SelectValue
                                  placeholder={`Select ${header}`}
                                  defaultValue={selectedMapping?.[header] || ""}
                                />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectGroup>
                                  <SelectLabel>
                                    Your CSV File Headers
                                  </SelectLabel>
                                  {csvHeaders.map(
                                    (column: any, columnIndex: any) => (
                                      <SelectItem
                                        key={columnIndex}
                                        value={column}
                                      >
                                        {column}
                                      </SelectItem>
                                    ),
                                  )}
                                </SelectGroup>
                              </SelectContent>
                            </Select>
                          </li>
                        ))}
                      </ul>

                      {/* Rest of your CSV import form elements */}
                      {/* <h3 className="mtimport { Textarea } from '@/components/ui/textarea';
-4">

      Le nombre de vos produits est de {numberOfProducts}
    </h3>
    <h3 className="mt-4">
      Le nombre de records est de {numberOfRecords}
    </h3> */}
                    </div>
                  )}
                  <div className="mb-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        checked={isChecked}
                        onCheckedChange={() => setIsChecked(!isChecked)}
                        id="terms"
                      />
                      <label
                        htmlFor="terms"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        I Have Read And Accepted
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button className="ml-0" variant="link">
                              All Terms and condtions
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[475px]">
                            <DialogHeader>
                              <DialogTitle className="text-3xl">
                                Data Disclaimer
                              </DialogTitle>
                              <DialogDescription>
                                <p className="mb-3">
                                  The data product (Forecasts) is provided
                                  {/* eslint-disable-next-line react/no-unescaped-entities */}
                                  "as-is, and innovations MUUTAA Inc. makes no
                                  warranty, either express or implied, including
                                  but not limited to, warranties of
                                  merchantability and fitness for a particular
                                  purpose. In no event will innovations MUUTAA
                                  Inc. be liable for any direct, special,
                                  indirect, consequential or other damages,
                                  however caused.
                                </p>

                                <p className="mb-3">
                                  NOTICE: Innovations MUUTAA Inc is not the
                                  responsible party for uploading the Data and
                                  the responsible party warrants that the
                                  uploaded Data will not include any of the
                                  {/* eslint-disable-next-line react/no-unescaped-entities */}
                                  following "Prohibited Identifiers Names;
                                  postal address information other than town,
                                  cities, states and zip codes, telephone and
                                  fax numbers; email addresses, URLS and IP
                                  addresses; social security numbers;
                                  certificate and license numbers; vehicle
                                  identification numbers: device identifiers and
                                  serial numbers, biometric identifiers (such as
                                  voice and fingerprints); and full face
                                  photographs or comparable images.{" "}
                                </p>

                                <p className="mb-3">
                                  {" "}
                                  By uploading the data you provide innovations
                                  MUUTAA inc the consent to use that data for
                                  the purpose of providing you with the
                                  anticipated resulting data (Forecasts) MUUTAA
                                  can use the uploaded data for general
                                  algorithmic training purposes not specifically
                                  related to the anticipated resulting data.
                                </p>

                                <p className="">
                                  {" "}
                                  {/* eslint-disable-next-line react/no-unescaped-entities */}
                                  Refer to MUUTAA's privacy policy at:{" "}
                                  <a
                                    href="https://muutaa.com/privacy/"
                                    target="_blank"
                                    className="font-medium text-blue-600 underline hover:text-blue-700 hover:no-underline dark:text-blue-500 dark:hover:text-blue-600"
                                  >
                                    https://muutaa.com/privacy/{" "}
                                  </a>{" "}
                                  {/* eslint-disable-next-line react/no-unescaped-entities */}
                                  Refer to MUUTAA.com's terms of use:{" "}
                                  <a
                                    href="https://muutaa.com/legal/"
                                    target="_blank"
                                    className="font-medium text-blue-600 underline hover:text-blue-700 hover:no-underline dark:text-blue-500 dark:hover:text-blue-600"
                                  >
                                    https://muutaa.com/legal/{" "}
                                  </a>
                                </p>
                              </DialogDescription>
                            </DialogHeader>

                            <DialogFooter>
                              <DialogPrimitive.Close>
                                <Button
                                  type="submit"
                                  onClick={() => {
                                    setIsChecked(true);
                                  }}
                                >
                                  Accept
                                </Button>
                              </DialogPrimitive.Close>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </label>
                    </div>
                  </div>
                </CardContent>
              </div>
              <div></div>
              <div>
                <Button variant="link">See sample file</Button>
              </div>
            </div>
          </Card>
          <div className="m-auto mt-5 grid w-1/2 grid-flow-col justify-between">
            <div></div>
            <div></div>
            <div>
              <Button
                type="button"
                onClick={handleGetForecast}
                className="rounded bg-primary px-4 py-2 text-background hover:bg-muted hover:text-primary  dark:bg-secondary dark:text-white dark:hover:bg-muted-foreground dark:hover:text-background"
              >
                Get Forecast
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";
import {
  CardTitle,
  CardDescription,
  CardHeader,
  CardContent,
  Card,
} from "@/components/ui/card";
import { format } from "date-fns";
import { useState, useEffect } from "react";

import { fr, enUS } from "date-fns/locale"; // Importez les locales nécessaires

export default function WorkflowDetails({
  idProduct,
  DictonaryColumn,
  locale,
}: {
  idProduct: { idProduct: string };
  DictonaryColumn: any;
  locale: string;
}) {
  const [data, setData] = useState<any>({});
  const [modules, setModules] = useState<any>({});

  //console.log(params.id)
  const [isLoading, setIsLoading] = useState(true); // Ajout de l'indicateur de chargement
  const [codesNameDesc, setCodesNameDesc] = useState([]); // État pour stocker la liste des codes et noms

  const locales: any = { en: enUS, fr: fr }; // Un objet pour mapper les codes de langue aux locales
  const lang = locales[locale]; // Sélectionnez le bon locale en fonction de la langue actuelle
  let productid = idProduct;
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true); // Commence le chargement
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/data-management/workflow-logs/${productid}`,
        );
        const workflow = await response.json();
        setData(workflow);
      } catch (error) {
        console.error("Failed to fetch data:", error);
        // Gérer l'erreur comme vous le souhaitez
      } finally {
        setIsLoading(false); // Termine le chargement, que la requête ait réussi ou échoué
      }
    };

    fetchData();
  }, [idProduct]);
  useEffect(() => {
    const fetchModulesData = async () => {
      setIsLoading(true); // Commence le chargement
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/data-management/allModules/${idProduct}`,
        );
        const modules = await response.json();
        setModules(modules);
      } catch (error) {
        console.error("Failed to fetch data:", error);
        // Gérer l'erreur comme vous le souhaitez
      } finally {
        setIsLoading(false); // Termine le chargement, que la requête ait réussi ou échoué
      }
    };

    fetchModulesData();
  }, [productid]);
  console.log(modules);
  useEffect(() => {
    const fetchCodesNameDesc = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/data-management/allNamesAndDescription`,
        );
        const codesNameDescData = await response.json();
        setCodesNameDesc(codesNameDescData);
      } catch (error) {
        console.error("Failed to fetch codes and names:", error);
      }
    };

    fetchCodesNameDesc();
  }, []); // Cet effet ne dépend d'aucune variable et ne s'exécute qu'au montage du composant
  const workflowName =
    codesNameDesc.find((item) => item.code === data.code)?.name ||
    "No Name Found";
  const description =
    codesNameDesc.find((item) => item.code === data.code)?.description ||
    "No Description Found";

  console.log("workflowName", workflowName);

  if (isLoading) {
    return (
      <div className="flex items-center space-x-2">
        <LoaderIcon className="h-5 w-5 animate-spin" />
        <span className="text-sm font-medium">{DictonaryColumn.Loading}</span>
      </div>
    ); // Ou tout autre indicateur de chargement que vous souhaitez afficher
  }

  // Fonction pour diviser le module en plusieurs noms si nécessaire
  const getModuleNames = (moduleName: string) => {
    return moduleName.split(" "); // Divise la chaîne sur l'espace, ajustez selon le besoin
  };

  function getStatusColor(status: string) {
    switch (status) {
      case "Successfully":
        return "text-green-500"; // Vert
      case "Failed":
        return "text-red-500"; // Rouge
      case "Pending":
        return "text-yellow-500"; // Jaune
      case "Starting":
        return "text-gray-500"; // Gris
      default:
        return "text-gray-500"; // Gris par défaut ou toute autre couleur par défaut
    }
  }

  return (
    <div className="bg-white px-4 py-2">
      <div className="mb-2 mt-4 flex items-center space-x-2">
        <CheckCircleIcon className="h-5 w-5 text-green-500" />
        <p className="text-sm font-medium text-gray-700">{workflowName}</p>
      </div>

      <Card>
        <CardHeader className="flex items-center justify-between rounded-t-lg bg-white p-6">
          <div className="grid gap-1">
            <CardTitle>
              {DictonaryColumn.TriggeredBy} {data.trigger}
            </CardTitle>

            <CardDescription>{description}</CardDescription>
          </div>
          <div className="flex space-x-2">
            <GitForkIcon className="h-5 w-5 text-gray-600" />
            <span className="text-sm font-medium">{workflowName}</span>
          </div>
        </CardHeader>
        <CardContent className="border-b pb-4">
          <div className="mt-2 flex items-center justify-between">
            <div>
              <span className="ml-2 text-sm font-medium">
                {DictonaryColumn.Status}:{" "}
              </span>{" "}
              <span
                className={`text-sm font-medium ${getStatusColor(data.status)}`}
              >
                {DictonaryColumn[data.status]}
              </span>
            </div>
            <div className="flex space-x-4">
              <div className="text-sm">
                <span className="font-medium">Date:</span>
                <span className="ml-1">{data.date}</span>
              </div>
            </div>
          </div>
        </CardContent>
        <CardContent>
          <div className="my-2 flex items-center justify-between">
            <h3 className="text-md font-semibold">Modules</h3>
          </div>
          <div className="items-center justify-between">
            {data &&
              Array.isArray(modules) &&
              modules.map((module, index) => (
                <div key={index} className="mb-2 flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-green-500" />
                  <span className="ml-2 text-sm font-medium">
                    {
                      codesNameDesc.find(
                        (codeObj) => codeObj.code === module.code,
                      )?.name
                    }
                  </span>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function CheckCircleIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
function ArrowLeftIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
  );
}

function LoaderIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="12" x2="12" y1="2" y2="6" />
      <line x1="12" x2="12" y1="18" y2="22" />
      <line x1="4.93" x2="7.76" y1="4.93" y2="7.76" />
      <line x1="16.24" x2="19.07" y1="16.24" y2="19.07" />
      <line x1="2" x2="6" y1="12" y2="12" />
      <line x1="18" x2="22" y1="12" y2="12" />
      <line x1="4.93" x2="7.76" y1="19.07" y2="16.24" />
      <line x1="16.24" x2="19.07" y1="7.76" y2="4.93" />
    </svg>
  );
}
function ExpandIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m21 21-6-6m6 6v-4.8m0 4.8h-4.8" />
      <path d="M3 16.2V21m0 0h4.8M3 21l6-6" />
      <path d="M21 7.8V3m0 0h-4.8M21 3l-6 6" />
      <path d="M3 7.8V3m0 0h4.8M3 3l6 6" />
    </svg>
  );
}

function GitForkIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="6" r="3" />
      <path d="M18 9v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9" />
      <path d="M12 12v3" />
    </svg>
  );
}

function MinusIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
    </svg>
  );
}

function PlusIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

"use client";

import { DataTableApiKey } from "@/components/ui/api-key/data-table";
import { Locale } from "@/i18n-config";
import { columnsApi } from "./columns";

interface ApiKey {
  id: number;
  key: string;
  subdomain: string;
  uuid: string;
  created: string; // You can use a Date type if you prefer
  expired: string;
  name: string; // You can use a Date type if you prefer
}

interface DialogApiProps {
  dictionary: {
    Page: string;
    Forecast: string;
    Rowsperpage: string;
    of: string;
    View: string;
    Togglecolumns: string;
  };
  data: ApiKey[];
  lang: Locale;
  dictionaryColumn: {
    Name: string;
    Key: string;
    Created: string;
    Expired: string;
  };
}

const APIdataTable = ({
  dictionary,
  data,
  lang,
  dictionaryColumn,
}: DialogApiProps) => {
  return (
    <div>
      <DataTableApiKey
        dictonary={dictionary}
        data={data}
        columns={columnsApi(dictionaryColumn, lang)}
      />
    </div>
  );
};

export default APIdataTable;

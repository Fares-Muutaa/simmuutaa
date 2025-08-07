import {DashboardHeader} from "@/components/header";
import {DashboardShell} from "@/components/shell";
import {columns} from "@/components/ui/inventory/columns";
import {DataTableOrders} from "@/components/ui/inventory/data-table";
import {getDictionary} from "@/get-dictionary";
import {Locale} from "@/i18n-config";
import {getOrdersData, GETSession} from "@/utils/api";
import {cookies} from "next/headers";

interface OrderItem {
  order_item_id: number;
  product_id: string;
  quantity: number;
  unit_price: string;
  Description: string;
  Vendor_Id: string;
}

interface Order {
  order_id: number;
  order_date: string;
  total_amount: string;
  orderItems: OrderItem;
}
export const metadata = {
  title: "DemandAMP+",
};
export default async function InventoryPage({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const cookieStore = cookies();
  const cookieName = cookieStore.get(
    "ory_session_xenodochialblackek3a2ba0s3",
  )?.name;
  const cookieVAlue = cookieStore.get(
    "ory_session_xenodochialblackek3a2ba0s3",
  )?.value;
  const cookie = cookieName + "=" + cookieVAlue + ";";
  const dataSession = await GETSession(cookie);
  const sessionId = dataSession.id;
  const userId = dataSession?.identity.id;
  const data: Order[] = await getOrdersData(
    domain.replace("%3A", ":"),
    sessionId,
    userId,
  );
  const dictionary = await getDictionary(lang);
  const Order = data.map((item) => {
    const { orderItems, ...rest } = item;
    return { ...rest, ...orderItems };
  });

  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary.Inventory.Orders
  }`;

  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary.Inventory.Orders}
        text={dictionary.Inventory.text}
      >
        {/* <DialogOrder /> */}
        {/*<PostCreateButton />*/}
      </DashboardHeader>
      <div className="flex justify-start">
        <DataTableOrders
            dictonary={dictionary.Product.Table}
            columns={columns}
            data={Order}
        />
      </div>
      <div></div>
    </DashboardShell>
  );
}

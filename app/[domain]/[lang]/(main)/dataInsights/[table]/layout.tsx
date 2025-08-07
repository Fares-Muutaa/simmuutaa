import { Locale } from "@/i18n-config";

function classNames(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}
interface DashboardLayoutProps {
  children?: React.ReactNode;
  params: { lang: Locale; domain: string };
}
export default function InsightsTableLayout({
  children, // will be a page or nested layout
  params,
}: DashboardLayoutProps) {
  return (
    <>
      <main className="min-h-screen flex-1 pb-8">{children}</main>
    </>
  );
}

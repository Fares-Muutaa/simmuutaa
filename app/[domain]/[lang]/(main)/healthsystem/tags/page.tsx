import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import TagForm from "@/components/ui/tagForm";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

export default async function HospitalPage({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(lang);
  const subdomain = domain.replace("%3A", ":");
  console.log(lang);
  const subdomainParams = subdomain.endsWith(
    `.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`,
  )
    ? subdomain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : "";

  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary["Hospital"]["Tags"]}
        text={dictionary["Hospital"].TagsHeader}
      >
        {/*<PostCreateButton />*/}
      </DashboardHeader>
      <div>
        <TagForm
          subdomain={subdomainParams}
          lang={lang}
          tagsDictonary={dictionary.Product.tags}
          tagsDescriptionDictionary={dictionary.Product.tagsDescription}
        />
      </div>
    </DashboardShell>
  );
}

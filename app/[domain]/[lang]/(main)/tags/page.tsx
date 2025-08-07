// YourComponent.js
"use client";

import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import TagForm from "@/components/tagForm";
import { Locale } from "@/i18n-config";
import React, { useEffect, useState } from "react";
import { getDictionary } from "@/get-dictionary";

const TagParameter = async ({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) => {
  const dictionary = await getDictionary(lang);

  const subdomain = domain
    .replace("%3A", ":")
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    .endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : "";

  return (
    <DashboardShell>
      <DashboardHeader
        heading="Tags"
        text="Information about tags"
      ></DashboardHeader>
      <div>
        <TagForm
          subdomain={subdomain}
          lang={lang}
          tagsDescriptionDictionary={dictionary.Product.tagsDescription}
          tagsDictonary={dictionary.Product.tags}
        />
      </div>
    </DashboardShell>
  );
};

export default TagParameter;

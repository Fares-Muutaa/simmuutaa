import type { Locale } from "./i18n-config";
import { getReportbyId } from "@/utils/api";

// We enumerate all dictionaries here for better linting and typescript support
// We also get the default import for cleaner types
const dictionaries: any = {
  en: () => import("./dictionaries/en.json").then((module) => module.default),
  // de: () => import('./dictionaries/de.json').then((module) => module.default),
  fr: () => import("./dictionaries/fr.json").then((module) => module.default),
  // it: () => import('./dictionaries/it.json').then((module) => module.default),
  // nl: () => import('./dictionaries/nl.json').then((module) => module.default),
  // ru: () => import('./dictionaries/ru.json').then((module) => module.default),
};

export const getDictionary = async (locale: Locale | any) => {
  if (dictionaries.hasOwnProperty(locale)) {
    return dictionaries[locale]();
  } else {
    throw new Error(`Dictionary not available for locale: ${locale}`);
  }
};

export const getReportInfo = async (
  id: string,
  lang: Locale,
  domain: string,
) => {
  const datareport = await getReportbyId(id, domain);
  if (datareport?.[0] && Object.keys(datareport?.[0]).length) {
    return datareport?.[0];
  }
  const dictionary = await getDictionary(lang);
  return {
    name: dictionary.Reports.ReportDetailbyId.Header,
    description: dictionary.Reports.ReportDetailbyId.HeaderText,
  };
};

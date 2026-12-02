export type Lang = "en" | "km";

/** A bilingual string, same shape as public-website/lib/i18n.ts. */
export type L = { en: string; km: string };

export const LANGS: { id: Lang; label: string; short: string }[] = [
  { id: "en", label: "English", short: "EN" },
  { id: "km", label: "ខ្មែរ", short: "ខ្មែរ" },
];

/** UI strings. Every new string needs both `en` and `km`. */
export const ui = {
  footerTagline: { en: "Guides for Bok Tou Owner and Cashier accounts.", km: "មគ្គុទ្ទេសក៍សម្រាប់គណនីម្ចាស់ហាង និងអ្នកគិតលុយ Bok Tou។" },
  footerTop: { en: "Back to top", km: "ត្រឡប់ទៅខាងលើ" },
  footerRights: { en: "All rights reserved.", km: "រក្សាសិទ្ធិគ្រប់យ៉ាង។" },
  searchLabel: { en: "Search docs", km: "ស្វែងរកឯកសារ" },
  searchEmpty: { en: "No results", km: "រកមិនឃើញលទ្ធផល" },
  searchPlaceholder: { en: "Search docs…", km: "ស្វែងរកឯកសារ…" },
  homeLabel: { en: "Bok Tou Docs home", km: "ទំព័រដើមឯកសារ Bok Tou" },
  toLight: { en: "Switch to light theme", km: "ប្តូរទៅពន្លឺភ្លឺ" },
  toDark: { en: "Switch to dark theme", km: "ប្តូរទៅពន្លឺងងឹត" },
  language: { en: "Language", km: "ភាសា" },
  viewingAs: { en: "Viewing as", km: "មើលជា" },
  owner: { en: "Owner", km: "ម្ចាស់ហាង" },
  cashier: { en: "Cashier", km: "អ្នកគិតលុយ" },
  docs: { en: "Docs", km: "ឯកសារ" },
  onThisPage: { en: "On this page", km: "នៅលើទំព័រនេះ" },
  previous: { en: "Previous", km: "មុន" },
  next: { en: "Next", km: "បន្ទាប់" },
  ownerOnly: { en: "Owner only", km: "សម្រាប់ម្ចាស់ហាង" },
  lockedPage: { en: "This page is for Owner accounts only.", km: "ទំព័រនេះសម្រាប់គណនីម្ចាស់ហាងតែប៉ុណ្ណោះ។" },
  feature: { en: "Feature", km: "មុខងារ" },
  yes: { en: "Yes", km: "បាន" },
  no: { en: "No", km: "មិនបាន" },
  approval: { en: "Owner approval", km: "ត្រូវការការអនុម័តពីម្ចាស់ហាង" },
  notFoundTitle: { en: "Page not found", km: "រកមិនឃើញទំព័រ" },
  notFoundBody: { en: "This page doesn’t exist or may have been moved. Check the address, or go back to the guide.", km: "ទំព័រនេះមិនមាន ឬប្រហែលជាត្រូវបានផ្លាស់ទី។ សូមពិនិត្យអាសយដ្ឋាន ឬត្រឡប់ទៅមគ្គុទ្ទេសក៍វិញ។" },
  notFoundHome: { en: "Go to the feature guide", km: "ទៅមគ្គុទ្ទេសក៍មុខងារ" },
  enlargeImage: { en: "Enlarge image", km: "ពង្រីករូបភាព" },
  close: { en: "Close", km: "បិទ" },
  goBack: { en: "Go back", km: "ត្រឡប់ក្រោយ" },
  audienceNote1: { en: "This documentation is only for ", km: "ឯកសារនេះសម្រាប់តែគណនី " },
  audienceAnd: { en: " and ", km: " និង " },
  audienceNote2: { en: " accounts. Sections marked ", km: " ប៉ុណ្ណោះ។ ផ្នែកដែលមានសញ្ញា " },
  audienceNote3: { en: " are hidden from cashiers.", km: " ត្រូវបានលាក់ពីអ្នកគិតលុយ។" },
} satisfies Record<string, L>;

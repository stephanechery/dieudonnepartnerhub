// Page-only evidence. Do not broaden the Ask API evidence allowlist.
import { maternalHealthGroups } from "./maternalHealthData.js";
import { filterEvidence } from "./evidenceTopics.js";

const natality = { href: "https://www.cdc.gov/nchs/products/databriefs/db571.htm", label: "CDC / NCHS · Data Brief 571 · Table 3", checkedOn: "2026-12-25" };
const report = { href: "https://www.marchofdimes.org/peristats/reports/indiana/report-card", label: "March of Dimes · Indiana Report Card 2026 · NCHS", checkedOn: "2026-12-25" };
const indiana2026 = {
  href: "https://www.marchofdimes.org/peristats/assets/s3/reports/documents/March-of-Dimes-2026-Full-Report-Card.pdf#page=82",
  label: "March of Dimes · Indiana 2026 · NCHS · PDF p. 82",
  checkedOn: "2026-12-25",
};
const morbidity = { ...indiana2026, label: "March of Dimes · Indiana 2026 · AHRQ/HCUP · PDF p. 82" };
const closures = {
  href: "https://www.marchofdimes.org/sites/default/files/2026-08/MCDR_2026_Report_English.pdf#page=23",
  label: "March of Dimes · Nowhere to Go 2026 · PDF p. 23",
  checkedOn: "2026-12-25",
};
export const addedFindings = [
  { id: "national-first-trimester", group: "national", scope: "United States · 2025", title: "When prenatal care began", value: "76.3%", unit: "of births with a known first-visit date", detail: "Prenatal care began in the first three months for this share of births.", limitation: "Timing does not measure the quality or adequacy of care.", supportAction: "Offer to help arrange the first visit and a ride.", topic: "Access to care", target: "health-center", source: natality },
  { id: "indiana-preterm-births", group: "indiana", scope: "Indiana · 2025", title: "Birth before 37 completed weeks", value: "11.1%", unit: "of Indiana live births with known gestational age", detail: "In Marion County, 12.4% of live births with known gestational age were preterm that year.", limitation: "Neither figure measures NICU admissions or predicts one baby’s outcome.", supportAction: "Ask the care team whom to call if concerns arise before the next visit.", topic: "Outcomes and disparities", target: "support-person-role", source: report },
  { id: "indiana-first-birth-cesarean", group: "indiana", scope: "Indiana · 2025", title: "Cesarean delivery among first births at term", value: "25.0%", unit: "of first births with one head-first baby at 37 weeks or later", detail: "One in four births in this defined group was by cesarean.", limitation: "This is not the rate for all births. It does not say whether a cesarean was appropriate.", supportAction: "Ask how you can support her preferences if the birth plan changes.", topic: "Outcomes and disparities", target: "birth-companion", source: indiana2026 },
  {
    id: "national-delivery-unit-closures",
    group: "national",
    scope: "United States · 2024 to early 2026",
    title: "Hospital labor and delivery units closed",
    value: "96",
    unit: "publicly reported unit closures across 35 states",
    detail: "March of Dimes identified closures in 91 counties. A hospital can stop offering birth care and stay open for other services.",
    limitation: "Some closures may not have been reported. This count does not tell you which units are open today.",
    supportAction: "Ask the care team to confirm where to go for the birth and what the backup plan is.",
    topic: "Access to care",
    target: "support-person-role",
    source: closures,
  },
  {
    id: "indiana-maternal-mortality-2020-2024",
    group: "indiana",
    scope: "Indiana · 2020–2024 combined",
    title: "Maternal deaths from pregnancy or childbirth complications",
    value: "29.7",
    unit: "maternal deaths per 100,000 births",
    detail: "This five-year rate counts deaths from those complications during pregnancy or within 42 days after it ends.",
    limitation: "The 2019–2023 and 2020–2024 periods overlap. This is not a one-year change or a count of deaths from all causes.",
    supportAction: "Ask how she wants help arranging follow-up care after the birth.",
    topic: "Outcomes and disparities",
    target: "support-person-role",
    source: indiana2026,
  },
  {
    id: "indiana-severe-morbidity",
    group: "indiana",
    scope: "Indiana · 2023 hospital deliveries",
    title: "Serious complications during hospital delivery",
    value: "87.8",
    unit: "cases per 10,000 hospital deliveries",
    detail: "The measure counts deliveries with unexpected complications that can have serious short- or long-term effects on the mother’s health.",
    limitation: "A blood transfusion alone does not count. This measure does not include births outside hospitals or predict individual risk.",
    supportAction: "Offer to write down the care team’s instructions and whom to call with concerns.",
    topic: "Outcomes and disparities",
    target: "birth-companion",
    source: morbidity,
  },
];
export const viewGroups = Object.fromEntries(Object.entries(maternalHealthGroups).map(([group,items]) => [group,[...items,...addedFindings.filter(row=>row.group===group)]]));
export const matchingFindings = (items,topic) => {
  const original = new Set(filterEvidence(items,topic));
  return items.filter(item => original.has(item) || item.topic === topic);
};

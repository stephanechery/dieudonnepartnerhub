// Page-only evidence. Do not broaden the Ask API evidence allowlist.
import { maternalHealthGroups } from "./maternalHealthData.js";
import { filterEvidence } from "./evidenceTopics.js";

const natality = { href: "https://www.cdc.gov/nchs/products/databriefs/db571.htm", label: "CDC / NCHS · Data Brief 571 · Table 3", checkedOn: "2026-12-04" };
const report = { href: "https://www.marchofdimes.org/peristats/reports/indiana/report-card", label: "March of Dimes · Indiana Report Card 2026 · NCHS", checkedOn: "2026-12-04" };
export const addedFindings = [
  { id: "national-first-trimester", group: "national", scope: "United States · 2025", title: "When prenatal care began", value: "76.3%", unit: "of births with a known first-visit date", detail: "Prenatal care began in the first three months for this share of births.", limitation: "Timing does not measure the quality or adequacy of care.", supportAction: "Offer to help arrange the first visit and a ride.", topic: "Access to care", target: "health-center", source: natality },
  { id: "indiana-preterm-births", group: "indiana", scope: "Indiana · 2025", title: "Birth before 37 completed weeks", value: "11.1%", unit: "of Indiana live births", detail: "In Marion County, 12.4% of live births were preterm in the same year.", limitation: "Neither figure measures NICU admissions or predicts one baby’s outcome.", supportAction: "Ask the care team whom to call if concerns arise before the next visit.", topic: "Outcomes and disparities", target: "support-person-role", source: report },
  { id: "indiana-first-birth-cesarean", group: "indiana", scope: "Indiana · 2025", title: "Cesarean delivery among first births at term", value: "25.0%", unit: "of first births with one head-first baby at 37 weeks or later", detail: "One in four births in this defined group was by cesarean.", limitation: "This is not the rate for all births. It does not say whether a cesarean was appropriate.", supportAction: "Ask how you can support her preferences if the birth plan changes.", topic: "Outcomes and disparities", target: "birth-companion", source: report },
];
export const viewGroups = Object.fromEntries(Object.entries(maternalHealthGroups).map(([group,items]) => [group,[...items,...addedFindings.filter(row=>row.group===group)]]));
export const matchingFindings = (items,topic) => {
  const original = new Set(filterEvidence(items,topic));
  return items.filter(item => original.has(item) || item.topic === topic);
};

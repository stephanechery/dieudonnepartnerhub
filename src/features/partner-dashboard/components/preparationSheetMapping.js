export const preparationSheetPaths = ["appointment", "birth", "postpartum", "feeding", "advocacy"];

const sheetChapters = {
  "partner-anatomy-guide:navigating-appointments": "appointment",
  "partner-trimester-guide:labor-prep": "birth",
  "partner-labor-guide:physical-support": "birth",
  "partner-labor-guide:being-her-advocate": "advocacy",
  "partner-communication-guide:birth-preferences": "birth",
  "partner-postpartum-guide:protecting-her-sleep": "postpartum",
  "partner-village-guide:building-the-postpartum-village": "postpartum",
  "partner-postpartum-guide:supporting-breastfeeding": "feeding",
  "partner-feeding-guide:your-role-at-every-feeding": "feeding",
  "partner-feeding-guide:supporting-her-decision": "feeding",
  "partner-communication-guide:discussion-starters": "advocacy",
  "partner-communication-guide:why-talk-now": "advocacy",
};

export const preparationSheetForChapter = (guideId, sectionId) => sheetChapters[`${guideId}:${sectionId}`];

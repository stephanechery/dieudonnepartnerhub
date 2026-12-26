export const preparationSheetPaths = ["appointment", "birth", "postpartum"];

const sheetChapters = {
  "partner-anatomy-guide:navigating-appointments": "appointment",
  "partner-trimester-guide:labor-prep": "birth",
  "partner-labor-guide:physical-support": "birth",
  "partner-labor-guide:being-her-advocate": "birth",
  "partner-communication-guide:birth-preferences": "birth",
  "partner-postpartum-guide:protecting-her-sleep": "postpartum",
  "partner-village-guide:building-the-postpartum-village": "postpartum",
};

export const preparationSheetForChapter = (guideId, sectionId) => sheetChapters[`${guideId}:${sectionId}`];

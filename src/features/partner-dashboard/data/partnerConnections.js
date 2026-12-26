import { resourceSections } from "./resourcesDashboard.js";
import { supportPathways } from "./supportPathways.js";

// Editorial destinations, never derived from personal details or search history.
export const trainingChapters = {
  prenatal: "appointment",
  labor: "labor-prep",
  postpartum: "postpartum",
};

export const guideHref = (guideId, sectionId) =>
  `/partner-dashboard/guides/${guideId}/${sectionId}`;

export function resourceLink(id) {
  for (const section of resourceSections) {
    const resource = section.resources.find(item => item.id === id);
    if (resource) return {
      title: resource.title,
      href: `/partner-dashboard/resources/${section.id}?resource=${resource.id}`,
    };
  }
  return null;
}

const connections = {
  "partner-trimester-guide": ["appointment", "health-center"],
  "partner-labor-guide": ["birth", "support-person-role"],
  "partner-postpartum-guide": ["postpartum", "support-village"],
  "partner-communication-guide": ["advocacy", "support-person-role"],
  "partner-mentalhealth-guide": [null, "dad-support"],
  "partner-anatomy-guide": ["appointment", "health-center"],
  "partner-complications-guide": [null, "urgent-warning-signs"],
  "partner-feeding-guide": ["feeding", "indiana-wic"],
  "partner-finance-guide": [null, "indiana-211"],
  "partner-village-guide": ["postpartum", "indiana-211"],
};

export function connectionsFor(guideId, sectionId) {
  let [path, resource] = connections[guideId] || [];
  if (sectionId === "pregnancy-loss") resource = "loss-grief";
  if (sectionId === "postpartum-mood" || sectionId === "when-to-get-help") {
    path = null;
    resource = guideId === "partner-mentalhealth-guide" ? "call-text-988" : "urgent-warning-signs";
  }
  if (sectionId === "financial-stress-and-mental-health") resource = "dad-support";
  if (sectionId === "birth-preferences" || sectionId === "labor-prep") path = "birth";
  if (sectionId === "supporting-breastfeeding") path = "feeding";
  if (sectionId === "finding-support") resource = "maternal-mental-health-hotline";
  return {
    pathway: supportPathways.find(item => item.id === path),
    contact: resourceLink(resource),
  };
}

// A sample response, never a personal assessment, score or stored answer.
export const practice = {
  "navigating-appointments": {
    scene: "The visit is ending and her main question is still unanswered. How could you help?",
    example: "Would you like more time to ask, or would you like me to bring it up?",
  },
  "birth-preferences": {
    scene: "She changes her mind about who can visit. What could you say?",
    example: "Who would you like here now? I can let the others know if you want.",
  },
  "physical-support": {
    scene: "The back rub that helped earlier bothers her now. What could you say?",
    example: "I’ll stop. Would you like me to stay close or give you some space?",
  },
  "protecting-her-sleep": {
    scene: "She wants to rest, but family members are asking for updates. What could you offer?",
    example: "I can answer the messages. What would you like me to share?",
  },
  "your-role-at-every-feeding": {
    scene: "She has just finished feeding the baby and looks tired. What could you offer?",
    example: "Would you like me to change the baby or take care of cleanup?",
  },
  "supporting-each-other": {
    scene: "She tells you it’s been a hard day. How could you listen before trying to fix it?",
    example: "I’m here. Do you want to talk about it or just sit together?",
  },
  "building-the-postpartum-village": {
    scene: "A friend offers to help but doesn’t know what to do. What could you ask?",
    example: "Would you be able to drop off a meal on Thursday?",
  },
};

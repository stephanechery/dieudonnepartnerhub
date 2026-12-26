// Optional examples for the person supporting her, kept separate from the
// published evidence and the Ask catalog. Related findings can share a prompt.
const conversations = [
  {
    findings: ["partner-breastfeeding"],
    example: "How would you like me to help with feeding? If you want, I can help you find someone to answer your questions.",
  },
  {
    findings: ["partner-practical-help"],
    example: "Would it help if I got things ready for the next feed and cleaned up afterward?",
  },
  {
    findings: ["partner-labor-support", "indiana-first-birth-cesarean"],
    example: "What would help you feel supported during labor? If you change your mind, I’ll follow your lead.",
  },
  {
    findings: ["partner-listening", "national-preventability", "indiana-preventability"],
    example: "I believe you. Let’s get help now. What would you like the team to hear from me?",
  },
  {
    findings: ["partner-follow-up", "indiana-maternal-mortality-2020-2024"],
    example: "Would you like help scheduling the next visit, or would it help more if I went with you?",
  },
  {
    findings: ["national-unspoken-concerns", "national-prenatal-disparity"],
    example: "Which question matters most to you? Would you like me to write it down or remind you during the visit?",
  },
  {
    findings: ["national-care-discrimination", "national-racial-disparity", "indiana-racial-disparity"],
    example: "I heard what you said. Would you like me to ask the team to come back to your concern, or just stay beside you?",
  },
  {
    findings: ["national-postpartum-depression", "indiana-postpartum-timing"],
    example: "How have you been feeling? I’m here to listen. Would you like me to sit with you while you call the care team?",
  },
  {
    findings: ["national-depression-screening"],
    example: "Would you like time alone with the care team to talk about how you’re feeling?",
  },
  {
    findings: ["national-overview", "national-age-disparity"],
    example: "Would you like me to help you make a list of your medicines and questions for the care team?",
  },
  {
    findings: ["national-care-deserts", "national-delivery-unit-closures", "national-desert-population"],
    example: "Would you like us to ask the team where to go for the birth if our first choice isn’t available?",
  },
  {
    findings: ["national-travel-time", "national-first-trimester", "indiana-prenatal-care"],
    example: "Would it help if I arranged a ride to the visit and a backup in case plans change?",
  },
  {
    findings: ["national-access-preterm", "national-indigenous-access"],
    example: "Which clinic would you feel comfortable going to? What would make it easier to get there?",
  },
  {
    findings: ["indiana-overview"],
    example: "What’s been hardest since the birth? Is there something I can take care of today?",
  },
  {
    findings: ["indiana-medicaid-disparity"],
    example: "Would you like me to sit with you while you ask the plan which visits are covered?",
  },
  {
    findings: ["indiana-maternal-mortality", "indiana-preterm-births", "indiana-severe-morbidity"],
    example: "Would you like me to write down whom to call if you have a concern before your next visit?",
  },
];

export const evidenceConversations = Object.fromEntries(
  conversations.flatMap(({ findings, example }) => findings.map(id => [id, example]))
);

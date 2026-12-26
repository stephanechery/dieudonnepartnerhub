import { resourceSources } from "./resourcesDashboard.js";

// Use the same published source and review date as the card. Examples are
// conversation starters, not an intake form or a promise of service.
function preparation(provider, details) {
  return { ...details, source: provider.href, checkedOn: provider.checkedOn };
}

export const resourceContactDetails = {
  "maternal-mental-health-hotline": preparation(resourceSources.maternalMentalHealth, {
    audience: "Pregnant and postpartum people, their partners and family members.",
    ready: "Start with how you feel or what you’re worried about. It’s OK if you’re not sure what to ask.",
    expectation: "A trained counselor can listen and connect you with support. Call or text any time; this is not emergency care.",
    phrase: "I’m supporting someone who just had a baby. Could you help me talk through what I’m feeling?",
  }),
  "dad-support": preparation(resourceSources.psiDads, {
    audience: "Dads looking for perinatal mental health support and resources.",
    ready: "Think about whether you’d prefer a group or a conversation with another dad.",
    expectation: "Explore peer groups on the provider website. If you use the PSI HelpLine, leave a message for a volunteer to return your call or text; it is not a crisis line.",
    phrase: "I’m a dad and I’m having a hard time. How can I talk with another dad?",
  }),
  "indiana-moms-helpline": preparation(resourceSources.indianaMoms, {
    audience: "Anyone in Indiana age 16 or older can contact this free service.",
    ready: "Your town or ZIP code and the kind of help you’re looking for.",
    expectation: "A specialist can help you find care and community resources. Hours: Monday to Friday, 8:30 am to 7 pm Eastern. Confirm current hours on the provider website.",
    phrase: "We’re looking for prenatal care near home. Where could we start?",
  }),
  "indiana-transport": preparation(resourceSources.transportation, {
    audience: "Indiana Medicaid members who need a ride to a non-emergency appointment.",
    ready: "Your plan name, appointment date and time, pickup location and clinic address.",
    expectation: "The state page links to ride information for Traditional Medicaid. If you have a managed care plan, ask your plan about coverage and scheduling.",
    phrase: "Is a ride to this visit covered, and how early should I book it?",
  }),
  "indiana-wic": preparation(resourceSources.indianaWic, {
    audience: "Indiana families exploring WIC food and nutrition support during pregnancy, after birth or for young children.",
    ready: "Ask the clinic which documents to bring for identity, address and household income.",
    expectation: "Contact a local WIC clinic for an appointment. The clinic will check eligibility.",
    phrase: "I’d like to help my family apply. Who should come to the appointment?",
  }),
  "food-bank": preparation(resourceSources.foodBank, {
    audience: "Anyone looking for groceries or a food pantry nearby.",
    ready: "The ZIP code where you want to pick up food.",
    expectation: "The locator lists food banks. Ask the local food bank which pantry to visit and when it’s open.",
    phrase: "Where can we pick up groceries this week? Do we need to bring anything?",
  }),
  "health-center": preparation(resourceSources.healthCenter, {
    audience: "People looking for a health center near home.",
    ready: "A town or ZIP code and the kind of visit you need.",
    expectation: "Use the locator to find a center. Contact the center directly to confirm services, costs and appointments.",
    phrase: "Do you offer prenatal visits? How can we make an appointment and check the cost?",
  }),
  "indiana-211": preparation(resourceSources.indiana211, {
    audience: "People in Indiana looking for local services.",
    ready: "Your ZIP code and the most pressing practical need.",
    expectation: "A navigator can help you find local options. Each program sets its own requirements.",
    phrase: "We need help with groceries. Which local programs could we contact?",
  }),
  "loss-grief": preparation(resourceSources.psiLoss, {
    audience: "Families grieving a pregnancy or infant loss.",
    ready: "Share only what feels comfortable. You can start by asking what support is available.",
    expectation: "You can explore peer support. If you leave a message on the PSI HelpLine, a volunteer will call or text back. This is not a crisis line.",
    phrase: "We’ve experienced a loss. Could you help us find someone who understands?",
  }),
};

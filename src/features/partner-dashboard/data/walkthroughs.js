export const walkthroughs = [
  {
    id: "today",
    title: "What can I do for her today?",
    transcript: "You ever look over at her and think, “What can I do to help?” Open the Partner Hub and start on Today. Pick what’s closest to what she needs right now. Let’s try Prenatal support. See that first suggestion? Take something off her plate before she asks. Maybe you take the laundry downstairs and get it started. If you’re looking for the words, try saying it your way. “I’ve got this. What’s been the hardest part of today?” Read the watch point, too. It tells you when to get help. Choose Change focus to go back. See Continue? That’s where you left off today. Need a handout? Open Guides and printable sheet. Once you’ve helped, tap Mark done. Too soon? Choose Undo. For urgent concerns, use the shortcut up top. No checkmark needed.",
    seconds: 59,
    keywords: "support prenatal change focus continue urgent concern mark done undo printable sheet",
  },
  {
    id: "resume-lesson",
    title: "Resume a lesson",
    transcript: "Got a few minutes? Open Training. Right up top, you’ll see your progress. Resume takes you back in. Let me show you what’s below it first. You can see how far you’ve gotten in each module. Let’s go back up and choose Resume. We’re in Prenatal Foundations. Read through the example at your own pace. Try that first question. Then choose Continue to practice. Here’s where you put it in your own words. What would you say to her? Save your reflection and work through the practice questions. Then finish the knowledge check. Once you pass, look under Recently Completed.",
    seconds: 45,
    keywords: "training progress module practice reflection recently completed quiz resume",
  },
  {
    id: "advocacy",
    title: "Help her speak up",
    transcript: "Hey, welcome to the Partner Hub. You ever get home from an appointment and think, “Man, I meant to ask that”? Try this before the next one. Open Guides, then the Labor Readiness Guide. Choose Being Her Advocate. Then ask her, “When we get in that room, what do you want me to bring up?” Now, open the printable preparation sheet. This one’s called Helping Her Be Heard. Sit down together and ask, “Would you like me to speak up, or just take notes?” Give her a moment. She might want to handle that part herself. Write down what matters to her and how she’d like you to help. You can print the sheet or save it as a PDF. Then close the preview.",
    seconds: 47,
    keywords: "labor guide advocate preparing for appointments",
  },
  {
    id: "watch-later",
    title: "Save a video for later",
    transcript: "Find something you want to watch with her, but now’s a bad time? Here’s how to save it. Open Videos. Use the search box to look for a topic or a title. Let’s try Urgent Maternal Warning Signs. Select the video to open the details. Check the title and read the description. Choose Watch Later. See how the button changed? Added to Watch Later means it’s on your list. You can close this now. When you’re ready, open the video menu on your phone. Choose Watch Later and there it is, right where you saved it. Now you can open it again and watch it together.",
    desktopTranscript: "Find something you want to watch with her, but now’s a bad time? Here’s how to save it. Open Videos. Use the search box to look for a topic or a title. Let’s try Urgent Maternal Warning Signs. Select the video to open the details. Check the title and read the description. Choose Watch Later. See how the button changed? Added to Watch Later means it’s on your list. You can close this now. On a computer, look on the left. Choose Watch Later and there it is, right where you saved it. Now you can open it again and watch it together.",
    seconds: 45,
    keywords: "videos watch later search",
  },
  {
    id: "protect-rest",
    title: "Protect her rest",
    transcript: "You finally get her settled, and here comes another text. “Can we come see the baby?” Let’s make a plan for that before you get home. Go to Guides and find the Postpartum Recovery Guide. Choose Open Guide. In the Guide Map, find Protecting Her Sleep. Ask her, “When you’re resting, what would you like me to tell people?” Open the printable preparation sheet. Look for The First Weeks at Home. Write down what you’ll take care of and who else can help. Maybe you handle those texts, and your brother brings dinner. Close the preview when you’re done. Now she can rest.",
    seconds: 46,
    keywords: "postpartum guide sleep visitors",
  },
  {
    id: "main-guide",
    title: "Explore the Main Guide",
    transcript: "You can use the Main Guide even before you sign in. Now imagine you’re home, and family wants to come over. Open Guide. Type “family wants to come over” into Find a topic. Choose Visitor Boundaries. In Support Tools, choose View support plan. Before you answer the family, ask her, “How would you like me to handle visits today?” Want to see that in Spanish, too? Choose Spanish under Also show in. The next prompt will remember your choice for this visit. If she wants to set visiting hours, choose that action. Then tap View my checklist. On your own device, you can keep the list until midnight. Tap Ask someone for help. Pick a language for the message. Make it your own, then preview it together. You choose who gets it in Messages.",
    seconds: 57,
    keywords: [
      "after birth family wants to come over visitor boundaries support tools view support plan find a topic",
      "bilingual prompts also show in view my checklist midnight ask someone for help message language Spanish",
      "mi familia quiere venir visitas familiares buscar un tema ver plan de apoyo mostrar también en ver mi lista pedir ayuda a alguien idioma",
      "ma famille veut venir visites chercher un sujet voir le plan de soutien afficher aussi en voir ma liste demander de l’aide demander un coup de main langue",
      "fanmi m vle vin wè nou vizit chèche yon sijè gade plan sipò a montre l tou an gade lis mwen an mande èd mande yon moun èd lang",
    ].join(" "),
  },
];

export function matchingWalkthroughs(query, tx) {
  const term = query.trim().toLowerCase();
  if (!term) return walkthroughs;
  return walkthroughs.filter(({ title, keywords }) =>
    [title, tx(title), keywords, "James", "Partner Hub walkthroughs", tx("Partner Hub walkthroughs")]
      .some((field) => field.toLowerCase().includes(term))
  );
}

export function walkthroughSource(topic, format) {
  return `/walkthroughs/james-v1/${topic.id}-${format}`;
}

export const walkthroughs = [
  {
    id: "today",
    title: "What can I do for her today?",
    transcript: "You ever look over at her and think, “What can I do to help?” Open the Partner Hub and start on Today. Pick what’s closest to what she needs right now. Let’s try Prenatal support. See that first suggestion? Take something off her plate before she asks. Maybe you take the laundry downstairs and get it started. If you’re looking for the words, try saying it your way. “I’ve got this. What’s been the hardest part of today?” Read the watch point, too. It tells you when to get help. Once you’ve helped out, choose Mark done. There’s your check for today. And if she needs something different later, just come back and choose Change context.",
    seconds: 47,
    keywords: "support prenatal change context mark done",
  },
  {
    id: "resume-lesson",
    title: "Resume a lesson",
    transcript: "Got a few minutes? Let’s pick up a lesson right where you left off. Open Training. Right up top, you’ll see your progress. Resume takes you back in. Let me show you what’s below it first. You can see how far you’ve gotten in each module. And here are the lessons you’ve finished. Let’s go back up and choose Resume. We’re in Prenatal Foundations. Read through the example at your own pace. Try that first question. Then choose Continue to practice. Here’s where you put it in your own words. What would you say to her? Save your reflection and work through the practice questions. Then finish the knowledge check. Once you pass, look under Recently Completed.",
    seconds: 51,
    keywords: "training progress practice module",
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
    transcript: "You can use the Main Guide even before you sign in. On the Partner Hub home page, find “Where are you now?” and choose Labor and Delivery. Here’s a question you can ask her. “What helps you feel comfortable right now?” Give her a moment to answer. Then choose Explore the guide. See that first card? Choose Next. This one explains what’s happening and gives you one thing you can do. Look under What to Say. Try this out loud. “I will quiet the room and stay close. You focus on one breath at a time.” Want more ideas? Open Support Tools and look for the Labor Coaching Pack. You’ll find more prompts right there.",
    seconds: 47,
    keywords: "stages labor delivery conversation starters tools prompts coaching pack",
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

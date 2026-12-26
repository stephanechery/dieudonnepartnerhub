import { test } from "node:test";
import assert from "node:assert/strict";
import { preparationSheetForChapter, preparationSheetPaths } from "./preparationSheetMapping.js";
import { partnerInteractiveGuides } from "../data/interactiveGuides.js";
import { preparationPacks } from "../data/supportPathways.js";

test("only relevant non-urgent guide chapters offer the matching existing sheet", () => {
  assert.deepEqual(preparationSheetPaths, ["appointment", "birth", "postpartum", "feeding", "advocacy"]);
  assert.equal(preparationSheetForChapter("partner-anatomy-guide", "navigating-appointments"), "appointment");
  assert.equal(preparationSheetForChapter("partner-trimester-guide", "labor-prep"), "birth");
  assert.equal(preparationSheetForChapter("partner-labor-guide", "physical-support"), "birth");
  assert.equal(preparationSheetForChapter("partner-labor-guide", "being-her-advocate"), "advocacy");
  assert.equal(preparationSheetForChapter("partner-communication-guide", "birth-preferences"), "birth");
  assert.equal(preparationSheetForChapter("partner-postpartum-guide", "protecting-her-sleep"), "postpartum");
  assert.equal(preparationSheetForChapter("partner-village-guide", "building-the-postpartum-village"), "postpartum");
  const mapped = partnerInteractiveGuides.flatMap(guide =>
    guide.sectionIds.map(id => preparationSheetForChapter(guide.id, id)).filter(Boolean));
  assert.equal(preparationSheetForChapter("partner-postpartum-guide", "supporting-breastfeeding"), "feeding");
  assert.equal(preparationSheetForChapter("partner-feeding-guide", "your-role-at-every-feeding"), "feeding");
  assert.equal(preparationSheetForChapter("partner-feeding-guide", "supporting-her-decision"), "feeding");
  assert.equal(preparationSheetForChapter("partner-communication-guide", "discussion-starters"), "advocacy");
  assert.equal(preparationSheetForChapter("partner-communication-guide", "why-talk-now"), "advocacy");
  assert.equal(mapped.length, 12);
  assert.ok(mapped.every(path => preparationPacks[path]?.checklist.length > 0));
  for (const section of ["when-to-get-help", "postpartum-mood", "when-it-gets-hard", "pregnancy-loss"]) {
    assert.equal(preparationSheetForChapter("partner-postpartum-guide", section), undefined);
    assert.equal(preparationSheetForChapter("partner-complications-guide", section), undefined);
  }
  assert.equal(preparationSheetForChapter("partner-labor-guide", "navigating-appointments"), undefined);
});

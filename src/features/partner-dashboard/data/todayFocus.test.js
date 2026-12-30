import test from "node:test";
import assert from "node:assert/strict";
import { buildSkippedOnboarding, buildCompletedOnboarding } from "./onboarding.js";
import { doneOnDay, getTodayFocus, nextIdea } from "./todayFocus.js";
import { buildTodaySupportSelection, buildTodaySupportCompletion, selectTodaySupportPlan } from "./todaySupport.js";
import { entryCopy, entryText } from "./entryCopy.js";
import { hasLessonWork, learningHeadline } from "../utils/lessonContinuity.js";

const now = new Date(2026, 11, 30, 16);
const before = new Date(now.getTime() - 15000).toISOString();
const later = new Date(now.getTime() + 15000).toISOString();
const tomorrow = new Date(2026, 11, 31, 8);
const setup = (answers) => buildCompletedOnboarding(answers, before);
const chosen = (contextId, viewedAt = now.toISOString()) => buildTodaySupportSelection({ contextId, viewedAt });

test("no suggestion from missing setup, a role alone, skipped drafts or old urgent visits", () => {
  for (const onboarding of [undefined, {}, setup({}), setup({ supportRole: "father-dad" }),
    buildSkippedOnboarding({ stage: "pregnant", priorities: ["labor-prep"] })]) {
    for (const todaySupport of [chosen("urgent"), chosen("mood")]) {
      const { focus, topics } = getTodayFocus({ onboarding, todaySupport }, now);
      assert.equal(focus, null);
      assert.equal(topics.length, 7);
      assert.ok(!topics.some((topic) => topic.id === "urgent"));
    }
  }
});

test("use priority order before stage, then restore an explicit choice only for today", () => {
  for (const [stage, id] of [["planning-ahead", "appointment"], ["pregnant", "prenatal"], ["recently-delivered", "postpartum"]]) {
    assert.equal(getTodayFocus({ onboarding: setup({ stage }) }, now).focus.id, id);
    const onboarding = setup({ stage, priorities: ["labor-prep", "newborn"] });
    const profile = { onboarding, todaySupport: chosen("urgent") };
    assert.deepEqual(getTodayFocus(profile, now).topics.slice(0, 2).map((item) => item.id), ["labor-prep", "feeding"]);
    const current = { ...profile, todaySupport: chosen("mood") };
    const { topics, focus } = getTodayFocus(current, now);
    assert.equal(focus.id, "mood");
    assert.equal(new Set(topics.map((item) => item.id)).size, 7);
    assert.equal(getTodayFocus(current, tomorrow).focus.id, "labor-prep");
    assert.equal(getTodayFocus({ ...current, onboarding: { ...onboarding, updatedAt: later } }, now).focus.id, "labor-prep");
  }
});

test("Continue needs an explicit, current, unfinished routine, even if setup was skipped", () => {
  const prenatal = setup({ stage: "pregnant" });
  const mood = chosen("mood");
  for (const onboarding of [undefined, buildSkippedOnboarding({}, before), prenatal]) {
    const profile = { onboarding, todaySupport: mood };
    assert.equal(getTodayFocus(profile, now).resumeId, "mood");
    assert.equal(getTodayFocus(profile, tomorrow).resumeId, null);
    const done = buildTodaySupportCompletion({ profile, completedAt: now.toISOString() });
    for (const todaySupport of [undefined, done, chosen("urgent"), chosen("feeding", later),
      { ...mood, selectedContext: "appointment" }, { ...mood, lastViewedAt: "invalid" }]) {
      assert.equal(getTodayFocus({ onboarding, todaySupport }, now).resumeId, null);
    }
  }
  assert.equal(getTodayFocus({ onboarding: { ...prenatal, updatedAt: later }, todaySupport: mood }, now).resumeId, null);
});

test("undo removes only the selected routine's marks for this day, including legacy duplicates", () => {
  const day = now.toISOString();
  const prior = new Date(2026, 11, 29, 23, 59).toISOString();
  const complete = (support, completedAt = day, undo = false) =>
    buildTodaySupportCompletion({ profile: { todaySupport: support }, completedAt, undo });
  const previous = complete(chosen("mood", prior), prior);
  const other = complete({ ...previous, ...chosen("feeding"), recentCompletions: previous.recentCompletions }, before);
  const mood = buildTodaySupportSelection({ contextId: "mood", profile: { todaySupport: other }, viewedAt: day });
  const done = complete(mood);
  assert.deepEqual(complete(done), done);
  const duplicate = { ...done, recentCompletions: [...done.recentCompletions, done.recentCompletions[0]] };
  const undone = complete(duplicate, day, true);
  assert.deepEqual(undone, mood);
  assert.deepEqual(complete(undone, day, true), undone);
  assert.equal(getTodayFocus({ todaySupport: undone }, now).resumeId, "mood");
  assert.equal(complete(complete(chosen("mood")), day, true).lastCompletedAt, "");
  assert.deepEqual(complete(chosen("urgent")), chosen("urgent"));
  assert.deepEqual(complete(mood, "invalid"), mood);
});

test("completion is local-day and plan specific and offers only optional routine guidance", () => {
  const profile = { onboarding: setup({ stage: "pregnant" }), todaySupport: chosen("prenatal") };
  const support = buildTodaySupportCompletion({ profile, completedAt: now.toISOString() });
  const { topics } = getTodayFocus(profile, now);
  const first = selectTodaySupportPlan("prenatal");
  assert.equal(doneOnDay(support, first, now), true);
  assert.equal(doneOnDay(support, first, tomorrow), false);
  assert.equal(doneOnDay(support, selectTodaySupportPlan("mood"), now), false);
  assert.equal(nextIdea(topics, first, support, now).id, "appointment");
  assert.equal(nextIdea(topics, first, support, tomorrow), null);
  assert.equal(nextIdea(topics, selectTodaySupportPlan("urgent"), support, now), null);
});

test("lesson status reflects the next lesson's actual work even with 0% overall progress", () => {
  const lessonId = "prenatal-foundations";
  const empty = { quizScores: {}, scenarioResponses: {}, lessonMissions: {} };
  assert.equal(hasLessonWork(empty, lessonId), false);
  assert.equal(hasLessonWork({ quizScores: { other: 70 }, scenarioResponses: { [lessonId]: "  " } }, lessonId), false);
  for (const state of [{ quizScores: { [lessonId]: 0 } }, { scenarioResponses: { [lessonId + ":intro:reflection"]: "example" } },
    { quizResponses: { [lessonId]: { sample: 0 } } }, { lessonMissions: { [lessonId]: { completedItems: [0] } } }]) {
    assert.equal(hasLessonWork(state, lessonId), true);
    assert.equal(hasLessonWork(state, "other"), false);
  }
  assert.equal(learningHeadline({ nextLesson: { lessonId }, overallProgress: 0 }), "Start your first lesson");
  assert.equal(learningHeadline({ nextLesson: { lessonId }, overallProgress: 20 }), "Start your next lesson");
  assert.equal(learningHeadline({ nextLesson: { lessonId, started: true }, overallProgress: 0 }), "Continue your lesson");
  assert.equal(learningHeadline({ nextLesson: {}, overallProgress: 100 }), "Training complete");
});

test("all four entry dictionaries include recovery, Google and progress labels and preserve step tokens", () => {
  for (const [text, variants] of Object.entries(entryCopy)) {
    assert.equal(entryText("en", text), text);
    assert.equal(variants.length, 3);
    for (const locale of ["es", "fr", "ht"]) {
      const value = entryText(locale, text);
      assert.ok(value.trim(), locale + ": " + text);
      assert.deepEqual(value.match(/\{.*?\}/g), text.match(/\{.*?\}/g));
    }
  }
  for (const text of ["Continue with Google", "Reset password", "Suggested", "Start your next lesson", "Training complete",
    "Continue", "Done today · Undo", "Save this choice", "Guides and printable sheet", "Try again",
    "We couldn’t confirm your choice was saved.", "We couldn’t confirm this action was marked done.",
    "We couldn’t confirm this action was undone.",
    "This guide does not replace emergency or medical care.",
    "Use this as a practical starting point and contact the care team when you are unsure.",
    "We could not save that choice. Please try again.", "We could not save that update. Please try again.", "Saving…"]) {
    assert.ok(entryCopy[text], text);
  }
});

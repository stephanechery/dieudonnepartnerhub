import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { partnerCurriculum } from "./curriculum.js";
import { trainingCopy, trainingText } from "./trainingCopy.js";

const languageCodes = ["es", "fr", "ht"];
const copy = JSON.parse(await readFile(new URL("./training-translations.json", import.meta.url), "utf8"));
const resources = JSON.parse(await readFile(new URL("../../language/resources-translations.json", import.meta.url), "utf8"));
const lessons = partnerCurriculum.modules.flatMap((module) => module.lessons);
const warningSigns = partnerCurriculum.modules.find((module) => module.id === "postpartum").warningSigns;

function translations(key) {
  const versions = copy[key] ?? languageCodes.map((language) => resources[language][key]);
  assert.equal(versions?.length, languageCodes.length, key);
  for (const [index, value] of versions.entries()) {
    assert.equal(typeof value, "string", key);
    assert(value.trim(), languageCodes[index] + ": " + key);
  }
  return [key, ...versions];
}

test("module controls and knowledge checks have complete localized labels without changing answer indexes", () => {
  for (const [label, versions] of Object.entries(trainingCopy)) {
    assert.equal(trainingText("en", label), label);
    assert.equal(versions.length, languageCodes.length);
    languageCodes.forEach((language, index) => {
      assert(versions[index].trim());
      assert.equal(trainingText(language, label), versions[index]);
    });
  }
  Object.keys(copy).forEach(translations);
  assert.equal(new Set(lessons.map(({ id }) => id)).size, 15);
  for (const { quiz, id } of lessons) {
    assert.equal(quiz.length, 5, id);
    for (const question of quiz) {
      for (const text of translations(question.question).slice(1)) assert.notEqual(text, question.question);
      const answers = question.answerIndexes ?? [question.answerIndex];
      assert(answers.length > 0 && answers.every((answer) => Number.isInteger(answer) && question.options[answer]), id);
    }
  }
});

test("the recovery panel and quiz include the threshold itself in all four languages", () => {
  const fever = warningSigns.emergency.find((sign) => sign.includes("100.4"));
  const quiz = lessons.find(({ id }) => id === "postpartum-warning-signs").quiz;
  const question = quiz.find((item) => item.question.includes("100.4"));
  const action = question.options[question.answerIndex];
  assert.equal(action, "Get medical care immediately");
  assert.equal(question.answerIndex, 1);
  assert(!warningSigns.callProvider.some((item) => item.includes("100.4")));
  const inclusive = [/or higher/, /o más/, /ou plus|atteint ou dépasse/, /oswa plis/];
  const immediate = [/immediatel/i, /de inmediato/i, /immédiatement/i, /tousuit/i];
  for (const label of [fever, question.question, question.rationale]) {
    translations(label).forEach((sentence, i) => {
      assert.match(sentence, /100[.,]4\s*°F/);
      assert.match(sentence, /38\s*°C/);
      if (label !== question.rationale) assert.match(sentence, inclusive[i]);
    });
  }
  translations(action).forEach((text, i) => assert.match(text, immediate[i]));
});

test("every warning and every safety-panel label is translated, including the U.S. emergency instruction", async () => {
  const panel = await readFile(new URL("../components/WarningSignsPanel.jsx", import.meta.url), "utf8");
  const labels = Array.from(panel.matchAll(/tx\("([^"]+)"\)/g), ([, label]) => label);
  assert.match(panel, /https:\/\/www\.cdc\.gov\/hearher\/maternal-warning-signs\//);
  assert.equal(warningSigns.emergency.length, 9);
  assert.equal(warningSigns.callProvider.length, 2);
  for (const label of [...labels, ...warningSigns.emergency, ...warningSigns.callProvider]) {
    for (const text of translations(label).slice(1)) assert.notEqual(text, label);
  }
  const emergency = labels.find((line) => line.includes("911"));
  const wait = [/do not wait/i, /no esperes/i, /n’attendez pas/i, /pa tann/i];
  translations(emergency).forEach((line, i) => {
    assert.match(line, /\b911\b/);
    assert.match(line, wait[i]);
  });
});

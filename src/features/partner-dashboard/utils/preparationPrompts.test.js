import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { preparationPacks } from "../data/supportPathways.js";
import { preparationPrompts } from "../data/preparationPrompts.js";

const languages = ["en", "es", "fr", "ht"];
const plans = Object.keys(preparationPacks);

test("each printable plan has a distinct practice question and two writing prompts in every language", () => {
  assert.deepEqual(Object.keys(preparationPrompts).sort(), languages);
  for (const language of languages) {
    const copy = preparationPrompts[language];
    assert.deepEqual(Object.keys(copy).sort(), [...plans, "practice", "agreement"].sort());
    const text = [copy.practice, copy.agreement];
    for (const id of plans) {
      const { situation, question, lines } = copy[id];
      assert.match(question, /\?/);
      assert.notEqual(question, preparationPacks[id].prompt);
      assert.equal(lines.length, 2);
      text.push(situation, question, ...lines);
    }
    assert.ok(text.every(value => typeof value === "string" && value.trim()));
    assert.equal(new Set(text).size, text.length, language);
  }
  for (const id of plans) {
    for (const key of ["situation", "question", "lines"]) {
      const versions = languages.map(language => JSON.stringify(preparationPrompts[language][id][key]));
      assert.equal(new Set(versions).size, languages.length, id + ": " + key);
    }
  }
});

test("the dialog prints blank handwriting lines, without collecting answers", () => {
  const read = file => readFileSync(new URL(file, import.meta.url), "utf8");
  const sheet = read("../components/PreparationSheet.jsx");
  for (const page of ["SupportPathways", "GuideConnections", "TodaySupportCard"]) {
    assert.match(read(`../components/${page}.jsx`), /<PreparationSheetButton [^>]*language=\{language\}/);
  }
  assert.match(read("../components/PreparationSheetButton.jsx"), /<PreparationSheet [^>]*language=\{language\}/);
  assert.match(sheet, /preparationPrompts\[language\]/);
  assert.match(sheet, /prompt\.lines\.map/);
  assert.match(sheet, /active\.id === "advocacy"/);
  assert.match(sheet, /Get medical care immediately for urgent warning signs\. In the U\.S\., call 911 if anyone is in immediate danger\./);
  assert.doesNotMatch(sheet, /<(?:form|input|textarea|select)\b|contentEditable|onChange|onInput|localStorage|sessionStorage|fetch\(/i);
});

import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import test from "node:test";
import { matchingWalkthroughs, walkthroughs, walkthroughSource } from "./walkthroughs.js";

const copy = JSON.parse(readFileSync(new URL("../../language/partner-platform-translations.json", import.meta.url)));
const asset = name => new URL("../../../../public" + name, import.meta.url);

test("six topics have working phone and desktop resources and accurate transcript text", () => {
  assert.equal(walkthroughs.length, 6);
  assert.equal(new Set(walkthroughs.map(item => item.id)).size, 6);
  for (const topic of walkthroughs) {
    assert.match(topic.id, /^[a-z-]+$/);
    assert.ok(topic.seconds > 0 && topic.seconds < 60);
    for (const format of ["mobile", "desktop"]) {
      const base = walkthroughSource(topic, format);
      assert.ok(statSync(asset(base + ".mp4")).size > 0);
      assert.ok(statSync(asset(base + ".jpg")).size > 0);
      const [header, ...cues] = readFileSync(asset(base + ".vtt"), "utf8").trim().split(/\r?\n\r?\n/);
      assert.equal(header, "WEBVTT");
      let previousEnd = 0;
      const words = cues.map(cue => {
        const [time, ...lines] = cue.split(/\r?\n/);
        const [, start, end] = time.match(/^00:00:(\d\d\.\d{3}) --> 00:00:(\d\d\.\d{3})$/);
        assert.ok(+start >= previousEnd && +end > +start && +end <= topic.seconds);
        previousEnd = +end;
        return lines.join(" ");
      }).join(" ");
      assert.equal(words, format === "desktop" && topic.desktopTranscript ? topic.desktopTranscript : topic.transcript);
    }
  }
});

test("search matches the displayed titles, localized titles, and navigation terms", () => {
  const en = text => text;
  assert.deepEqual(matchingWalkthroughs(" ", en), walkthroughs);
  assert.deepEqual(matchingWalkthroughs("  WATCH LATER ", en).map(t => t.id), ["watch-later"]);
  assert.deepEqual(matchingWalkthroughs("main guide", en).map(t => t.id), ["main-guide"]);
  assert.deepEqual(matchingWalkthroughs("zzzz", en), []);
  for (const locale of ["es", "fr", "ht"]) {
    const tx = text => copy[locale][text] || text;
    for (const topic of walkthroughs) {
      assert.ok(copy[locale][topic.title]);
      assert.ok(matchingWalkthroughs(tx(topic.title), tx).includes(topic));
    }
  }
});

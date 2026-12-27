import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = name => readFile(new URL(name, import.meta.url), 'utf8');
const sheet = await source('./MainGuideMobilePathNav.jsx');
const dialog = await source('./GuideDialog.jsx');
const reader = await source('./guideReader.css');

test('compact views expose the path and tools without expanding a full navigation rail', () => {
  assert.match(sheet, /aria-haspopup="dialog"/);
  assert.match(sheet, /aria-expanded=\{open\}/);
  assert.match(sheet, /t\('Choose a stage'\)/);
  assert.match(sheet, /t\('Close stage chooser'\)/);
  assert.match(sheet, /observer\.disconnect\(\)/);
  assert.match(reader, /min-height: 44px/);
  assert.match(reader, /@container welcome \(min-width: 64rem\)/);
});

test('both mobile sheets and the result use labelled native modals with keyboard return', () => {
  assert.match(dialog, /<dialog/);
  assert.match(dialog, /dialog\.showModal\(\)/);
  assert.match(dialog, /aria-modal="true"/);
  assert.match(dialog, /aria-labelledby=\{titleId\}/);
  assert.match(dialog, /onCancel=/);
  assert.match(dialog, /event\.key !== 'Tab'/);
  assert.match(dialog, /dialog\.close\(\)/);
  assert.match(dialog, /trigger\.focus\(\{ preventScroll: true \}\)/);
  assert.match(reader, /html:has\(\.guide-dialog\[open\]\) \{ overflow: hidden/);
  assert.match(reader, /max-height: calc\(100dvh - 1rem\)/);
  assert.match(reader, /env\(safe-area-inset-bottom\)/);
});

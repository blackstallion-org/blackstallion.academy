// The staff notification subject carries visitor text: control characters must never reach the email provider (29 Nov 2026).
import { test } from "node:test";
import assert from "node:assert/strict";
import { loadTs } from "./helpers/load-ts.mjs";

const t = await loadTs("lib/email/templates.ts");

test("line breaks and tabs in a visitor's name become spaces in the subject", () => {
  const { subject } = t.leadNotification("parents", { name: "Asha\r\nBcc: x@example.test\tRao" }, { reference: "R1", attribution: {} });
  assert.doesNotMatch(subject, /[\r\n\t]/);
  assert.match(subject, /Asha Bcc: x@example\.test Rao$/);
  assert.ok(subject.length <= 140);
});

test("an empty name falls back to 'website'", () => {
  const { subject } = t.leadNotification("parents", { name: "\r\n" }, { reference: "R2", attribution: {} });
  assert.match(subject, /website$/);
});

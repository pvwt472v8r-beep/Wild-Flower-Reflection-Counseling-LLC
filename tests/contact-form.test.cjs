const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");

const script = readFileSync(require.resolve("../contact.js"), "utf8");

function setup({ endpoint = "", fetch = async () => ({ ok: true }), valid = true } = {}) {
  const fieldset = { disabled: true };
  const button = { disabled: false };
  const availability = { hidden: false };
  const feedback = { hidden: true, textContent: "", focus() { this.focused = true; } };
  const form = {
    dataset: { endpoint },
    hidden: false,
    reset() { this.resetCalled = true; },
    reportValidity() { return valid; },
    querySelector(selector) { return selector === "fieldset" ? fieldset : button; },
    addEventListener(name, callback) { this[name] = callback; },
  };
  const document = {
    querySelector(selector) {
      return { "#contact-form": form, "#form-availability": availability, "#form-feedback": feedback }[selector];
    },
  };
  const calls = [];
  runInNewContext(script, {
    document,
    FormData: class { constructor(value) { assert.equal(value, form); } },
    fetch: (...args) => { calls.push(args); return fetch(...args); },
  });
  return {
    form, fieldset, button, availability, feedback, calls,
    submit() { return form.submit({ preventDefault() {} }); },
  };
}

test("missing and invalid endpoints keep the form disabled without making requests", async () => {
  for (const endpoint of ["", "https://example.com/f/abc", "https://formspree.io/f/placeholder?redirect=1"]) {
    const state = setup({ endpoint });
    assert.equal(state.fieldset.disabled, true);
    assert.equal(state.availability.hidden, false);
    await state.submit();
    assert.equal(state.calls.length, 0);
    assert.equal(state.feedback.hidden, true);
  }
});

test("a configured form enables submission and acknowledges only accepted requests", async () => {
  const state = setup({ endpoint: "https://formspree.io/f/abc123" });
  assert.equal(state.fieldset.disabled, false);
  assert.equal(state.availability.hidden, true);
  await state.submit();
  assert.equal(state.calls.length, 1);
  assert.equal(state.calls[0][0], "https://formspree.io/f/abc123");
  assert.equal(state.calls[0][1].method, "POST");
  assert.equal(state.calls[0][1].headers.Accept, "application/json");
  assert.equal(state.calls[0][1].redirect, "error");
  assert.equal(state.form.resetCalled, true);
  assert.equal(state.form.hidden, true);
  assert.match(state.feedback.textContent, /48 business hours/);
  assert.match(state.feedback.textContent, /8:00 a\.m.–5:00 p\.m\., Monday through Friday/);
  assert.equal(state.feedback.focused, true);
});

test("validation prevents requests", async () => {
  const state = setup({ endpoint: "https://formspree.io/f/abc123", valid: false });
  await state.submit();
  assert.equal(state.calls.length, 0);
  assert.equal(state.feedback.hidden, true);
});

for (const [label, fetch] of [
  ["rejected response", async () => ({ ok: false })],
  ["network failure", async () => { throw new Error("offline"); }],
]) {
  test(`${label} keeps the form and entered data available for retry`, async () => {
    const state = setup({ endpoint: "https://formspree.io/f/abc123", fetch });
    await state.submit();
    assert.equal(state.form.hidden, false);
    assert.equal(state.form.resetCalled, undefined);
    assert.equal(state.button.disabled, false);
    assert.match(state.feedback.textContent, /could not be submitted/);
    assert.doesNotMatch(state.feedback.textContent, /48 business hours/);
    assert.equal(state.feedback.focused, true);
  });
}

test("a second submit while a request is pending does not send a duplicate", async () => {
  let resolve;
  const state = setup({
    endpoint: "https://formspree.io/f/abc123",
    fetch: () => new Promise((done) => { resolve = done; }),
  });
  const first = state.submit();
  assert.equal(state.button.disabled, true);
  await state.submit();
  assert.equal(state.calls.length, 1);
  resolve({ ok: true });
  await first;
  assert.equal(state.form.hidden, true);
});

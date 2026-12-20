const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");

const read = (file) => readFileSync(join(__dirname, "..", file), "utf8");
const html = read("index.html");

// A small DOM stand-in lets the static script run under Node without packages.
function element() {
  return {
    children: [], dataset: {}, classList: { toggle() {} },
    append(...items) { this.children.push(...items); },
    replaceChildren(...items) { this.children = items; },
    addEventListener(event, callback) { this[event] = callback; },
    querySelector() { return null; },
    setAttribute() {}, focus() {}, scrollIntoView() {},
  };
}

const nodes = new Map();
function querySelector(selector) {
  if (!nodes.has(selector)) {
    assert.ok(html.includes(`id="${selector.slice(1)}"`) ||
      html.includes(`class="${selector.slice(1)}"`), selector);
    nodes.set(selector, element());
  }
  return nodes.get(selector);
}
const buttons = [...html.matchAll(/data-chapter="(\d+)"/g)].map(([, chapter]) =>
  ({ ...element(), dataset: { chapter } }));
const context = vm.createContext({
  document: { querySelector, querySelectorAll: () => buttons, createElement: element },
  localStorage: { getItem: () => null },
  window: { matchMedia: () => ({ matches: true }) },
});
vm.runInContext(read("script.js"), context);
const { chapters, centralQuestions, storageKey, computeRecommendation } = vm.runInContext(
  "({ chapters, centralQuestions, storageKey, computeRecommendation })", context,
);

test("every topic has six Scripture references and renders its own answers", () => {
  assert.equal(centralQuestions.length, 6);
  assert.equal(buttons.length, chapters.length);
  assert.equal(new Set(chapters.map((_, i) => storageKey(i))).size, chapters.length);
  for (const { question } of centralQuestions) assert.ok(read("README.md").includes(question));
  chapters.forEach((chapter, i) => {
    buttons[i].click();
    assert.equal(querySelector("#chapter-title").textContent, chapter.title);
    assert.ok(chapter.didactic.length);
    if (!/^Chapter /.test(chapter.kicker)) return;
    assert.equal(chapter.kicker, `Chapter ${i}`);
    const pairs = querySelector("#study-pairs").children;
    assert.equal(pairs.length, 12);
    centralQuestions.forEach(({ key, question }, n) => {
      assert.equal(pairs[n * 2].textContent, question);
      assert.equal(pairs[n * 2 + 1].textContent, chapter.answers[key]);
      assert.match(chapter.answers[key], /\d+:\d+/);
    });
  });
});

test("the appendix follows each question across all numbered chapters", () => {
  const picker = querySelector("#question-picker");
  buttons.at(-1).click();
  assert.equal(querySelector("#comparison").hidden, false);
  const topics = chapters.filter((chapter) => chapter.answers);
  for (const { key } of centralQuestions) {
    picker.value = key;
    picker.change();
    const pairs = querySelector("#comparison-pairs").children;
    assert.equal(pairs.length, 2 * topics.length);
    topics.forEach((topic, i) => assert.equal(pairs[2 * i + 1].textContent, topic.answers[key]));
  }
  buttons[1].click();
  assert.equal(querySelector("#comparison").hidden, true);
});

test("only six clear affirmations can receive a practice", () => {
  for (let i = 0; i < 4 ** 6; i++) {
    const answers = Array.from({ length: 6 }, (_, j) => (i >> (2 * j)) & 3);
    const { state } = computeRecommendation(answers);
    assert.equal(state === "receive", answers.every((answer) => answer === 2));
    if ([0, 1, 3].some((j) => answers[j] === 0)) assert.equal(state, "reject");
    else if (answers.includes(3)) assert.equal(state, "uncertain");
  }
  assert.equal(computeRecommendation([1, 1, 2, 2, 2, 2]).state, "pause");
  assert.equal(computeRecommendation([2, 2, 2, 0, 2, 2]).state, "reject");
  assert.equal(computeRecommendation([2, 2, 2, 2, 2, 1]).state, "revise");
  assert.equal(computeRecommendation([2, 2, 2, 2, null, 2]).state, "incomplete");
});

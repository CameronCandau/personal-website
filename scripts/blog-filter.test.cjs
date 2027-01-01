const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { runInNewContext } = require("node:vm");
const { join } = require("node:path");

test("filters by tag, reports the visible count, and restores all posts", () => {
  const posts = ["/tags/bash/ /tags/til/", "/tags/http/ /tags/til/", ""]
    .map(tags => ({ dataset: { tags } }));
  let change;
  let revealed = false;
  const select = { value: "", addEventListener: (_, handler) => { change = handler; } };
  const count = {};
  const elements = {
    "blog-filter": { classList: { remove: () => { revealed = true; } } },
    "blog-tag": select,
    "blog-count": count,
  };
  runInNewContext(readFileSync(join(__dirname, "../assets/js/blog-filter.js"), "utf8"), {
    document: { getElementById: id => elements[id], querySelectorAll: () => posts },
  });
  assert.equal(revealed, true);
  assert.equal(count.textContent, "3 posts");
  select.value = "/tags/bash/";
  change();
  assert.deepEqual(posts.map(post => post.hidden), [false, true, true]);
  assert.equal(count.textContent, "1 post");
  select.value = "/tags/til/";
  change();
  assert.deepEqual(posts.map(post => post.hidden), [false, false, true]);
  select.value = "";
  change();
  assert.deepEqual(posts.map(post => post.hidden), [false, false, false]);
  assert.equal(count.textContent, "3 posts");
});

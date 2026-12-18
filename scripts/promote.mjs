import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { appendFileSync } from "node:fs";
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const {
  GITHUB_REF_NAME: ref,
  GITHUB_SHA: sha,
  GITHUB_OUTPUT: out,
} = process.env;
const [, mode, kind, id] =
  ref.match(
    /^publish\/(site)\/(daily|article)\/([a-z0-9-]+)\/[a-f0-9-]+$/,
  ) || [];
assert(id);
const daily = kind === "daily";
if (daily) assert(/^\d{4}-\d\d-\d\d$/.test(id));
const required = daily
  ? ["zh", "en"].flatMap((l) => [
      "src/content/daily/" + id + "." + l + ".md",
      "public/covers/" + id + "-" + l + ".webp",
    ])
  : [
      "src/content/articles/" + id + ".md",
      "public/article-covers/" + id + ".webp",
    ];
git("merge-base", "--is-ancestor", sha + "^", "HEAD");
const changes = git("diff", "--no-renames", "--name-only", "-z", sha + "^", sha)
  .split("\0")
  .filter(Boolean);
const figures = new Set();
if (daily && changes.length) {
  const pages = [0, 2].map(i => git("show", sha + ":" + required[i]));
  for (const f of changes) {
    if (!new RegExp("^public/covers/" + id + "-fig-[1-9][0-9]*[.]webp$").test(f)) continue;
    assert(pages.every(page => page.includes("](" + f.slice(6) + ")")), f);
    figures.add(f);
  }
}
for (const f of changes) {
  assert(
    required.includes(f) || figures.has(f) ||
      (!daily &&
        new RegExp(
          "^public/article-images/" + id + "/[a-zA-Z0-9_-]+[.]webp$",
        ).test(f)),
    f,
  );
  assert(!git("ls-tree", sha + "^", "--", f));
  assert(git("ls-tree", sha, "--", f).startsWith("100644 blob "));
}
if (changes.length) assert(required.every((f) => changes.includes(f)));
const exists = required.filter((f) => git("ls-tree", "HEAD", "--", f));
if (exists.length) {
  assert.equal(exists.length, required.length);
  for (const f of changes)
    assert.equal(git("ls-tree", "HEAD", "--", f), git("ls-tree", sha, "--", f));
} else {
  assert(changes.length);
  for (const f of figures) assert(!git("ls-tree", "HEAD", "--", f));
  git("restore", "--source=" + sha, "--staged", "--worktree", "--", ...changes);
  git("diff", "--cached", "--check");
  git(
    "-c",
    "user.name=github-actions[bot]",
    "-c",
    "user.email=41898282+github-actions[bot]@users.noreply.github.com",
    "commit",
    "-m",
    "Publish " + id,
  );
}
appendFileSync(out, "kind=" + kind + "\nid=" + id + "\nmode=" + mode + "\n");

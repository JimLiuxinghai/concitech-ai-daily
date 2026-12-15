import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parse } from "parse5";
import matter from "gray-matter";
import { setTimeout as sleep } from "node:timers/promises";
const [op, kind, id] = process.argv.slice(2);
assert(/^[a-z0-9-]+$/.test(id));
const daily = kind === "daily",
  base = "https://ai.concitech.org";
function nodes(n) {
  return [n, ...(n.childNodes || []).flatMap(nodes)];
}
function text(n) {
  return nodes(n)
    .map((x) => x.value || "")
    .join("")
    .replace(/\s/g, "");
}
function attr(n, key) {
  return n.attrs?.find((x) => x.name === key)?.value;
}
function prose(s) {
  const p = nodes(parse(s)).find((n) => attr(n, "class") === "prose");
  assert(p);
  return p;
}
function page(lang) {
  const path = daily
    ? (lang === "en" ? "/en" : "") + "/daily/" + id + "/"
    : "/articles/" + id + "/";
  const { data } = matter(
    readFileSync(
      "src/content/" +
        (daily ? "daily/" + id + "." + lang : "articles/" + id) +
        ".md",
      "utf8",
    ),
  );
  const body = prose(readFileSync("dist" + path + "index.html", "utf8"));
  const images = nodes(body).filter((n) => n.tagName === "img");
  for (const img of [data.cover, ...images.map((n) => attr(n, "src"))]) {
    assert(
      /^\/(covers|article-covers|article-images)\/[\w/-]+\.webp$/.test(img),
      img,
    );
    readFileSync("public" + img);
  }
  return { data, body, images, url: base + path };
}
const pages = (daily ? ["zh", "en"] : ["zh"]).map(page);
if (op === "live") {
  for (let attempt = 0; ; attempt++) {
    try {
      for (const p of pages) {
        const res = await fetch(p.url, { signal: AbortSignal.timeout(15000) });
        assert(res.ok);
        const html = await res.text();
        assert(
          text(parse(html)).includes(p.data.title.replace(/\s/g, "")) &&
            text(prose(html)) === text(p.body) &&
            html.includes(p.data.cover),
        );
        for (const path of [
          p.data.cover,
          ...p.images.map((n) => attr(n, "src")),
        ]) {
          const r = await fetch(base + path, {
            signal: AbortSignal.timeout(15000),
          });
          assert(r.ok && r.headers.get("content-type")?.startsWith("image/"));
          await r.body.cancel();
        }
        console.log(p.url);
      }
      break;
    } catch {
      if (attempt >= 17)
        throw Error("Live content or image verification pending");
      await sleep(10000);
    }
  }
} else {
  assert.equal(op, "check");
  console.log("Local pages and assets verified");
}

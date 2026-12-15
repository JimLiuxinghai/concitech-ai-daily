import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parse, parseFragment, serialize } from "parse5";
import sharp from "sharp";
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
const { body, data, images, url } = pages[0];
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
} else if (op === "wechat") {
  const { WECHAT_APP_ID: appid, WECHAT_APP_SECRET: secret } = process.env;
  assert(
    appid && secret,
    "Configure WeChat environment secrets and fixed outbound IP",
  );
  let token;
  async function api(path, payload) {
    const form = payload instanceof FormData;
    let r;
    try {
      const response = await fetch(
        "https://api.weixin.qq.com/cgi-bin/" +
          path +
          (token
            ? (path.includes("?") ? "&" : "?") +
              "access_token=" +
              encodeURIComponent(token)
            : ""),
        {
          method: "POST",
          body: form ? payload : JSON.stringify(payload),
          headers: form ? {} : { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(45000),
        },
      );
      assert(response.ok);
      r = await response.json();
    } catch {
      throw Error("WeChat response uncertain: " + path);
    }
    if (r.errcode)
      throw Error("WeChat " + path + " error " + Number(r.errcode));
    return r;
  }
  token = (
    await api("stable_token", {
      grant_type: "client_credential",
      appid,
      secret,
    })
  ).access_token;
  assert(token);
  async function lookup() {
    let matches = [];
    for (let offset = 0; ; ) {
      const r = await api("draft/batchget", {
        offset,
        count: 20,
        no_content: 0,
      });
      assert(Array.isArray(r.item) && Number.isInteger(r.total_count));
      for (const d of r.item)
        if (
          d.content.news_item.some(
            (n) => n.title === data.title || n.content_source_url === url,
          )
        )
          matches.push(d.media_id);
      offset += r.item.length;
      if (offset >= r.total_count) break;
      assert(r.item.length);
    }
    assert(matches.length <= 1, "Multiple matching drafts");
    return matches[0];
  }
  async function upload(path, cover) {
    const f = new FormData();
    const jpeg = await sharp("public" + path)
      .jpeg({ quality: 88 })
      .toBuffer();
    f.append("media", new Blob([jpeg], { type: "image/jpeg" }), "image.jpg");
    const r = await api(
      cover ? "material/add_material?type=image" : "media/uploadimg",
      f,
    );
    const value = cover ? r.media_id : r.url;
    assert(value);
    return value;
  }
  const same = (n) =>
    n.title === data.title &&
    n.thumb_media_id &&
    text(parseFragment(n.content)) === text(body) &&
    nodes(parseFragment(n.content)).filter((x) => x.tagName === "img")
      .length === images.length;
  const get = async (media_id) =>
    (await api("draft/get", { media_id })).news_item;
  let media_id = await lookup();
  if (media_id) {
    const items = await get(media_id);
    assert(
      items.length === 1 && same(items[0]),
      "Existing draft differs; review before replacing",
    );
  } else {
    for (const n of nodes(body)) {
      if (!n.attrs) continue;
      assert(
        !["script", "iframe", "object", "style", "form"].includes(n.tagName),
      );
      if (n.tagName === "img") {
        n.attrs = [
          { name: "src", value: await upload(attr(n, "src"), false) },
          { name: "style", value: "width:100%;" },
        ];
        continue;
      }
      const href = attr(n, "href");
      n.attrs =
        href && /^https?:\/\//.test(href)
          ? [{ name: "href", value: href }]
          : [];
      const style = {
        p: "line-height:1.85;margin:16px 0;font-size:16px;",
        h2: "margin:30px 0 14px;font-size:20px;color:#135d63;",
        blockquote: "border-left:3px solid #135d63;padding-left:12px;",
        pre: "white-space:pre-wrap;",
      }[n.tagName];
      if (style) n.attrs.push({ name: "style", value: style });
    }
    const thumb_media_id = await upload(data.cover, true);
    const article = {
      title: data.title,
      author: Array.from(data.author || "JimLiu")
        .slice(0, 8)
        .join(""),
      digest: Array.from(data.description || "")
        .slice(0, 100)
        .join(""),
      content: serialize(body),
      content_source_url: url,
      thumb_media_id,
    };
    assert(!(await lookup()), "Draft appeared during preparation");
    try {
      media_id = (await api("draft/add", { articles: [article] })).media_id;
    } catch (e) {
      media_id = await lookup();
      if (!media_id) throw e;
    }
    assert(media_id);
    const [saved] = await get(media_id);
    assert(
      same(saved) && saved.thumb_media_id === thumb_media_id,
      "Check draft before retry",
    );
  }
  console.log("Draft verified. No broadcast.");
} else {
  assert.equal(op, "check");
  console.log("Local pages and assets verified");
}

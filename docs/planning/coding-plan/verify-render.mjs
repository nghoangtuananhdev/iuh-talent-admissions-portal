// Render smoke check only. This does not replace browser UAT or responsive/focus checks.
import assert from "node:assert/strict";
import { createServer } from "vite";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../../../", import.meta.url));
const server = await createServer({
  root,
  server: { middlewareMode: true },
  appType: "custom",
});
try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  const html = renderToString(createElement(App));
  assert.ok(
    html.includes("Cổng xét tuyển"),
    "Trang chủ công khai phải render được",
  );
  assert.ok(
    html.includes("Bảng điều khiển demo"),
    "Phải có nút mở bảng điều khiển demo",
  );
  assert.ok(
    !html.includes("DXT-2026-06") && !html.includes("DXT-2026-07"),
    "Trang công khai không được lộ mã đợt xét tuyển",
  );
  console.log(
    "Render smoke: ĐẠT (trang chủ render; nút Demo hiện; không lộ mã ĐXT).",
  );
  console.log(
    "Chưa kiểm browser interaction, IndexedDB, responsive hoặc focus.",
  );
} finally {
  await server.close();
}

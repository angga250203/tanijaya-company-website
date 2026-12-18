// Compile for a specified origin without changing local settings or publishing.
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const value = process.argv[2] || process.env.NEXT_PUBLIC_SITE_URL;
if (!value) {
  console.error("Masukkan domain sebagai URL HTTPS, misalnya npm run build:public -- https://contoh.id");
  process.exit(1);
}
const url = new URL(value);
if (
  !["https:", "http:"].includes(url.protocol) ||
  url.pathname !== "/" ||
  url.search ||
  url.hash ||
  url.username ||
  url.password ||
  ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)
) {
  throw new Error("Gunakan alamat utama domain publik tanpa jalur atau parameter.");
}
for (const args of [
  [require.resolve("next/dist/bin/next"), "build", "--webpack"],
  ["tools/audit-seo.mjs", url.origin],
]) {
  const result = spawnSync(process.execPath, args, {
    stdio: "inherit",
    env: { ...process.env, NEXT_PUBLIC_SITE_URL: url.origin },
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

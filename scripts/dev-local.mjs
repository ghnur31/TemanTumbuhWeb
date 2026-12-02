// Jalankan Next dev dengan proxy /bff diarahkan ke BE lokal (lihat local-backend/README.md).
// Env yang sudah diset di proses tidak ditimpa oleh .env.local, jadi ini selalu menang.
import { spawn } from "node:child_process";

const target = process.env.API_PROXY_TARGET_LOCAL ?? "http://localhost:4000";
console.log(`[dev:local] /bff -> ${target}`);

// Satu string perintah (bukan array args) — shell dibutuhkan agar `npx` jalan di Windows.
const command = ["npx next dev", ...process.argv.slice(2)].join(" ");

const child = spawn(command, {
  stdio: "inherit",
  shell: true,
  env: { ...process.env, API_PROXY_TARGET: target },
});
child.on("exit", (code) => process.exit(code ?? 0));

import { spawn } from "node:child_process";

const isWindows = process.platform === "win32";
const nextCmd = isWindows ? "npx.cmd" : "npx";
const nodeCmd = process.execPath;

const mailServer = spawn(nodeCmd, ["scripts/dev-mail-server.mjs"], {
  stdio: "inherit",
});

const nextDev = spawn(nextCmd, ["next", "dev"], {
  stdio: "inherit",
  shell: isWindows,
});

function shutdown(code = 0) {
  if (!mailServer.killed) mailServer.kill();
  if (!nextDev.killed) nextDev.kill();
  process.exit(code);
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));

nextDev.on("exit", (code) => shutdown(code ?? 0));
mailServer.on("exit", (code) => {
  if (code && code !== 0) {
    console.error(`[dev] Local mail server exited with code ${code}`);
  }
});

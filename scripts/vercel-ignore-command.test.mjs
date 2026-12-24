import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import test from "node:test";

const { ignoreCommand } = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));

// Vercel skips the build when the command exits 0 and builds when it exits 1.
function exitCode(projectId) {
  const env = { PATH: process.env.PATH };
  if (projectId !== undefined) env.VERCEL_PROJECT_ID = projectId;
  return spawnSync("sh", ["-c", ignoreCommand], { env }).status;
}

test("Vercel builds the live project and skips only the duplicate one", () => {
  assert.equal(exitCode("prj_Bg0Qa6JprNDyIMTElhwtLkyPgUTy"), 1, "the project behind www.woodinvillesportsclub.com must build");
  assert.equal(exitCode("prj_PQ7YsTEOoaCkVjqxu7tkbBwHcU8B"), 0, "the duplicate project must be skipped");
});

test("Vercel builds when the project is unknown", () => {
  assert.equal(exitCode(undefined), 1);
  assert.equal(exitCode(""), 1);
  assert.equal(exitCode("prj_other"), 1);
});

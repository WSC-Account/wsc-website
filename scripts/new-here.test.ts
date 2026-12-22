import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import {
  classSessionText,
  firstStep,
  players,
  smallBucketPrice,
  sports,
  walkInOpenPlay,
} from "../client/src/lib/first-steps";

const read = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("every newcomer choice has a first step, facts and a real image", () => {
  for (const player of players)
    for (const sport of sports) {
      const step = firstStep(player.id, sport.id, "2026-12-22");
      assert.ok(step.title && step.intro && step.facts.length >= 3);
      assert.ok(step.facts.some(fact => fact.label === "Bring"));
      assert.ok(
        existsSync(new URL(`../client/public${step.image.src}`, import.meta.url))
      );
    }
});

test("class sessions follow the club calendar and never present camps as classes", () => {
  assert.equal(
    classSessionText("2026-12-22"),
    "Winter 1 starts January 4, 2027. Registration is open."
  );
  assert.equal(
    classSessionText("2027-01-05"),
    "Winter 1 classes run through February 7, 2027. Winter 2 starts February 8, 2027."
  );
  assert.equal(
    classSessionText("2027-09-01"),
    "Check CourtReserve for the next session."
  );
});

test("golf times and prices disappear once the published session ends", () => {
  const text = (day: string) =>
    JSON.stringify(firstStep("child", "golf", day).facts);
  assert.match(text("2027-02-06"), /\$40 \+ tax for one class/);
  assert.doesNotMatch(text("2027-02-07"), /\$40|\$225|Winter 1/);
});

test("range and open play prices match their own pages", () => {
  assert.ok(
    read("client/src/pages/DrivingRange.tsx").includes(
      `name: "Small", detail: "~45 balls", price: "${smallBucketPrice}"`
    )
  );
  const nonMember = read("client/src/pages/Pickleball.tsx")
    .split("Non-Member Pricing")[1]
    .split("walk-in only")[0];
  assert.ok(nonMember.includes(`${walkInOpenPlay.weekday} + tax`));
  assert.ok(nonMember.includes(`${walkInOpenPlay.weekend} + tax`));
});

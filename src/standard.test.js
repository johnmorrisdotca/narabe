// The family's must-have list for a package (spx-stats docs/package-work.md; kazoku-ui docs/package-standard.md), as a test that fails when an item is missing.
// scripts/check-standard.mjs is kazoku-ui's templates/check-standard.mjs, copied unchanged and held to one recorded hash.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { STANDARD_VERSION, standardProblems } from "../scripts/check-standard.mjs";

const RECORDED = { version: "2026-12-23", sha256: "36c90330c484c04fa4d332658c21e90c9310f9397bc4fa823e325de34eab97ec" };

describe("the family's must-have list", () => {
  it("is kazoku-ui's check, byte for byte", () => {
    expect(STANDARD_VERSION).toBe(RECORDED.version);
    const text = readFileSync("scripts/check-standard.mjs", "utf8").replace(/\r\n/g, "\n");
    expect(createHash("sha256").update(text).digest("hex")).toBe(RECORDED.sha256);
  });

  it("has every item of the list for this package", () => {
    expect(standardProblems(".")).toEqual([]);
  });
});

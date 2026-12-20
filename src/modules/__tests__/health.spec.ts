import assert from "node:assert/strict";
import { describe, it } from "node:test";
import app from "../../app";
import { normalizeTo24Hour } from "../../utils/normalizeTime";
import { calculatePagination } from "../../utils/calculatePagination";

describe("Health API", () => {
  it("should have express app defined", () => {
    assert.ok(app);
  });

  it("should normalize 12h and 24h time strings to HH:mm", () => {
    assert.equal(normalizeTo24Hour("9:30 AM"), "09:30");
    assert.equal(normalizeTo24Hour("2:15 PM"), "14:15");
    assert.equal(normalizeTo24Hour("16:45"), "16:45");
  });

  it("should calculate pagination defaults and bounds", () => {
    assert.deepEqual(calculatePagination({}), { page: 1, limit: 10, skip: 0 });
    assert.deepEqual(calculatePagination({ page: "2", limit: "20" }), {
      page: 2,
      limit: 20,
      skip: 20,
    });
  });
});

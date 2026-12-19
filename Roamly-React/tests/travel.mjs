import { test } from "node:test";
import assert from "node:assert/strict";
import { quote, date, hotels } from "../travel.ts";
import { existsSync } from "node:fs";
const s = { city: "Bali", start: date(1), end: date(4), guests: 3 };
test("occupancy, nights and fees", () =>
  assert.deepEqual(quote(0, s, false), {
    rooms: 2,
    nights: 3,
    base: 171000,
    tax: 17100,
    total: 188100,
  }));
test("suite capacity", () => assert.equal(quote(0, s, true).rooms, 1));
test("invalid dates", () => {
  for (const end of [date(), date(1), date(32), ""])
    assert.throws(() => quote(0, { ...s, end }, false));
});
test("images", () =>
  hotels.forEach((h) =>
    assert.ok(existsSync("public/images/" + h.pic + ".jpg")),
  ));

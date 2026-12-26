import assert from "node:assert/strict";
import test from "node:test";
import { calculateRigEstimate } from "../src/lib/estimator.ts";

const SAMPLE_ADDONS = [
  {
    id: "truss-sharpy",
    label: { en: "LED Truss", hi: "ट्रस" },
    detail: { en: "Truss", hi: "ट्रस" },
    priceDelta: 4500,
    defaultFor: ["shadi"],
  },
  {
    id: "silent-dg",
    label: { en: "Silent DG", hi: "जनरेटर" },
    detail: { en: "DG", hi: "जनरेटर" },
    priceDelta: 3000,
    defaultFor: ["shadi", "jagran"],
  },
];

test("calculateRigEstimate scales speaker wattage and crew size with crowd count", () => {
  const small = calculateRigEstimate(
    { eventMode: "satsang", guests: 150, addonIds: [] },
    SAMPLE_ADDONS
  );
  const large = calculateRigEstimate(
    { eventMode: "shadi", guests: 1200, addonIds: ["truss-sharpy", "silent-dg"] },
    SAMPLE_ADDONS
  );

  assert.equal(small.watts, 6000);
  assert.equal(small.crewSize, 2);
  assert.equal(large.watts, 22000);
  assert.equal(large.crewSize, 5);
  assert.ok(large.minPrice > small.minPrice);
  assert.ok(large.maxPrice > large.minPrice);
});

test("calculateRigEstimate switches speaker config for baraat mobile pickup", () => {
  const baraat = calculateRigEstimate(
    { eventMode: "baraat", guests: 300, addonIds: [] },
    SAMPLE_ADDONS
  );
  assert.match(baraat.speakerConfig.en, /Baraat DJ Pickup/i);
  assert.equal(baraat.eqProfile.length, 10);
});

import assert from "node:assert/strict";
import test from "node:test";
import { calculateRigEstimate } from "../src/lib/estimator.ts";

const ALL_ADDONS = [
  {
    id: "truss-sharpy",
    label: { en: "Overhead Truss & Sharpy Lights", hi: "ट्रस व शार्पी" },
    detail: { en: "Truss", hi: "ट्रस" },
    priceDelta: 4500,
    defaultFor: ["shadi"],
  },
  {
    id: "live-singer-pack",
    label: { en: "Live Singer Mics", hi: "गायक माइक" },
    detail: { en: "Mics", hi: "माइक" },
    priceDelta: 3500,
    defaultFor: ["jagran", "satsang"],
  },
  {
    id: "silent-dg",
    label: { en: "Silent Generator", hi: "जनरेटर" },
    detail: { en: "DG", hi: "जनरेटर" },
    priceDelta: 3000,
    defaultFor: ["shadi", "jagran"],
  },
  {
    id: "cold-pyro-fog",
    label: { en: "Cold Pyro", hi: "कोल्ड पायरो" },
    detail: { en: "Pyro", hi: "पायरो" },
    priceDelta: 4000,
    defaultFor: [],
  },
  {
    id: "baraat-combo",
    label: { en: "Baraat Pickup Combo", hi: "बारात पिकअप" },
    detail: { en: "Pickup", hi: "पिकअप" },
    priceDelta: 7500,
    defaultFor: [],
  },
];

test("calculateRigEstimate clamps extreme guest counts safely to [100, 1500]", () => {
  const belowMin = calculateRigEstimate(
    { eventMode: "shadi", guests: -50, addonIds: [] },
    ALL_ADDONS
  );
  const aboveMax = calculateRigEstimate(
    { eventMode: "shadi", guests: 9999, addonIds: [] },
    ALL_ADDONS
  );

  assert.equal(belowMin.watts, 6000);
  assert.equal(belowMin.crewSize, 2);
  assert.match(belowMin.packing.coverageSummary.en, /100/);

  assert.equal(aboveMax.watts, 22000);
  assert.equal(aboveMax.crewSize, 5);
  assert.match(aboveMax.packing.coverageSummary.en, /1,500/);
});

test("calculateRigEstimate builds devotional mic & monitor packing specs for Jagran & Satsang", () => {
  const jagran = calculateRigEstimate(
    { eventMode: "jagran", guests: 550, addonIds: ["live-singer-pack", "silent-dg"] },
    ALL_ADDONS
  );
  const satsang = calculateRigEstimate(
    { eventMode: "satsang", guests: 1000, addonIds: [] },
    ALL_ADDONS
  );

  assert.match(jagran.packing.micsKit.en, /Harmonium\/Dholak/i);
  assert.match(jagran.packing.micsKit.hi, /ढोलक\/हारमोनियम/);
  assert.match(jagran.packing.powerSummary.en, /Silent Generator/i);

  assert.match(satsang.speakerConfig.en, /Distributed Pandal PA/i);
  assert.match(satsang.packing.micsKit.en, /Podium & Collar Mic/i);
  assert.match(satsang.packing.micsKit.hi, /कथावाचक/);
});

test("calculateRigEstimate ignores unknown addon IDs and updates lighting/vehicle notes accurately", () => {
  const shadiWithCombo = calculateRigEstimate(
    {
      eventMode: "shadi",
      guests: 600,
      addonIds: ["truss-sharpy", "cold-pyro-fog", "baraat-combo", "non-existent"],
    },
    ALL_ADDONS
  );
  const baseline = calculateRigEstimate(
    {
      eventMode: "shadi",
      guests: 600,
      addonIds: ["truss-sharpy", "cold-pyro-fog", "baraat-combo"],
    },
    ALL_ADDONS
  );

  assert.equal(shadiWithCombo.minPrice, baseline.minPrice);
  assert.match(shadiWithCombo.packing.lightingSummary.en, /Sharpy/i);
  assert.match(shadiWithCombo.packing.lightingSummary.en, /Cold Pyro/i);
  assert.match(shadiWithCombo.packing.vehicleNote.en, /Separate Baraat DJ Pickup/i);
  assert.match(shadiWithCombo.packing.vehicleNote.hi, /बारात डीजे पिकअप/);
});

test("calculateRigEstimate ignores redundant baraat-combo add-on when eventMode is baraat", () => {
  const plainBaraat = calculateRigEstimate(
    { eventMode: "baraat", guests: 600, addonIds: [] },
    ALL_ADDONS
  );
  const redundantComboBaraat = calculateRigEstimate(
    { eventMode: "baraat", guests: 600, addonIds: ["baraat-combo"] },
    ALL_ADDONS
  );

  assert.equal(redundantComboBaraat.minPrice, plainBaraat.minPrice);
  assert.equal(redundantComboBaraat.maxPrice, plainBaraat.maxPrice);
});

test("calculateRigEstimate venue tier boundaries match 250 and 900 cutoffs", () => {
  const courtyard = calculateRigEstimate(
    { eventMode: "shadi", guests: 250, addonIds: [] },
    ALL_ADDONS
  );
  const garden = calculateRigEstimate(
    { eventMode: "shadi", guests: 600, addonIds: [] },
    ALL_ADDONS
  );
  const gardenTop = calculateRigEstimate(
    { eventMode: "shadi", guests: 900, addonIds: [] },
    ALL_ADDONS
  );
  const grandGround = calculateRigEstimate(
    { eventMode: "shadi", guests: 1000, addonIds: [] },
    ALL_ADDONS
  );

  assert.match(courtyard.packing.coverageSummary.en, /Home Courtyard/i);
  assert.equal(garden.crewSize, 4);
  assert.equal(gardenTop.crewSize, 4);
  assert.equal(grandGround.crewSize, 5);
  assert.match(grandGround.packing.coverageSummary.en, /Large Open Ground/i);
});

import { describe, expect, it } from "vitest";

import {
  createEmptyAdaptationProfile,
  createEmptyReadiness,
  createRhffExport,
  parseRhffIndicatorsCsv,
  rhffDomains,
  rhffIndicators,
  summarizeDomainEvidence,
  validateRhffExport,
  type RhffObservation,
} from "@/lib/rhff-measurement";

describe("RHFF measurement catalogue", () => {
  it("loads all 64 candidate indicators across the eight domains", () => {
    expect(rhffIndicators).toHaveLength(64);
    expect(rhffDomains).toHaveLength(8);

    for (const domain of rhffDomains) {
      expect(rhffIndicators.filter((indicator) => indicator.domainId === domain.id)).toHaveLength(8);
    }
  });

  it("preserves commas and escaped quotes in CSV fields", () => {
    const parsed = parseRhffIndicatorsCsv(
      'indicator_id,domain_id,domain_name,indicator_name,construct,indicator_type,operational_definition,unit_of_measure,reference_period,preferred_method,direction_of_improvement,privacy_risk,validation_status,interpretation_notes\n' +
      'TEST-001,D1,Infrastructure,Example,"A quoted, specific construct",outcome,"He said ""safe and reliable""",days,7 days,survey,higher,low,candidate_unvalidated,"Use, review and adapt."',
    );

    expect(parsed[0]?.construct).toBe("A quoted, specific construct");
    expect(parsed[0]?.definition).toBe('He said "safe and reliable"');
    expect(parsed[0]?.interpretationNotes).toBe("Use, review and adapt.");
  });
});

describe("RHFF evidence summary", () => {
  const observations: RhffObservation[] = [
    {
      id: "a",
      indicatorId: "RHFF-D1-001",
      waveId: "baseline",
      signal: "supportive",
      value: "Available on most days",
      source: "lived-experience",
      sourceReference: "",
      interpretation: "",
      recordedOn: "2026-12-21",
    },
    {
      id: "b",
      indicatorId: "RHFF-D1-004",
      waveId: "baseline",
      signal: "constraint",
      value: "Frequent outages",
      source: "lived-experience",
      sourceReference: "",
      interpretation: "",
      recordedOn: "2026-12-21",
    },
    {
      id: "c",
      indicatorId: "RHFF-D1-001",
      waveId: "follow-up",
      signal: "mixed",
      value: "Variable by season",
      source: "lived-experience",
      sourceReference: "",
      interpretation: "",
      recordedOn: "2027-01-21",
    },
  ];

  it("summarizes the selected wave only and never creates a score", () => {
    const summary = summarizeDomainEvidence("D1", observations, "baseline");

    expect(summary).toEqual({
      recorded: 2,
      supportive: 1,
      mixed: 0,
      constraints: 1,
      unknown: 0,
    });
    expect(summary).not.toHaveProperty("score");
  });
});

describe("RHFF export boundary", () => {
  it("creates an explicit, versioned export and validates a well-formed file", () => {
    const file = createRhffExport({
      adaptation: createEmptyAdaptationProfile(),
      readiness: createEmptyReadiness(),
      selectedIndicatorIds: ["RHFF-D1-001"],
      waves: [{ id: "baseline", label: "Baseline", date: "2026-12-21" }],
      observations: [],
    }, "2026-12-21T00:00:00.000Z");

    expect(file.schemaVersion).toBe("rhff-measurement-export/1");
    expect(validateRhffExport(file)).toBe(true);
  });

  it("rejects exports with unknown indicator IDs or orphaned observations", () => {
    const file = {
      schemaVersion: "rhff-measurement-export/1",
      frameworkVersion: "0.1",
      exportedAt: "2026-12-21T00:00:00.000Z",
      adaptation: createEmptyAdaptationProfile(),
      readiness: createEmptyReadiness(),
      selectedIndicatorIds: ["UNKNOWN-001"],
      waves: [{ id: "baseline", label: "Baseline", date: "" }],
      observations: [],
    };

    expect(validateRhffExport(file)).toBe(false);
  });
});

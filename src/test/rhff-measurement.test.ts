import { describe, expect, it } from "vitest";

import {
  createEmptyAdaptationProfile,
  createEmptyReadiness,
  createRhffExport,
  parseRhffIndicatorsCsv,
  rhffIndicatorGroups,
  rhffIndicators,
  rhffMeasurementDomains,
  summarizeDomainEvidence,
  validateRhffExport,
  type RhffObservation,
} from "@/lib/rhff-measurement";

describe("RHFF v0.2 measurement catalogue", () => {
  it("loads the six measurement domains and the contextual/process layers", () => {
    expect(rhffIndicators).toHaveLength(64);
    expect(rhffMeasurementDomains).toHaveLength(6);
    expect(rhffIndicatorGroups.map((group) => group.id)).toEqual(["M1", "M2", "M3", "M4", "M5", "M6", "X", "Q"]);

    const roleCounts = rhffIndicators.reduce<Record<string, number>>((counts, indicator) => {
      counts[indicator.role] = (counts[indicator.role] ?? 0) + 1;
      return counts;
    }, {});
    expect(roleCounts.household_condition_candidate).toBe(51);
    expect(roleCounts.cross_domain_context).toBe(5);
    expect(roleCounts.measurement_process).toBe(8);
  });

  it("preserves the eight-domain research crosswalk", () => {
    for (const domainId of ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8"]) {
      expect(rhffIndicators.filter((indicator) => indicator.researchDomainId === domainId)).toHaveLength(8);
    }
  });

  it("preserves commas and escaped quotes in CSV fields", () => {
    const parsed = parseRhffIndicatorsCsv(
      "indicator_id,legacy_id,indicator_role,measurement_domain_id,measurement_domain,research_domain_id,research_domain_name,indicator_name,construct,indicator_type,primary_unit,operational_definition,unit_of_measure,reference_period,preferred_method,direction_of_improvement,disaggregation_priority,privacy_risk,validation_status,interpretation_notes,aggregation_status\n" +
      'TEST-001,LEGACY-001,household_condition_candidate,M1,Material,D1,Infrastructure,Example,"A quoted, specific construct",outcome,household,"He said ""safe and reliable""",days,7 days,survey,higher,site,low,candidate_unvalidated,"Use, review and adapt.",not_authorized',
    );
    expect(parsed[0]?.construct).toBe("A quoted, specific construct");
    expect(parsed[0]?.definition).toBe('He said "safe and reliable"');
    expect(parsed[0]?.interpretationNotes).toBe("Use, review and adapt.");
  });
});

describe("RHFF evidence summaries", () => {
  const observations: RhffObservation[] = [
    { id: "a", indicatorId: "RHFF-IND-001", waveId: "baseline", signal: "supportive", value: "Available on most days", source: "lived-experience", sourceReference: "", interpretation: "", recordedOn: "2026-12-21" },
    { id: "b", indicatorId: "RHFF-IND-002", waveId: "baseline", signal: "constraint", value: "Quality requires testing", source: "technical-observation", sourceReference: "", interpretation: "", recordedOn: "2026-12-21" },
    { id: "c", indicatorId: "RHFF-IND-001", waveId: "follow-up", signal: "mixed", value: "Variable by season", source: "lived-experience", sourceReference: "", interpretation: "", recordedOn: "2027-01-21" },
  ];

  it("summarizes a measurement domain and wave without creating a score", () => {
    const summary = summarizeDomainEvidence("M1", observations, "baseline");
    expect(summary).toEqual({ recorded: 2, supportive: 1, mixed: 0, constraints: 1, unknown: 0 });
    expect(summary).not.toHaveProperty("score");
  });

  it("keeps contextual and measurement-process indicators separate from household domains", () => {
    expect(rhffIndicators.some((item) => item.measurementDomainId === "X")).toBe(true);
    expect(rhffIndicators.some((item) => item.measurementDomainId === "Q")).toBe(true);
    expect(rhffIndicators.filter((item) => item.role === "household_condition_candidate").every((item) => item.measurementDomainId.startsWith("M"))).toBe(true);
  });
});

describe("RHFF v0.2 export boundary", () => {
  it("creates and validates a versioned working file", () => {
    const file = createRhffExport({
      adaptation: createEmptyAdaptationProfile(),
      readiness: createEmptyReadiness(),
      selectedIndicatorIds: ["RHFF-IND-001"],
      waves: [{ id: "baseline", label: "Baseline", date: "2026-12-21" }],
      observations: [],
    }, "2026-12-21T00:00:00.000Z");

    expect(file.schemaVersion).toBe("rhff-measurement-export/2");
    expect(file.frameworkVersion).toBe("0.2");
    expect(validateRhffExport(file)).toBe(true);
  });

  it("rejects unknown indicator IDs", () => {
    const file = {
      schemaVersion: "rhff-measurement-export/2",
      frameworkVersion: "0.2",
      exportedAt: "2026-12-21T00:00:00.000Z",
      adaptation: createEmptyAdaptationProfile(),
      readiness: createEmptyReadiness(),
      selectedIndicatorIds: ["UNKNOWN-001"],
      waves: [{ id: "baseline", label: "Baseline", date: "" }],
      observations: [],
    };
    expect(validateRhffExport(file)).toBe(false);
  });

  it("rejects observation records that reference an unknown measurement wave", () => {
    const file = createRhffExport({
      adaptation: createEmptyAdaptationProfile(),
      readiness: createEmptyReadiness(),
      selectedIndicatorIds: ["RHFF-IND-001"],
      waves: [{ id: "baseline", label: "Baseline", date: "" }],
      observations: [{
        id: "orphan",
        indicatorId: "RHFF-IND-001",
        waveId: "missing-wave",
        signal: "unknown",
        value: "Not yet known",
        source: "lived-experience",
        sourceReference: "",
        interpretation: "",
        recordedOn: "2026-12-21",
      }],
    });
    expect(validateRhffExport(file)).toBe(false);
  });
});

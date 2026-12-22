import { describe, expect, it } from "vitest";

import {
  buildDashboardEvidenceRecords,
  createSyntheticDashboardDataset,
  parseDashboardCsv,
  parsePipelineDashboardBundle,
  parseResponseDistribution,
} from "@/lib/rhff-dashboard";

describe("RHFF Measurement & Data Studio", () => {
  it("provides synthetic coverage across the six outcome domains and keeps X/Q separate", () => {
    const dataset = createSyntheticDashboardDataset();
    const records = buildDashboardEvidenceRecords(dataset);
    expect(records.some((record) => record.groupId === "M1")).toBe(true);
    expect(records.some((record) => record.groupId === "M2")).toBe(true);
    expect(records.some((record) => record.groupId === "M3")).toBe(true);
    expect(records.some((record) => record.groupId === "M4")).toBe(true);
    expect(records.some((record) => record.groupId === "M5")).toBe(true);
    expect(records.some((record) => record.groupId === "M6")).toBe(true);
    expect(records.some((record) => record.groupId === "X")).toBe(true);
    expect(records.some((record) => record.groupId === "Q")).toBe(true);
    expect(dataset.origin).toBe("synthetic-demo");
  });

  it("parses quoted CSV values and rejects inconsistent rows", () => {
    expect(parseDashboardCsv('name,note\n"Water, access","a ""quoted"" value"')).toEqual([
      { name: "Water, access", note: 'a "quoted" value' },
    ]);
    expect(() => parseDashboardCsv("name,note\nonly-one-field")).toThrow(/expected 2/);
  });

  it("imports pipeline summaries only when catalogue IDs and domains align", () => {
    const numericSummary = [
      "study_id,indicator_id,indicator_name,measurement_domain_id,indicator_role,site_code,unit_type,reference_period,observation_date,component_code,value_unit,n_observed_band,release_status,mean,median,minimum,maximum",
      'study-a,RHFF-IND-001,"Water service reliability",M1,household_condition_candidate,site-a,household,7-days,2026-12-18,primary,proportion,>=5,released,0.8,0.8,0.5,1.0',
    ].join("\n");

    const imported = parsePipelineDashboardBundle({ numericSummary });
    expect(imported.origin).toBe("pipeline-import");
    expect(imported.numericSummary).toHaveLength(1);
    expect(imported.numericSummary[0]?.mean).toBe("0.8");

    const invalidDomain = numericSummary.replace(",M1,", ",M6,");
    expect(() => parsePipelineDashboardBundle({ numericSummary: invalidDomain })).toThrow(/domain that does not match/);
  });

  it("keeps suppressed response distributions unavailable to the explorer", () => {
    expect(parseResponseDistribution("SUPPRESSED")).toEqual([]);
    expect(parseResponseDistribution("observed:20;refused:6")).toEqual([
      { status: "observed", count: 20 },
      { status: "refused", count: 6 },
    ]);
  });
});

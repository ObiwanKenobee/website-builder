import { describe, expect, it } from "vitest";

import {
  RHFF_INPUT_COLUMNS,
  createEmptyRhffDataEntry,
  createRhffCsvTemplate,
  getRhffDictionaryEntry,
  rhffDataDictionary,
  serializeRhffInputCsv,
  validateRhffDataEntries,
  type RhffDataEntry,
} from "@/lib/rhff-data-entry";

function validWaterRecord(): RhffDataEntry {
  return {
    ...createEmptyRhffDataEntry(),
    record_id: "REC-001",
    study_id: "STUDY-TEST",
    protocol_id: "PROT-TEST",
    instrument_id: "RHP-INS-007",
    instrument_version: "0.1",
    indicator_id: "RHFF-IND-001",
    component_code: "primary",
    value_unit: "proportion",
    site_code: "SITE-TEST",
    unit_type: "household",
    unit_code: "UNIT-001",
    observation_date: "2026-12-22",
    reference_period: "Previous 7 days",
    response_status: "observed",
    consent_status: "confirmed",
    authorization_status: "approved",
    source_type: "self_report",
    value_numeric: "0.8",
    value_category: "",
  };
}

describe("RHFF dictionary-driven data entry", () => {
  it("loads the pipeline dictionary with all indicator records", () => {
    expect(rhffDataDictionary.length).toBeGreaterThanOrEqual(64);
    expect(getRhffDictionaryEntry("RHFF-IND-001")?.instrumentId).toBe("RHP-INS-007");
    expect(getRhffDictionaryEntry("RHFF-QA-001")?.measurementDomainId).toBe("Q");
  });

  it("accepts a valid observation that matches the analysis pipeline contract", () => {
    expect(validateRhffDataEntries([validWaterRecord()])).toEqual([]);
    expect(serializeRhffInputCsv([validWaterRecord()]).split(/\r?\n/)[0]).toBe(RHFF_INPUT_COLUMNS.join(","));
  });

  it("requires a numeric or category value, but never both, for observed records", () => {
    const empty = validWaterRecord();
    empty.value_numeric = "";
    expect(validateRhffDataEntries([empty]).some((issue) => issue.code === "observed_value_count")).toBe(true);

    const both = validWaterRecord();
    both.value_category = "available";
    expect(validateRhffDataEntries([both]).some((issue) => issue.code === "observed_value_count")).toBe(true);
  });

  it("does not permit values for non-observed response states", () => {
    const row = validWaterRecord();
    row.response_status = "refused";
    row.value_numeric = "";
    expect(validateRhffDataEntries([row])).toEqual([]);

    row.value_numeric = "0";
    expect(validateRhffDataEntries([row]).some((issue) => issue.code === "missing_value_present")).toBe(true);
  });

  it("enforces split-component and instrument rules from the dictionary", () => {
    const row = validWaterRecord();
    row.indicator_id = "RHFF-IND-005";
    row.instrument_id = "RHP-INS-007";
    row.component_code = "primary";
    expect(validateRhffDataEntries([row]).some((issue) => issue.code === "split_component")).toBe(true);

    row.component_code = "roof_condition";
    row.instrument_id = "wrong";
    expect(validateRhffDataEntries([row]).some((issue) => issue.code === "instrument_mismatch")).toBe(true);
  });

  it("rejects duplicate unit observations and mixed value types in a summary cell", () => {
    const first = validWaterRecord();
    const duplicate = { ...first, record_id: "REC-002", value_numeric: "", value_category: "available" };
    expect(validateRhffDataEntries([first, duplicate]).some((issue) => issue.code === "duplicate_unit_observation")).toBe(true);
    expect(validateRhffDataEntries([first, duplicate]).some((issue) => issue.code === "mixed_value_types")).toBe(true);
  });

  it("rejects malformed dates and spreadsheet formula-prefixed text", () => {
    const row = validWaterRecord();
    row.observation_date = "2026-02-31";
    row.site_code = "=2+2";
    const issues = validateRhffDataEntries([row]);
    expect(issues.some((issue) => issue.code === "invalid_date")).toBe(true);
    expect(issues.some((issue) => issue.code === "formula_prefix")).toBe(true);
  });

  it("exports an empty CSV template with the exact ordered pipeline columns", () => {
    expect(createRhffCsvTemplate()).toBe(RHFF_INPUT_COLUMNS.join(",") + "\r\n");
  });
});

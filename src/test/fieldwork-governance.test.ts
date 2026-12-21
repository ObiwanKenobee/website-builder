import { describe, expect, it } from "vitest";

import {
  assessEvidenceProvenance,
  evaluateConsent,
  evaluateDecisionClaim,
  evaluateDisclosure,
  type ConsentRecord,
  type DecisionAuthorityRecord,
  type EvidenceProvenance,
} from "@/lib/fieldwork-governance";

const consent: ConsentRecord = {
  recordRef: "consent-ref-001",
  status: "granted",
  purpose: "research",
  scope: "community-water-pilot",
  permittedUses: ["research", "aggregate-publication"],
  termsVersion: "v1",
  recordedAt: "2026-12-01T09:00:00.000Z",
  expiresAt: "2027-12-01T09:00:00.000Z",
};

const communityMandate: DecisionAuthorityRecord = {
  authorityRef: "mandate-ref-001",
  source: "community-mandate",
  scope: "community-water-pilot",
  authorisedClaims: ["community-endorsed"],
  constituencyDescription: "Residents participating in the named water-service deliberation",
  authorisationMethod: "A documented, accessible community process with an opportunity to dissent",
  validFrom: "2026-12-01T00:00:00.000Z",
};

const evidence: EvidenceProvenance = {
  sourceLabel: "Community water meeting notes",
  sourceType: "facilitated meeting record",
  collectionMethod: "Facilitator summary reviewed by participants",
  collectedAt: "2026-12-10T10:00:00.000Z",
  limitations: "Not all residents were present; this is not a household survey.",
  accessBasis: "community-authorized",
  permissionReference: "permission-ref-001",
};

describe("fieldwork governance contracts", () => {
  it("allows only the exact, active consent granted for a purpose, scope and use", () => {
    expect(
      evaluateConsent(consent, {
        purpose: "research",
        scope: "community-water-pilot",
        use: "aggregate-publication",
        termsVersion: "v1",
        at: "2026-12-21T10:00:00.000Z",
      }).allowed,
    ).toBe(true);

    const denied = evaluateConsent(consent, {
      purpose: "fundraising",
      scope: "community-water-pilot",
      use: "aggregate-publication",
      termsVersion: "v1",
      at: "2026-12-21T10:00:00.000Z",
    });

    expect(denied.allowed).toBe(false);
    expect(denied.reasons).toContain("The requested purpose is outside the consent granted.");
  });

  it("blocks declined, expired, withdrawn and out-of-scope consent", () => {
    const request = {
      purpose: "research" as const,
      scope: "community-water-pilot",
      use: "research" as const,
      termsVersion: "v1",
      at: "2026-12-21T10:00:00.000Z",
    };

    expect(evaluateConsent({ ...consent, status: "declined" }, request).allowed).toBe(false);
    expect(
      evaluateConsent({ ...consent, expiresAt: "2026-12-20T00:00:00.000Z" }, request).allowed,
    ).toBe(false);
    expect(
      evaluateConsent({ ...consent, withdrawnAt: "2026-12-20T00:00:00.000Z" }, request).allowed,
    ).toBe(false);
    expect(evaluateConsent(consent, { ...request, scope: "another-project" }).allowed).toBe(false);
  });

  it("requires a scoped community mandate and a record of participation and dissent for community endorsement", () => {
    const context = {
      claim: "community-endorsed" as const,
      scope: "community-water-pilot",
      recordedAt: "2026-12-21T10:00:00.000Z",
      participationSummary: "Open meeting, community notice and follow-up channel.",
      dissentOrReservations: "Concerns about maintenance costs were recorded for review.",
      mandate: communityMandate,
    };

    expect(evaluateDecisionClaim(context).allowed).toBe(true);
    expect(
      evaluateDecisionClaim({ ...context, mandate: { ...communityMandate, scope: "county" } }).allowed,
    ).toBe(false);
    expect(
      evaluateDecisionClaim({ ...context, participationSummary: "" }).allowed,
    ).toBe(false);
  });

  it("does not treat a facilitator note or institutional mandate as community endorsement", () => {
    expect(
      evaluateDecisionClaim({
        claim: "community-endorsed",
        scope: "community-water-pilot",
        recordedAt: "2026-12-21T10:00:00.000Z",
        participationSummary: "Meeting held.",
        dissentOrReservations: "Reservations invited and recorded.",
        mandate: { ...communityMandate, source: "facilitator-notes" },
      }).allowed,
    ).toBe(false);
  });

  it("allows draft and open-deliberation labels without manufacturing an endorsement", () => {
    expect(
      evaluateDecisionClaim({
        claim: "open-deliberation",
        scope: "community-water-pilot",
        recordedAt: "2026-12-21T10:00:00.000Z",
        participationSummary: "",
        dissentOrReservations: "",
      }).allowed,
    ).toBe(true);
  });

  it("never releases prohibited data and gates community or restricted disclosures", () => {
    expect(
      evaluateDisclosure({
        classification: "prohibited",
        audience: "facilitation-team",
        approvedAudiences: ["facilitation-team"],
        releaseAuthorized: true,
        custodianApproved: true,
      }).allowed,
    ).toBe(false);

    expect(
      evaluateDisclosure({
        classification: "community-governed",
        audience: "named-partners",
        approvedAudiences: ["community-participants"],
        releaseAuthorized: true,
        custodianApproved: true,
      }).allowed,
    ).toBe(false);

    expect(
      evaluateDisclosure({
        classification: "restricted",
        audience: "public",
        approvedAudiences: ["public"],
        releaseAuthorized: true,
        custodianApproved: true,
      }).allowed,
    ).toBe(false);
  });

  it("requires evidence provenance and a valid access basis without claiming the evidence is true", () => {
    expect(assessEvidenceProvenance(evidence).provenanceComplete).toBe(true);

    const missingPermission = assessEvidenceProvenance({
      ...evidence,
      accessBasis: "participant-consented",
      permissionReference: "",
      consentCheck: { allowed: true, reasons: [] },
    });

    expect(missingPermission.provenanceComplete).toBe(false);
    expect(missingPermission.issues).toContain(
      "A non-identifying permission or authorization reference is required.",
    );

    expect(
      assessEvidenceProvenance({ ...evidence, accessBasis: "unknown" }).provenanceComplete,
    ).toBe(false);
  });
});

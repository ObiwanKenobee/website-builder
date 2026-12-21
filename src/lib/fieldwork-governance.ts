/**
 * Governance contracts for future fieldwork persistence and sharing.
 *
 * These pure checks validate the completeness of declared permissions and
 * authority records. They do not establish that consent was freely given,
 * that a mandate is legitimate, or that evidence is factually true.
 */

export type ConsentPurpose =
  | "facilitation"
  | "service-coordination"
  | "research"
  | "public-reporting"
  | "fundraising"
  | "product-development";

export type ConsentUse =
  | "facilitation"
  | "analysis"
  | "research"
  | "quote"
  | "aggregate-publication"
  | "attributed-publication"
  | "partner-sharing"
  | "service-coordination";

export type ConsentStatus = "pending" | "granted" | "declined" | "withdrawn";

export interface ConsentRecord {
  /** Opaque reference only. Never put a participant's name or contact details here. */
  recordRef: string;
  status: ConsentStatus;
  purpose: ConsentPurpose;
  scope: string;
  permittedUses: ConsentUse[];
  termsVersion: string;
  recordedAt: string;
  expiresAt?: string | null;
  withdrawnAt?: string | null;
}

export interface ConsentUseRequest {
  purpose: ConsentPurpose;
  scope: string;
  use: ConsentUse;
  termsVersion: string;
  at: string;
}

export interface GovernanceCheck {
  allowed: boolean;
  reasons: string[];
}

function timestamp(value: string): number | null {
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function checkMandateWindow(
  mandate: DecisionAuthorityRecord,
  at: string,
  reasons: string[],
): void {
  const atTime = timestamp(at);
  const startTime = timestamp(mandate.validFrom);

  if (atTime === null) reasons.push("The decision timestamp is missing or invalid.");
  if (startTime === null) reasons.push("The mandate start date is missing or invalid.");
  if (atTime !== null && startTime !== null && atTime < startTime) {
    reasons.push("The decision falls before the mandate became valid.");
  }

  if (mandate.validUntil) {
    const endTime = timestamp(mandate.validUntil);
    if (endTime === null) {
      reasons.push("The mandate end date is invalid.");
    } else if (atTime !== null && atTime > endTime) {
      reasons.push("The mandate had expired when the decision was recorded.");
    }
  }

  if (mandate.revokedAt) {
    const revokedTime = timestamp(mandate.revokedAt);
    if (revokedTime === null) {
      reasons.push("The mandate revocation date is invalid.");
    } else if (atTime !== null && atTime >= revokedTime) {
      reasons.push("The mandate had been revoked when the decision was recorded.");
    }
  }
}

/**
 * Exact purpose, scope, use, terms version and time must match.
 * No implied scope inheritance or secondary-use permission is supported.
 */
export function evaluateConsent(
  record: ConsentRecord,
  request: ConsentUseRequest,
): GovernanceCheck {
  const reasons: string[] = [];
  const atTime = timestamp(request.at);
  const recordedTime = timestamp(record.recordedAt);

  if (!record.recordRef.trim()) reasons.push("A non-identifying consent record reference is required.");
  if (record.status !== "granted") reasons.push("There is no active granted consent.");
  if (record.purpose !== request.purpose) reasons.push("The requested purpose is outside the consent granted.");
  if (record.scope !== request.scope) reasons.push("The requested scope does not exactly match the consent granted.");
  if (!record.permittedUses.includes(request.use)) reasons.push("The requested use is not permitted by this consent.");
  if (record.termsVersion !== request.termsVersion) reasons.push("The consent terms version does not match the current terms.");

  if (atTime === null) reasons.push("The requested use timestamp is missing or invalid.");
  if (recordedTime === null) {
    reasons.push("The consent record timestamp is missing or invalid.");
  } else if (atTime !== null && recordedTime > atTime) {
    reasons.push("Consent was recorded after the requested use timestamp.");
  }

  if (record.expiresAt) {
    const expiryTime = timestamp(record.expiresAt);
    if (expiryTime === null) {
      reasons.push("The consent expiry timestamp is invalid.");
    } else if (atTime !== null && atTime >= expiryTime) {
      reasons.push("Consent had expired at the requested use timestamp.");
    }
  }

  if (record.withdrawnAt) {
    const withdrawalTime = timestamp(record.withdrawnAt);
    if (withdrawalTime === null) {
      reasons.push("The consent withdrawal timestamp is invalid.");
    } else if (atTime !== null && atTime >= withdrawalTime) {
      reasons.push("Consent had been withdrawn at the requested use timestamp.");
    }
  }

  return { allowed: reasons.length === 0, reasons };
}

export type DecisionClaim =
  | "drafted-for-review"
  | "open-deliberation"
  | "community-endorsed"
  | "institutionally-approved";

export type DecisionAuthoritySource =
  | "community-mandate"
  | "institutional-mandate"
  | "statutory-mandate"
  | "facilitator-notes";

export interface DecisionAuthorityRecord {
  /** Reference to a separately governed mandate record, not a person's identity. */
  authorityRef: string;
  source: DecisionAuthoritySource;
  scope: string;
  authorisedClaims: DecisionClaim[];
  constituencyDescription: string;
  authorisationMethod: string;
  validFrom: string;
  validUntil?: string | null;
  revokedAt?: string | null;
}

export interface DecisionClaimContext {
  claim: DecisionClaim;
  scope: string;
  recordedAt: string;
  participationSummary: string;
  dissentOrReservations: string;
  mandate?: DecisionAuthorityRecord | null;
}

/**
 * Checks whether the evidence fields required for a decision label are present.
 * This is a completeness check, not a democratic-legitimacy certificate.
 */
export function evaluateDecisionClaim(context: DecisionClaimContext): GovernanceCheck {
  const reasons: string[] = [];

  if (context.claim === "drafted-for-review" || context.claim === "open-deliberation") {
    return { allowed: true, reasons };
  }

  const mandate = context.mandate;
  if (!mandate) {
    return {
      allowed: false,
      reasons: ["A decision authority record is required for an endorsement or institutional approval claim."],
    };
  }

  if (!mandate.authorityRef.trim()) reasons.push("A mandate reference is required.");
  if (mandate.scope !== context.scope) reasons.push("The mandate scope does not match the decision scope.");
  if (!mandate.authorisedClaims.includes(context.claim)) {
    reasons.push("The mandate does not authorise this decision claim.");
  }
  if (!mandate.constituencyDescription.trim()) {
    reasons.push("The constituency or institution represented must be described.");
  }
  if (!mandate.authorisationMethod.trim()) {
    reasons.push("The mandate's authorisation method must be recorded.");
  }

  if (
    context.claim === "community-endorsed" &&
    mandate.source !== "community-mandate"
  ) {
    reasons.push("A community endorsement requires a community-origin mandate, not facilitator or institutional notes.");
  }

  if (
    context.claim === "institutionally-approved" &&
    mandate.source !== "institutional-mandate" &&
    mandate.source !== "statutory-mandate"
  ) {
    reasons.push("Institutional approval requires an institutional or statutory authority record.");
  }

  if (context.claim === "community-endorsed") {
    if (!context.participationSummary.trim()) {
      reasons.push("The participation process and coverage must be summarised.");
    }
    if (!context.dissentOrReservations.trim()) {
      reasons.push("Dissent, reservations, or the process used to invite them must be recorded.");
    }
  }

  checkMandateWindow(mandate, context.recordedAt, reasons);
  return { allowed: reasons.length === 0, reasons };
}

export type DataClassification =
  | "open"
  | "community-governed"
  | "restricted"
  | "prohibited";

export type DisclosureAudience =
  | "public"
  | "community-participants"
  | "facilitation-team"
  | "named-partners";

export interface DisclosureRequest {
  classification: DataClassification;
  audience: DisclosureAudience;
  approvedAudiences: DisclosureAudience[];
  releaseAuthorized: boolean;
  custodianApproved: boolean;
}

/**
 * A human-set classification gate. It does not inspect or classify content.
 * Prohibited information cannot be released by overriding these checks.
 */
export function evaluateDisclosure(request: DisclosureRequest): GovernanceCheck {
  const reasons: string[] = [];

  if (request.classification === "prohibited") {
    reasons.push("This information must not be collected or disclosed in the platform.");
  } else if (request.classification === "open") {
    return { allowed: true, reasons };
  } else {
    if (!request.releaseAuthorized) {
      reasons.push("A documented release authorization is required.");
    }
    if (!request.approvedAudiences.includes(request.audience)) {
      reasons.push("The requested audience is not included in the approved disclosure scope.");
    }
    if (request.classification === "restricted") {
      if (request.audience === "public") {
        reasons.push("Restricted information cannot be disclosed publicly; review and reclassify it first.");
      }
      if (!request.custodianApproved) {
        reasons.push("The designated data custodian has not approved this restricted disclosure.");
      }
    }
  }

  return { allowed: reasons.length === 0, reasons };
}

export type EvidenceAccessBasis =
  | "public-source"
  | "community-authorized"
  | "participant-consented"
  | "internal-record"
  | "unknown";

export interface EvidenceProvenance {
  sourceLabel: string;
  sourceType: string;
  collectionMethod: string;
  collectedAt: string;
  limitations: string;
  accessBasis: EvidenceAccessBasis;
  permissionReference?: string;
  consentCheck?: GovernanceCheck;
}

export interface EvidenceProvenanceCheck {
  provenanceComplete: boolean;
  issues: string[];
}

/**
 * Checks provenance and permission metadata. It does not verify the source,
 * validate a finding, or determine whether evidence supports a conclusion.
 */
export function assessEvidenceProvenance(
  evidence: EvidenceProvenance,
): EvidenceProvenanceCheck {
  const issues: string[] = [];

  if (!evidence.sourceLabel.trim()) issues.push("A source label is required.");
  if (!evidence.sourceType.trim()) issues.push("A source type is required.");
  if (!evidence.collectionMethod.trim()) issues.push("The collection method is required.");
  if (!evidence.limitations.trim()) issues.push("Evidence limitations must be recorded.");
  if (timestamp(evidence.collectedAt) === null) issues.push("The collection date is missing or invalid.");

  if (evidence.accessBasis === "unknown") {
    issues.push("The evidence access basis is unknown; do not use it for a decision.");
  }

  if (
    evidence.accessBasis === "community-authorized" ||
    evidence.accessBasis === "participant-consented" ||
    evidence.accessBasis === "internal-record"
  ) {
    if (!evidence.permissionReference?.trim()) {
      issues.push("A non-identifying permission or authorization reference is required.");
    }
  }

  if (evidence.accessBasis === "participant-consented") {
    if (!evidence.consentCheck?.allowed) {
      issues.push("A valid consent check for this evidence use is required.");
    }
  }

  return { provenanceComplete: issues.length === 0, issues };
}

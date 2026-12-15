import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8541 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objParticipantIntake = defineObject({
  apiName: "ParticipantIntake",
  displayName: "Participant Intake",
  pluralDisplayName: "Participant Intakes",
  description: "A student or athlete enrolled in a sports-and-recreation-education programme.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shimei: str(),
    enrolledAt: ts(),
    ageYears: int(),
    consentGranted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInstructionAssessment = defineObject({
  apiName: "InstructionAssessment",
  displayName: "Instruction Regulatory Assessment",
  pluralDisplayName: "Instruction Regulatory Assessments",
  description: "A regulatory assessment of sports-instruction delivery against ISIC 8541 compliance criteria.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    complianceScore: dbl(),
    findingsSummary: str(),
    isPassing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoachingStaffRecord = defineObject({
  apiName: "CoachingStaffRecord",
  displayName: "Coaching Staff Record",
  pluralDisplayName: "Coaching Staff Records",
  description: "A coaching-staff member undergoing background-check screening and certification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    staffName: str(),
    backgroundCheckStatus: str(),
    certificationLevel: int(),
    hiredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificationFinalization = defineObject({
  apiName: "CertificationFinalization",
  displayName: "Certification Finalization",
  pluralDisplayName: "Certification Finalizations",
  description: "The finalization record that issues a formal certification to a participant or staff member.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    issuedAt: ts(),
    certificateCode: str(),
    validityMonths: int(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Instruction Safety Governor Policy",
  pluralDisplayName: "Instruction Safety Governor Policys",
  description: "A policy rule enforced by the instruction-safety-governor to gate assessments, screenings, and certifications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    severity: str(),
    isActive: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit-ledger entry recording a state transition or governance decision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    actorId: str(),
    eventDescription: str(),
    isTamperProof: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkParticipantEnrolledInAssessment = defineLink({
  apiName: "participantEnrolledInAssessment",
  one: {
    object: objParticipantIntake,
    metadata: {
      apiName: "participant",
      displayName: "participant",
      pluralDisplayName: "participant",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstructionAssessment,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStaffScreenedForCertification = defineLink({
  apiName: "staffScreenedForCertification",
  one: {
    object: objCoachingStaffRecord,
    metadata: {
      apiName: "staffMember",
      displayName: "staffMember",
      pluralDisplayName: "staffMember",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificationFinalization,
    metadata: {
      apiName: "certifications",
      displayName: "certifications",
      pluralDisplayName: "certifications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGatesAssessment = defineLink({
  apiName: "governorPolicyGatesAssessment",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "policy",
      displayName: "policy",
      pluralDisplayName: "policy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstructionAssessment,
    metadata: {
      apiName: "gatedAssessments",
      displayName: "gatedAssessments",
      pluralDisplayName: "gatedAssessments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentProducesLedgerEntry = defineLink({
  apiName: "assessmentProducesLedgerEntry",
  one: {
    object: objInstructionAssessment,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCertificationLoggedInLedger = defineLink({
  apiName: "certificationLoggedInLedger",
  one: {
    object: objCertificationFinalization,
    metadata: {
      apiName: "certification",
      displayName: "certification",
      pluralDisplayName: "certification",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntriesRef5",
      displayName: "ledgerEntriesRef5",
      pluralDisplayName: "ledgerEntriesRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterParticipantIntake = defineCreateObjectAction({
  objectType: objParticipantIntake,
  apiName: "register-participant-intake",
  displayName: "Register Participant Intake",
  description: "Creates a new participant intake record and initiates the enrolment workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shimei: reqStr(),
    enrolledAt: reqTs(),
    ageYears: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductInstructionAssessment = defineCreateObjectAction({
  objectType: objInstructionAssessment,
  apiName: "conduct-instruction-assessment",
  displayName: "Conduct Instruction Assessment",
  description: "Initiates a regulatory assessment of sports-instruction delivery for a participant's programme.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    complianceScore: reqDbl(),
    findingsSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenCoachingStaffBackground = defineCreateObjectAction({
  objectType: objCoachingStaffRecord,
  apiName: "screen-coaching-staff-background",
  displayName: "Screen Coaching Staff Background",
  description: "Triggers a background-check screening workflow for a coaching staff member.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    staffName: reqStr(),
    backgroundCheckStatus: reqStr(),
    certificationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeCertification = defineCreateObjectAction({
  objectType: objCertificationFinalization,
  apiName: "finalize-certification",
  displayName: "Finalize Certification",
  description: "Issues a formal certification after all screening and assessment gates have been satisfied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    issuedAt: reqTs(),
    certificateCode: reqStr(),
    validityMonths: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeCertification = defineCreateObjectAction({
  objectType: objCertificationFinalization,
  apiName: "revoke-certification",
  displayName: "Revoke Certification",
  description: "Revokes an issued certification and records the revocation in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    issuedAt: reqTs(),
    certificateCode: reqStr(),
    validityMonths: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the audit ledger for traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    eventDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

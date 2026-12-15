export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8541" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-854-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sportsrecreationeducation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8541" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sports & Recreation Education Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8541 sports-and-recreation-education actor covering participant intake, regulatory assessment, coaching-staff screening, and certification finalization." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sports-recreation-education-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ParticipantIntake": "entityId",
  "InstructionAssessment": "entityId",
  "CoachingStaffRecord": "entityId",
  "CertificationFinalization": "entityId",
  "GovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-participant-intake": {
    "objectType": "ParticipantIntake",
    "primaryKey": "entityId"
  },
  "conduct-instruction-assessment": {
    "objectType": "InstructionAssessment",
    "primaryKey": "entityId"
  },
  "screen-coaching-staff-background": {
    "objectType": "CoachingStaffRecord",
    "primaryKey": "entityId"
  },
  "finalize-certification": {
    "objectType": "CertificationFinalization",
    "primaryKey": "entityId"
  },
  "revoke-certification": {
    "objectType": "CertificationFinalization",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

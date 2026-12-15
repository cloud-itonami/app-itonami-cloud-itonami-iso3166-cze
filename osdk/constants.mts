export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-cze" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.czechmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Cze" as const;
export const ONTOLOGY_DISPLAY_NAME = "Czech Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISO 3166-1 CZE public-sector market-entry compliance, covering IČO verification, statute obligations, regional-culture catalog, and market-entry phase governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/czech-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryProcedure": "entityId",
  "IcoVerificationRecord": "entityId",
  "StatuteObligation": "entityId",
  "RegionalCultureItem": "entityId",
  "MarketEntryPhase": "entityId",
  "ComplianceRegistryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-procedure": {
    "objectType": "MarketEntryProcedure",
    "primaryKey": "entityId"
  },
  "verify-ico-number": {
    "objectType": "IcoVerificationRecord",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "fulfill-statute-obligation": {
    "objectType": "StatuteObligation",
    "primaryKey": "entityId"
  },
  "lock-registry-entry": {
    "objectType": "ComplianceRegistryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

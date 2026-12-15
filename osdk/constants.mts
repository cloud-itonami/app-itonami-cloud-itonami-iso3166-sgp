export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-sgp" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sgpmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Sgp" as const;
export const ONTOLOGY_DISPLAY_NAME = "Singapore Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for public-sector market-entry compliance, procurement governance, and national culture-catalog management for Singapore (ISO3166 SGP)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sgp-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ComplianceRegulation": "entityId",
  "MarketEntryApplication": "entityId",
  "CultureCatalogEntry": "entityId",
  "ProcurementPhase": "entityId",
  "ComplianceRegistryRecord": "entityId",
  "GovernancePolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-uen-number": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "entityId"
  },
  "register-compliance-entity": {
    "objectType": "ComplianceRegistryRecord",
    "primaryKey": "entityId"
  },
  "curate-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entityId"
  },
  "enforce-governance-policy": {
    "objectType": "GovernancePolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
